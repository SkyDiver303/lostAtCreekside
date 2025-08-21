// signIn.js
import {
  getAuth,
  getFirestore,
  getDoc,
  doc,
  signInWithEmailAndPassword,
} from "../firebase.js";

// Function to sign in a user
export const signIn = async (email, password) => {
  try {
    const auth = getAuth();
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    localStorage.setItem("loggedInUserId", user.uid);

    const db = getFirestore();
    const userDocRef = doc(db, "users", user.uid);
    const docSnap = await getDoc(userDocRef);

    if (docSnap.exists()) {
      const userData = docSnap.data();
      return {
        success: true,
        userLevel: userData.userLevel,
        message: "Login Is Successful",
      };
    } else {
      return { success: false, message: "No Such User Data!" };
    }
  } catch (error) {
    console.error("Error signing in:", error);
    return { success: false, message: "Failed To Sign In" };
  }
};