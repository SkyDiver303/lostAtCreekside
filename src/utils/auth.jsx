import { createContext, useContext, useEffect, useState } from "react";
import { getAuth, onAuthStateChanged, getDoc, doc, db} from "../firebase.js";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [userLevel, setUserLevel] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setCurrentUser(user);
        // Fetch user role from Firestore
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          setUserLevel(userDoc.data().userLevel || 'user');
        } else {
          setUserLevel('user'); // Default to 'user' if no role is set
        }
      } else {
        setCurrentUser(null);
        setUserLevel(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = { currentUser,userLevel, loading,  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
