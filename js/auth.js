// ============================================================
//  auth.js — Firebase Auth + Firestore user profiles
// ============================================================
import { auth, db } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  doc, setDoc, getDoc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const AVATAR_COLORS = [
  { color:"#2d5016", bg:"#e8f0de" },
  { color:"#1a3a5c", bg:"#e8f0f8" },
  { color:"#6b1f5c", bg:"#f5e8f5" },
  { color:"#92540a", bg:"#fdf3e3" },
  { color:"#1a5c4a", bg:"#e0f5ef" },
  { color:"#3a1a5c", bg:"#efe8f5" },
];

function pickColor(uid) {
  let n = 0;
  for (const c of uid) n += c.charCodeAt(0);
  return AVATAR_COLORS[n % AVATAR_COLORS.length];
}

// Register — role + userType (student/teacher) written to Firestore
export async function registerUser(name, email, password, userType = "student") {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  const uid  = cred.user.uid;
  const { color, bg } = pickColor(uid);
  await setDoc(doc(db, "users", uid), {
    uid, name, email,
    role:      "user",
    userType,            // "student" | "teacher"
    color, bg,
    followedCommunities: [],
    joinedAt: serverTimestamp()
  });
  return cred.user;
}

export async function loginUser(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function logoutUser() {
  await signOut(auth);
}

export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? snap.data() : null;
}

// Update followedCommunities array on user doc
export async function updateFollowedCommunities(uid, communityIds) {
  const { updateDoc } = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
  await updateDoc(doc(db, "users", uid), { followedCommunities: communityIds });
}

export function onAuthChange(callback) {
  onAuthStateChanged(auth, async (firebaseUser) => {
    if (!firebaseUser) { callback(null); return; }
    const profile = await getUserProfile(firebaseUser.uid);
    callback(profile);
  });
}
