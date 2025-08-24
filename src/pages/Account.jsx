import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { getAuth } from "../firebase.js";

function Account() {
  const navigate = useNavigate();
  const auth = getAuth();

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate("/sign-in");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <>
      <div>ACCOUNT</div>
      <div>ACCOUNT STUFF</div>
      <button type="button" className="btn btn-primary" onClick={handleLogout}>
        Log Out
      </button>
    </>
  );
}

export default Account;
