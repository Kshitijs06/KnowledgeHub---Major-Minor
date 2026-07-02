# KnowledgeHub — Setup Guide

## 1. Firebase Setup

1. Go to https://console.firebase.google.com → New project
2. Build → Authentication → Get started → Email/Password → Enable
3. Build → Firestore → Create database → Start in **production mode**
4. Paste `firestore.rules` into Firestore → Rules → Publish

## 2. Add Your Config

Open `js/firebase-config.js` and replace the placeholder values:

```js
const firebaseConfig = {
  apiKey:            "...",
  authDomain:        "...",
  projectId:         "...",
  storageBucket:     "...",
  messagingSenderId: "...",
  appId:             "..."
};
```

Find these at: Firebase Console → Project Settings → Your apps → Web

## 3. Make Yourself Admin

1. Register on the site normally
2. Firebase Console → Firestore → users → click your UID document
3. Edit the `role` field: change `"user"` → `"admin"`

## 4. Firestore Collections (auto-created on first use)

| Collection     | Created when              |
|----------------|---------------------------|
| `users`        | First registration        |
| `communities`  | First community created   |
| `posts`        | First post submitted      |
| `posts/{id}/comments` | First comment    |
| `votes`        | First vote cast           |

## 5. Run the Project

Since all JS uses ES modules (`type="module"`), serve over HTTP — not file://

```bash
# Option 1: VS Code Live Server extension (recommended)
# Option 2:
npx serve .
# Option 3:
python3 -m http.server 8080
```

## 6. User Flow

- Anyone can **browse** posts and communities
- **Register** → onboarding popup asks Student or Teacher
- **Logged-in users** can: create posts, comment, vote, follow communities, create communities
- Posts are **pending** until an admin approves them
- **Admin** approves/rejects from admin-dashboard.html

## File Structure

```
knowledgehub/
├── index.html              ← Main feed page (Reddit-style)
├── css/
│   ├── global.css          ← Shared styles
│   ├── dashboard.css       ← Inner page styles
│   └── main.css            ← Index page styles
├── js/
│   ├── firebase-config.js  ← 🔑 Put your credentials here
│   ├── auth.js             ← Register, login, logout
│   ├── posts.js            ← Post CRUD
│   ├── comments.js         ← Comment CRUD
│   ├── communities.js      ← Community CRUD
│   ├── votes.js            ← Upvote/downvote
│   └── ui.js               ← Shared helpers
├── pages/
│   ├── login.html
│   ├── register.html       ← Has student/teacher onboarding popup
│   ├── dashboard.html
│   ├── post.html           ← Post detail + comments
│   ├── profile.html
│   ├── upload.html
│   └── admin-dashboard.html
└── firestore.rules         ← Paste into Firebase Console
```
