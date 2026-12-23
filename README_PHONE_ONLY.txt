PHONE-ONLY CLOUD APK BUILD — NO COMPUTER REQUIRED

You only need an Android phone and a GitHub account.

PART 1 — Upload the source ZIP
1. Open https://github.com and sign in (create an account if needed).
2. Create a new repository named amla-boys-school-erp. Public is easiest for free GitHub Actions use. Do not add student data to this repository.
3. In the new repository, choose Add file > Upload files.
4. Upload the single file: Amla_Boys_School_ERP_Source.zip (from this package). Commit the upload to the main branch.

PART 2 — Add the cloud build workflow
1. In the repository choose Add file > Create new file.
2. For the filename enter exactly: .github/workflows/build-apk.yml
3. Open BUILD_WORKFLOW.txt from this package, copy all its contents, and paste them into GitHub's editor.
4. Press Commit changes.

PART 3 — Build and download APK
1. Open the repository's Actions tab.
2. Choose “Build Amla Boys School ERP APK”.
3. Press “Run workflow” and confirm.
4. Wait for a green check mark. Open the completed run and scroll to Artifacts.
5. Download “Amla-Boys-School-ERP-APK”. Extract the downloaded ZIP; inside is app-debug.apk.
6. Tap app-debug.apk to install. If Android asks, allow your browser or file manager to install this APK.

NOTES
- This builds a DEBUG APK for installation/testing. It is not a Play Store release-signed APK.
- The ERP stores records locally on the phone. Use Backup regularly. Clearing app storage or uninstalling may erase records.
- The source currently includes students, teachers, classes/subjects, attendance, annual marks/results (pass threshold 40/100), CSV export, backup/restore, and English/Pashto/Dari interface. It does not yet include cloud sync, login/roles, fees, timetable, or printed report cards.
- GitHub Actions availability and free usage limits can vary by account and repository settings.
