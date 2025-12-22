import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";
import { Container, Row, Col, Button, Form } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { signUp } from "../utils/signUp.js";

function SignUp() {
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    const result = await signUp(email, password, name);
    setMessage(result.message);
    setTimeout(() => setMessage(""), 3000);
    if (result.success) {
      navigate("/sign-in"); // or "/account" if you prefer to log them in immediately
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center position-relative"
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
      <Container>
        <Row className="justify-content-center">
          <Col md={5} lg={6}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="bg-white rounded-3 shadow-lg p-5"
              style={{ zIndex: 1, position: "relative", marginTop: "-100px" }}
            >
              {/* Logo */}
              <div className="text-center mb-3">
                <div className="d-inline-flex align-items-center justify-content-center mb-3">
                  <img
                    style={{ height: "70px" }}
                    src="../images/lostlogo.png"
                    alt="Lost At Creekside"
                  />
                </div>
                <h4 className="fw-bold text-dark">Lost At Creekside</h4>
              </div>
              <h2 className="text-center mb-2">Sign Up</h2>
              {/* Message Alert */}
              {message && (
                <div
                  className={`alert ${
                    message.includes("Error") ? "alert-danger" : "alert-success"
                  } text-center mb-4`}
                  role="alert"
                >
                  {message}
                </div>
              )}

              {/* Sign Up Form */}
              <Form onSubmit={handleSignUp}>
                <Form.Group className="mb-3" controlId="formName">
                  <Form.Label className="mb-2 text-dark fw-medium">
                    Full Name
                  </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    size="md"
                    className="bg-light border-0"
                    style={{ borderRadius: "8px" }}
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formEmail">
                  <Form.Label className="mb-2 text-dark fw-medium">
                    Email Address
                  </Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    size="md"
                    className="bg-light border-0"
                    style={{ borderRadius: "8px" }}
                  />
                </Form.Group>

                <Form.Group className="mb-4" controlId="formPassword">
                  <Form.Label className="mb-2 text-dark fw-medium">
                    Password
                  </Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    size="md"
                    className="bg-light border-0"
                    style={{ borderRadius: "8px" }}
                  />
                </Form.Group>

                <Button
                  type="submit"
                  className="w-100 mb-3"
                  size="lg"
                  style={{
                    borderRadius: "8px",
                    backgroundColor: "#0f59a3",
                    border: "none",
                  }}
                >
                  Sign Up
                </Button>

                <div className="text-center">
                  <span className="text-muted me-2">
                    Already have an account?
                  </span>
                  <Link
                    to="/sign-in"
                    style={{ color: "#0f59a3", textDecoration: "none" }}
                  >
                    Sign In
                  </Link>
                </div>
              </Form>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default SignUp;
