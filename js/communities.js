// ============================================================
//  communities.js — CRUD for communities collection
//  No emoji icons — communities use first letter of name
// ============================================================
import { db } from "./firebase-config.js";
import {
  collection, doc,
  addDoc, getDocs, getDoc, updateDoc,
  query, orderBy, serverTimestamp, increment
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const COL = "communities";

export async function createCommunity({ name, color, bg, createdBy }) {
  const ref = await addDoc(collection(db, COL), {
    name, color, bg,
    createdBy,
    members:   1,
    createdAt: serverTimestamp()
  });
  return ref.id;
}

export async function getAllCommunities() {
  const q    = query(collection(db, COL), orderBy("members", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getCommunity(id) {
  const snap = await getDoc(doc(db, COL, id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function incrementMembers(communityId, delta = 1) {
  await updateDoc(doc(db, COL, communityId), { members: increment(delta) });
}
