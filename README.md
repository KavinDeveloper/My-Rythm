# My Rhythm

## Run locally

The easiest option is to open this folder in VS Code, install the **Live Server** extension, then right-click `weekend-planner.html` and choose **Open with Live Server**.

Alternatively, if Python is installed, start a local web server from the project folder:

```powershell
py -m http.server 8000
```

Then open `http://localhost:8000/weekend-planner.html` in your browser. Stop the server with `Ctrl+C`. Firebase sign-in and cloud sync still require the local address to be added to Firebase Authentication's authorized domains.

## Accounts, onboarding, and private sync

My Rhythm uses Firebase Authentication and Firestore for account login and real-time progress synchronization.

1. Create a Firebase project at https://console.firebase.google.com/
2. Add a Web app and copy its Firebase configuration object.
3. Set `window.MY_RHYTHM_FIREBASE_CONFIG` in `firebase-config.js` to that project's web configuration.
4. In Firebase Authentication, enable Email/Password and Google sign-in.
5. Add your GitHub Pages domain and local development URL to Firebase Authentication > Settings > Authorized domains.
6. Create Firestore Database in production mode.
7. Publish these Firestore security rules:

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /rhythm-users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

Each account stores its profile, generated schedule, and progress in its own `rhythm-users/{uid}` document. Browser data is also namespaced by Firebase UID; signing in to another account never merges that account with the previous user's local schedule or progress.

Use **Sign in · Create your account** on the welcome screen to open account setup. After a new account is created, the schedule builder asks for a display name, school days and hours, extra-class days and hours, optional activity, and a daily study goal. It generates a balanced weekly plan and saves it to that account. Existing accounts created before onboarding retain the existing My Rhythm schedule and are not asked to complete setup.

Firebase web configuration is included in the public site and is not a service-account secret. Keep Firestore rules enabled so each signed-in user can only read and write their own document.
