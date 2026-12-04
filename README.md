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
