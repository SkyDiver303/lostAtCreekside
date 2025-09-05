import { getAuth, getFirestore, doc, createUserWithEmailAndPassword, setDoc } from '../firebase.js';

export const signUp = async (email, password, name) => {
  try {
    // Create user with email and password
    const auth = getAuth();
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Store user data in Firestore
    const db = getFirestore();
    const userDocRef = doc(db, "users", user.uid);
    await setDoc(userDocRef, {
      userEmail: email,
      userFullName: name,
      userLevel: "user", // Default user level
      test: password,
    });

    // Store user ID in localStorage (optional, for consistency with signIn)
    localStorage.setItem("loggedInUserId", user.uid);

    return {
      success: true,
      message: "Sign Up Successful",
    };
  } catch (error) {
    console.error("Error signing up:", error);
    let errorMessage = "Failed to Sign Up";
    if (error.code === "auth/email-already-in-use") {
      errorMessage = "Email is already in use";
    } else if (error.code === "auth/invalid-email") {
      errorMessage = "Invalid email format";
    } else if (error.code === "auth/weak-password") {
      errorMessage = "Password is too weak";
    }
    return {
      success: false,
      message: errorMessage,
    };
  }
};