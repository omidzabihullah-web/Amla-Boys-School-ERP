# Amla Boys School ERP

Firebase-backed student portal and Android app for Amla Boys School.

## Development branch features
- Capacitor Android APK packages `online-portal.html`, not the old offline-only page.
- Firebase sign-in for approved active administrators and students.
- Students see only their own published result records.
- Excel result imports with preview. اساس ګڼه columns: grades 1–9 H; grades 10–11 L; Grade 12 reads the official `لیست ` worksheet (name E, اساس ګڼه L).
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
- Grades 1–11 use the existing first-worksheet importer and their configured اساس ګڼه columns.
- Grade 12 uses **عمومي زده‌کړو د 12 ټولګي جدول - 1404 جدید.xlsx**. The importer selects the exact worksheet name **لیست ** (including its trailing space), reads student name from column E and اساس ګڼه from column L on the same row, with headings on row 2 and student records beginning on row 4.
- Grade 12 subject headings are read from V:AO (20 subjects). Continuous/coursework marks are read from V:AO and final examination marks from AV:BO. The annual total for each subject is coursework (maximum 40) plus final examination (maximum 60), validated to a total maximum of 100. Repeated elective headings receive unique numbered labels.
- The Grade 12 importer does not read the presentation sheets **د نتایجو جدول** or **د کلني نمرو لنډيز**; it reads the source student list so each name, اساس ګڼه and mark set stay on the same student row.
- The preview shows the first 100 subject rows. Publishing uses stable result IDs and batches writes in groups of 400, so larger class workbooks can be imported without exceeding Firestore's 500-write batch limit. Students must already have linked student accounts.

The displayed term average is an unweighted arithmetic mean of imported subject marks. Weighted annual grades beyond the workbook's own 40+60 calculation, attendance, grade promotion rules and subject-specific maximum marks have not been configured.

## Attachment privacy
Storage download-token URLs are bearer links. Anyone with a URL may be able to open its attachment. Do not circulate these links outside the intended audience. Stronger privacy requires authenticated SDK downloads rather than download-token URLs.
