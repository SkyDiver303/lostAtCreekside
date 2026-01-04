import { motion } from "framer-motion";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Unauthorized = () => {
  const navigate = useNavigate();
  const signInLink = () => {
    navigate("/sign-in");
  };
  const signUpLink = () => {
    navigate("/sign-up");
  };
  return (
    <div
      className="min-vh-100 d-flex align-items-center position-relative justify-content-center"
      style={{
        backgroundImage: "url('../images/spypic.png')",
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundAttachment: "fixed",
        backgroundRepeat: "no-repeat",
        minHeight: "70vh",
      }}
    >
      <div
        className="position-absolute w-100 h-100 top-0 start-0"
        style={{ background: "rgba(0, 0, 0, 0.4)" }}
      />

      <motion.div
        className="card text-center p-4 "
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="card-body">
          <h2 className="card-title">Access Restricted</h2>
          <h4 className="card-text">
            Only Users That Are Logged In Can Use This Page.
          </h4>
          <p>Please Log In To Continue</p>
          <Button variant="primary" className="mt-3" onClick={signInLink}>
            Sign In
          </Button>{" "}
          <Button variant="primary" className="mt-3" onClick={signUpLink}>
            Sign Up
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default Unauthorized;
