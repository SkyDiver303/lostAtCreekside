import { db, collection, query, onSnapshot } from "../firebase.js"

/**
 * Listen to real-time updates from the 'bikes' collection in Firestore.
 * @param {function} callback - Function to call with the updated bikes array.
 * @returns {function} - Unsubscribe function to stop listening.
 */

export const listenToBikes = (callback) => {
  const bikesQuery = query(collection(db, "foundItems"));
  return onSnapshot(bikesQuery, (querySnapshot) => {
    const bikes = [];
    querySnapshot.forEach((doc) => {
      bikes.push({ id: doc.id, ...doc.data() });
    });
    callback(bikes);
  });
};

export { db };
