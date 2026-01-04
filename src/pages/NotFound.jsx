import { motion } from "framer-motion";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const NotFound = () => {
  const navigate = useNavigate();

  const signInLink = () => {
    navigate("/sign-in");
  };
  const signUpLink = () => {
    navigate("/sign-up");
  };
  const homepageLink = () => {
    navigate("/");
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
        className="card text-center p-4"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="card-body">
          <h1 className="card-title">404</h1>
          <h4 className="card-text">Page Not Found</h4>
          <p>The page you're looking for doesn't exist or has been moved.</p>

     <Button variant="primary" onClick={homepageLink}>
              Go to Homepage
            </Button>{" "}
            <Button variant="primary" onClick={signInLink}>
              Sign In
            </Button>{" "}
            <Button variant="primary" onClick={signUpLink}>
              Sign Up
            </Button>{" "}
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
