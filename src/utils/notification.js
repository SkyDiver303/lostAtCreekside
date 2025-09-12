// notificationsBackend.js
import {
  db,
  collection,
  query,
  where,
  onSnapshot,
  deleteDoc,
  doc,
  getDocs,
  writeBatch,
} from "../firebase.js";

export function getNotifications(receiverId, callback) {
  const q = query(
    collection(db, "message"),
    where("receiverId", "==", receiverId)
  );
  return onSnapshot(q, (snapshot) => {
    let notifs = [];
    snapshot.forEach((docSnap) => {
      notifs.push({ id: docSnap.id, ...docSnap.data() });
    });
    // Sort by timestamp descending (assuming timestamp is Firebase Timestamp or milliseconds)
    notifs.sort((a, b) => {
      const timeA = a.timeStamp ? new Date(a.timeStamp).getTime() : 0;
      const timeB = b.timeStamp ? new Date(b.timeStamp).getTime() : 0;
      return timeB - timeA; // Newest first
    });
    callback(notifs);
  });
}

export function deleteNotification(notifId) {
  const notifRef = doc(db, "message", notifId);
  deleteDoc(notifRef);
}

export function notificationRead(receiverId, callback) {
  try {
    const userId =
      typeof receiverId === "object" && receiverId?.uid
        ? receiverId.uid
        : receiverId;
    const q = query(
      collection(db, "message"),
      where("receiverId", "==", userId),
      where("readState", "==", false)
    );

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        callback(querySnapshot.empty);
      },
      (error) => {
        console.error("Error in real-time notification read state:", error);
        callback(true);
      }
    );
    return unsubscribe;
  } catch (error) {
    console.error("Error setting up notification read listener:", error);
    callback(true);
    return () => {};
  }
}

export async function allRead(receiverId) {
  try {
    const userId =
      typeof receiverId === "object" && receiverId?.uid
        ? receiverId.uid
        : receiverId;

    const q = query(
      collection(db, "message"),
      where("receiverId", "==", userId),
      where("readState", "==", false)
    );

    const querySnapshot = await getDocs(q);

    const batch = writeBatch(db);

    querySnapshot.forEach((doc) => {
      batch.update(doc.ref, { readState: true });
    });

    await batch.commit();

    return true;
  } catch (error) {
    console.error("Error marking all messages as read:", error);
    return false;
  }
}
