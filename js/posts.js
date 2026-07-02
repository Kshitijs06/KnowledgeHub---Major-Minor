import { db } from "./firebase-config.js";
import {
  collection, doc,
  addDoc, getDoc, getDocs, deleteDoc, updateDoc,
  query, where, orderBy, limit,
  serverTimestamp, increment
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
 
const COL = "posts";
 
export async function createPost({ title, content, communityId, communityName,
                                    tags, authorId, authorName, authorColor, authorBg }) {
  const ref = await addDoc(collection(db, COL), {
    title, content,
    communityId, communityName,
    tags: tags || [],
    authorId, authorName, authorColor, authorBg,
    status:    "pending",
    votes:     0,
    comments:  0,
    createdAt: serverTimestamp()
  });
  return ref.id;
}
 
export async function getPost(postId) {
  const snap = await getDoc(doc(db, COL, postId));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}
 
// Published posts — public feed
export async function getPublishedPosts({ limitN = 30 } = {}) {
  const q = query(
    collection(db, COL),
    where("status", "==", "published"),
    orderBy("createdAt", "desc"),
    limit(limitN)
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
 
// Posts by a specific user
export async function getPostsByUser(authorId) {
  const q = query(
    collection(db, COL),
    where("authorId", "==", authorId),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
 
// Posts in a specific community
export async function getPostsByCommunity(communityId) {
  const q = query(
    collection(db, COL),
    where("communityId", "==", communityId),
    where("status", "==", "published"),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
 
// Admin: all posts
export async function getAllPosts() {
  const q = query(collection(db, COL), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
 
// Admin: pending queue
export async function getPendingPosts() {
  const q = query(
    collection(db, COL),
    where("status", "==", "pending"),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
 
export async function approvePost(postId) {
  await updateDoc(doc(db, COL, postId), { status: "published" });
}
 
export async function deletePost(postId) {
  await deleteDoc(doc(db, COL, postId));
}
 
export async function incrementComments(postId) {
  await updateDoc(doc(db, COL, postId), { comments: increment(1) });
}