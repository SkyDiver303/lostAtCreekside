// notificationsBackend.js
import { db, collection, query, where, onSnapshot, deleteDoc, doc } from "../firebase.js";


export function getNotifications(receiverId, callback) {
  const q = query(collection(db, 'message'), where('receiverId', '==', receiverId));
  return onSnapshot(q, (snapshot) => {
    let notifs = [];
    snapshot.forEach((docSnap) => {
      notifs.push({ id: docSnap.id, ...docSnap.data() });
    });
    // Sort by timestamp descending (assuming timestamp is Firebase Timestamp or milliseconds)
    notifs.sort((a, b) => (b.timestamp?.seconds || b.timestamp) - (a.timestamp?.seconds || a.timestamp));
    callback(notifs);
  });
}

export function deleteNotification(notifId) {
  const notifRef = doc(db, 'message', notifId);
  deleteDoc(notifRef);
}