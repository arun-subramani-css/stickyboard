# StickyBoard - Virtual Sticky Note Application

A beautiful, fully-featured virtual sticky note board application with Firebase authentication, multiple projects support, and cloud storage via Firestore.

## Features

- 🔐 **Firebase Authentication** - Secure sign-in with Google via Firebase
- 📁 **Multiple Projects** - Create up to 6 projects (free tier)
- 📝 **Drag & Drop Notes** - Smooth, intuitive note positioning
- 🎨 **Colorful Notes** - 8 beautiful color options
- 💾 **Auto-Save** - All changes saved automatically to Firestore
- 📤 **Import/Export** - Backup and share projects as JSON
- 🔍 **Search** - Find notes and projects quickly
- 📱 **Responsive** - Works on all screen sizes
- ☁️ **Cloud Sync** - Data persists across devices

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Firebase Configuration

The Firebase configuration is already set up in `src/config/firebase.js` with your project credentials. The app uses:

- **Firebase Authentication** - Google Sign-In provider
- **Cloud Firestore** - For data persistence

### 3. Firebase Console Setup

Make sure your Firebase project has:

1. **Authentication enabled** with Google Sign-In provider:
   - Go to Firebase Console → Authentication → Sign-in method
   - Enable Google provider
   - Add authorized domains if needed

2. **Firestore Database created**:
   - Go to Firebase Console → Firestore Database
   - Create database in test mode (or set up security rules)
   - The app will create a `users` collection automatically

3. **Security Rules** (recommended for production):
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{userId} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
       }
     }
   }
   ```

### 4. Run the Application

```bash
npm start
```

The app will open at `http://localhost:3000`

## Usage

1. **Sign In** - Click "Sign in with Google" on the landing page
2. **Create Project** - Click "New Project" to create a sticky note board
3. **Add Notes** - Click "Add Note" or double-click on the board
4. **Edit Notes** - Click on any note to edit its content
5. **Change Colors** - Hover over a note and click the color button
6. **Drag Notes** - Click and drag notes to reposition them
7. **Delete Notes** - Hover and click the X button
8. **Export/Import** - Use project menu to backup or restore projects

## Tech Stack

- React 18 (functional components with hooks)
- Tailwind CSS
- Firebase Authentication (Google Sign-In)
- Cloud Firestore (for data persistence)

## Project Structure

```
src/
├── App.jsx                    # Main application component
├── index.js                   # React entry point
├── config/
│   └── firebase.js           # Firebase configuration
├── services/
│   ├── authService.js        # Firebase Auth service
│   └── firestoreService.js   # Firestore data service
├── components/
│   ├── Auth/                 # Authentication components
│   ├── Navigation/            # Navigation components
│   ├── Dashboard/             # Project dashboard
│   ├── Board/                 # Sticky note board
│   └── Common/                # Shared components
├── utils/
│   ├── constants.js          # App constants
│   └── helpers.js            # Utility functions
└── context/
    └── AppContext.js         # React context
public/
└── index.html                # HTML template with Tailwind CDN
```

## Free Tier Limits

- 6 projects maximum
- Unlimited notes per project
- All features included

## Premium Features (Placeholder)

- Unlimited projects
- Priority support
- Future features

## License

MIT

