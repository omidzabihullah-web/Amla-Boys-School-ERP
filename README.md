# Amla Boys School ERP

Firebase-backed student portal and Android app for Amla Boys School.

## Development branch features
- Capacitor Android APK packages `online-portal.html`, not the old offline-only page.
- Firebase sign-in for approved active administrators and students.
- Students see only their own published result records.
- Excel result imports with preview. اساس ګڼه columns: grades 1–6 H; grades 7–9 H; grades 10–11 L; grade 12 I.
- Marks validation from 0 to 100; pass threshold 40.
- Student result summary shows subject marks, pass/fail and arithmetic mean for each term.
- Admin announcements support Excel, Word, PDF, JPG and PNG attachments, maximum 10 MB each.
- Stable result IDs prevent duplicate rows when the same student/term/subject is imported again.

## Firebase setup required before real use
Project ID: `amla-biys-school-erp`.

1. Enable Authentication → Email/Password.
2. Create Firestore and deploy `firestore.rules`.
3. Enable Firebase Storage and deploy `storage.rules`.
4. Each Firebase Auth user needs a `users/{uid}` document with `role` set to `admin` or `student`, and `approved: true`, `active: true`. Student profiles also need `studentId` with the student's اساس ګڼه.
5. Create `studentIdIndex/{lowercase اساس ګڼه}` documents with a `uid` field containing the matching student's Firebase Auth UID.
6. Bootstrap the first administrator securely in Firebase Console. The rules intentionally prevent users from granting themselves admin access.
7. Test with one admin and two test students before importing official records.

## Student account creation

- An administrator signs in and opens **Students** in the sidebar.
- Upload the official Excel roster. Required column headings: student name (Name / Full Name / نوم), اساس ګڼه, and grade (Grade / Class / ټولګی). Section is optional.
- Students register from the sign-in screen using their full name, اساس ګڼه, and a password they choose (minimum 8 characters).
- The app checks the name and ID against the official roster and creates a student account. Student sign-in uses اساس ګڼه and the chosen password.
- The roster is not a secret. Exact-ID lookup is available for registration; listing and changing the roster are administrator-only.
- Registration uses Firebase Authentication and Firestore client transactions/rules. It does not deploy Cloud Functions or require Firebase Blaze billing.

After updating the app, deploy the updated `firestore.rules` from this branch in Firebase Console → Firestore Database → Rules. The registration flow will not work with the old rules.

## Build
GitHub Actions → **Build Amla Boys School ERP APK** → latest successful run → download artifact **Amla-Boys-School-ERP-APK**. The app requires internet and the Firebase setup above.

## Workbook assumptions and limitations
The importer reads the first worksheet and looks for اساس ګڼه in the expected column within the first 35 rows. It imports numeric subject columns and skips common total/result/percentage headings. Inspect the preview carefully; workbooks with different layouts or extra summary columns may need a tailored mapping before official use.

The displayed term average is an unweighted arithmetic mean of imported subject marks. Weighted annual grades, attendance, grade promotion rules and subject-specific maximum marks have not been configured.

## Attachment privacy
Storage download-token URLs are bearer links. Anyone with a URL may be able to open its attachment. Do not circulate these links outside the intended audience. Stronger privacy requires authenticated SDK downloads rather than download-token URLs.
