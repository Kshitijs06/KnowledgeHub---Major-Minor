// ============================================================
//  votes.js — Upvote/downvote stored in votes/{uid}_{postId}
// ============================================================
import { db } from "./firebase-config.js";
import {
  doc, setDoc, getDoc, deleteDoc, updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { increment } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Get current vote for user+post: returns 1, -1, or 0
export async function getUserVote(uid, postId) {
  const snap = await getDoc(doc(db, "votes", `${uid}_${postId}`));
  return snap.exists() ? snap.data().value : 0;
}

// Cast or toggle vote. Returns new delta applied to post votes.
export async function castVote(uid, postId, direction) {
  const voteRef  = doc(db, "votes", `${uid}_${postId}`);
  const postRef  = doc(db, "posts", postId);
  const existing = await getUserVote(uid, postId);

  if (existing === direction) {
    // Undo vote
    await deleteDoc(voteRef);
    await updateDoc(postRef, { votes: increment(-direction) });
    return 0;
  } else {
    // Remove old vote effect then apply new
    const delta = direction - existing;
    await setDoc(voteRef, { uid, postId, value: direction });
    await updateDoc(postRef, { votes: increment(delta) });
    return direction;
  }
}
