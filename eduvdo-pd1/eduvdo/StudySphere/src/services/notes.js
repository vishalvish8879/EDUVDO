import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../lib/firebase";

// Save a new note
export const saveNote = async (content) => {
  const user = auth.currentUser;
  if (!user) throw new Error("User not logged in");

  const docRef = await addDoc(collection(db, "notes"), {
    content,
    userId: user.uid,
    createdAt: serverTimestamp(),
  });

  return docRef;
};

// Update existing note
export const updateNote = async (id, content) => {
  const noteRef = doc(db, "notes", id);
  await updateDoc(noteRef, { content });
};

// Delete a note
export const deleteNote = async (id) => {
  const noteRef = doc(db, "notes", id);
  await deleteDoc(noteRef);
};
