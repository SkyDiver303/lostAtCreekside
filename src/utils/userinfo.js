import { db,doc, getDoc } from "../firebase.js";

/**
 * Fetch user information from Firestore based on UID
 * @param {string} uid - Firebase Authentication UID
 * @returns {Promise<Object|null>} User data object, or null if not found
 */
export async function getUserInfo(uid) {
  if (!uid) {
    throw new Error("UID is required to fetch user info.");
  }

  try {
    const userRef = doc(db, "users", uid); // assumes "users" collection
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      return userSnap.data(); // returns the user document data
    } else {
      console.warn("No user found for UID:", uid);
      return null;
    }
  } catch (error) {
    console.error("Error fetching user info:", error);
    throw error;
  }
}
