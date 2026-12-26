const {onCall,HttpsError}=require("firebase-functions/v2/https");
const {initializeApp}=require("firebase-admin/app");
const {getAuth}=require("firebase-admin/auth");
const {getFirestore,FieldValue}=require("firebase-admin/firestore");
const crypto=require("node:crypto");

initializeApp();
const auth=getAuth();
const db=getFirestore();

function normalizeStudentId(value){
  return String(value??"").trim().toLowerCase()
    .replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d))
    .replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
}
function temporaryPassword(){
  // URL-safe, high-entropy temporary password; user must change it after first sign-in.
  return crypto.randomBytes(12).toString("base64url");
}

exports.bulkCreateStudentAccounts=onCall({region:"us-central1",timeoutSeconds:540,memory:"512MiB",maxInstances:2},async(request)=>{
  if(!request.auth) throw new HttpsError("unauthenticated","Please sign in as a school administrator.");
  const adminSnap=await db.doc("users/"+request.auth.uid).get();
  const admin=adminSnap.data();
  if(!adminSnap.exists||admin?.role!=="admin"||admin?.approved!==true||admin?.active!==true){
    throw new HttpsError("permission-denied","Only an approved, active school administrator can create student accounts.");
  }
  const students=request.data?.students;
  if(!Array.isArray(students)||students.length<1||students.length>400){
    throw new HttpsError("invalid-argument","Submit between 1 and 400 students per import.");
  }
  const seen=new Set();
  const created=[],skipped=[],errors=[];
  for(let i=0;i<students.length;i++){
    const input=students[i]||{};
    const studentId=normalizeStudentId(input.studentId);
    const name=String(input.name??"").trim().slice(0,120);
    const grade=String(input.grade??"").trim().slice(0,30);
    const section=String(input.section??"").trim().slice(0,40);
    if(!/^[a-z0-9][a-z0-9._-]{0,39}$/.test(studentId)||!name||!grade){
      errors.push({studentId:studentId||"(blank)",reason:"Invalid ID, missing name, or missing grade"});
      continue;
    }
    if(seen.has(studentId)){errors.push({studentId,reason:"Duplicate ID in this upload"});continue;}
    seen.add(studentId);
    const indexRef=db.doc("studentIdIndex/"+studentId);
    const indexSnap=await indexRef.get();
    if(indexSnap.exists){skipped.push({studentId,reason:"Account already linked"});continue;}
    const email=studentId+"@students.amla.school";
    let userRecord;
    try{
      userRecord=await auth.createUser({email,password:temporaryPassword(),displayName:name,disabled:false});
      const password=temporaryPassword();
      // Set a fresh temporary password whose value is returned exactly once to the admin.
      await auth.updateUser(userRecord.uid,{password});
      const batch=db.batch();
      batch.set(db.doc("users/"+userRecord.uid),{
        role:"student",approved:true,active:true,studentId,name,grade,section,
        mustChangePassword:true,createdAt:FieldValue.serverTimestamp(),createdBy:request.auth.uid
      });
      batch.set(indexRef,{uid:userRecord.uid,studentId,createdAt:FieldValue.serverTimestamp()});
      await batch.commit();
      created.push({studentId,name,grade,section,loginId:studentId,temporaryPassword:password});
    }catch(error){
      if(userRecord?.uid){
        try{await auth.deleteUser(userRecord.uid);}catch(cleanupError){console.error("Could not roll back Auth user",cleanupError);}
      }
      console.error("Student account creation failed",studentId,error);
      errors.push({studentId,reason:"Account could not be created. Check Firebase Auth and Firestore configuration."});
    }
  }
  return {created,skipped,errors};
});
