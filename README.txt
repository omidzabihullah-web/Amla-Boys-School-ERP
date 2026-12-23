AMLA BOYS SCHOOL ERP — OFFLINE WEB APP SOURCE

Included:
- Student records (add, search, edit name, delete)
- Teacher records
- Class and subject setup
- Daily attendance by class and date
- Annual subject marks out of 100
- Automatic total and average; pass threshold 40/100
- Result list, CSV exports, JSON backup and restore
- English, Pashto and Dari interface
- Local browser storage; no account or internet needed after files are loaded

IMPORTANT BUILD NOTE
This package is a working offline-first web app/PWA source, NOT a compiled Android APK.
A compiled APK requires the Android SDK/Gradle build environment or an Android packaging service. This runtime does not have those build tools installed, so no APK is being falsely represented as finished.

To test:
1. Open index.html in a modern browser. Data is saved in that browser on that device.
2. For installable PWA/offline caching, serve this folder over HTTPS (or localhost), then use Chrome menu > Install app / Add to Home screen.
3. To create a native APK, wrap this web app with Capacitor or Trusted Web Activity and build with Android SDK/Gradle.

Keep regular backups using the Backup button. Browser data can be lost if browser storage is cleared. This initial version does not yet include user accounts, cloud sync, fee accounting, timetable, or printed report cards.
