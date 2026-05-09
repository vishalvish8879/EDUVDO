import { collection, getDocs, deleteDoc, doc, query, orderBy, onSnapshot, addDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../lib/firebase";

// Save a new history item
export const saveHistoryItem = async (item) => {
  return new Promise((resolve, reject) => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      unsubscribe();
      if (!user) return reject("User not logged in");

      try {
        const docRef = await addDoc(
          collection(db, "users", user.uid, "calculatorHistory"),
          {
            item,
            createdAt: serverTimestamp(),
          }
        );
        resolve(docRef);
      } catch (err) {
        reject(err);
      }
    });
  });
};

// Subscribe to real-time history
export const subscribeHistory = (callback) => {
  let unsubscribeSnapshot = null;

  const unsubscribeAuth = auth.onAuthStateChanged((user) => {
    if (!user) return;

    const q = query(
      collection(db, "users", user.uid, "calculatorHistory"),
      orderBy("createdAt", "desc")
    );

    unsubscribeSnapshot = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      callback(data);
    });
  });

  return () => {
    if (unsubscribeSnapshot) unsubscribeSnapshot();
    unsubscribeAuth();
  };
};

// Clear all history
export const clearAllHistory = async () => {
  const user = auth.currentUser;
  if (!user) throw new Error("User not logged in");

  const colRef = collection(db, "users", user.uid, "calculatorHistory");
  const snapshot = await getDocs(colRef);

  const promises = snapshot.docs.map((docItem) =>
    deleteDoc(doc(db, "users", user.uid, "calculatorHistory", docItem.id))
  );
  await Promise.all(promises);
};
