import { db, collection, query, onSnapshot } from "../firebase.js"

/**
 * Listen to real-time updates from the 'item' collection in Firestore.
 * @param {function} callback - Function to call with the updated items array.
 * @returns {function} - Unsubscribe function to stop listening.
 */

export const listenToItems = (callback) => {
  const itemsQuery = query(collection(db, "items"));
  return onSnapshot(itemsQuery, (querySnapshot) => {
    const items = [];
    querySnapshot.forEach((doc) => {
      items.push({ id: doc.id, ...doc.data() });
    });
    callback(items);
  });
};

export { db };
