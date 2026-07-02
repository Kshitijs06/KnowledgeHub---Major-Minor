// ============================================================
//  KNOWLEDGEHUB — users.js
//  Admin-only operations on the users collection
// ============================================================

import { db } from "./firebase-config.js";
import {
  collection,
  doc,
  getDocs,
  updateDoc,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ---- Get all registered users (admin only) ----
export async function getAllUsers() {
  const q    = query(collection(db, "users"), orderBy("joinedAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// ---- Block or unblock a user ----
//  Sets a `blocked: true/false` flag on the user document.
//  You should also check this flag in Firestore Security Rules.
export async function setUserBlocked(uid, blocked) {
  await updateDoc(doc(db, "users", uid), { blocked });
}

// ---- Promote a user to admin (use with caution) ----
export async function setUserRole(uid, role) {
  await updateDoc(doc(db, "users", uid), { role });
}
