# Amla Boys School ERP

Android app build and Firebase-backed student portal for Amla Boys School.

## Implementation on this development branch

- Android APK builds with Capacitor from `online-portal.html`, not the older offline-only `index.html`.
- Firebase email/password sign-in for approved, active admin and student accounts.
- Students can read only their own published results.
- Admin imports Excel results with preview:
  - Grades 1–6: اساس ګڼه in column H.
  - Grades 7–9: اساس ګڼه in column H.
  - Grades 10–11: اساس ګڼه in column L.
  - Grade 12: اساس ګڼه in column I.
- Marks are validated from 0–100; 40 is the pass threshold.
- Student page shows subject marks, pass/fail, and the average for each term.
- Admin announcements support Excel, Word, PDF, JPG and PNG attachments (10 MB maximum per file).
- Deterministic result document IDs avoid duplicate rows when the same import is repeated.

## Required Firebase setup

Firebase project configured in the portal: `amla-biys-school-erp`.

1. Enable **Authentication → Email/Password**.
2. Create Firestore and deploy `firestore.rules`.
3. Enable Firebase Storage and deploy `storage.rules`.
4. Each account needs a `users/{Firebase Auth UID}` document with `role` = `admin` or `student`, `approved` = `true`, and `active` = `true`. Student documents also need `studentId` containing the student's اساس ګڼه.
5. For each student, create `studentIdIndex/{lowercase اساس ګڼه}` with `uid` equal to the student's Firebase Authentication UID.
6. Create the first admin securely in Firebase Authentication and configure the matching user document through a trusted administrator-only process. The rules do not allow users to promote themselves.
7. Test with one admin and two test students before importing real marks.

## Build APK

The GitHub Actions workflow `.github/workflows/main.yml` builds a debug APK from the online portal. In GitHub, open **Actions**, select **Build Amla Boys School ERP APK**, open the latest successful run, and download **Amla-Boys-School-ERP-APK**.

The APK requires internet access and Firebase setup. A successful build alone does not prove the Firebase project is configured. Test account sign-in, student privacy, attachments and result imports before distributing the app.

## Excel workbook limitations

The importer reads the first worksheet and searches the expected اساس ګڼه column for the heading in the first 35 rows. It treats non-empty numeric columns with headings as subject marks and skips common total/result/percentage headings. Review the preview carefully. If the workbook has extra summary columns or a different layout, test a copy and adjust the importer first.

The average shown is the arithmetic mean of imported subject marks for that term. It is not a weighted annual grade unless all subjects have equal weight. Weighted subjects, grade-specific promotion rules and attendance have not been configured.

## Attachment privacy

Firebase Storage download URLs are bearer links. Anyone possessing a download URL may be able to open that file. Do not share those links outside the intended school audience. Stronger attachment privacy requires authenticated SDK downloads instead of download-token URLs.
