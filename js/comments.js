// ============================================================
//  comments.js — subcollection posts/{postId}/comments
// ============================================================
import { db } from "./firebase-config.js";
import {
  collection, doc,
  addDoc, getDocs, deleteDoc,
  query, orderBy, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { incrementComments } from "./posts.js";

function ref(postId) { return collection(db, "posts", postId, "comments"); }

export async function addComment(postId, { userId, userName, userColor, userBg, text }) {
  await addDoc(ref(postId), { userId, userName, userColor, userBg, text, createdAt: serverTimestamp() });
  await incrementComments(postId);
}

export async function getComments(postId) {
  const q    = query(ref(postId), orderBy("createdAt", "asc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function deleteComment(postId, commentId) {
  await deleteDoc(doc(db, "posts", postId, "comments", commentId));
}
