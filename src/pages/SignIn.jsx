import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";
import { Container, Row, Col, Button, Form, Alert } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { signIn } from "../utils/signIn.js";

function SignUp() {
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignIn = async (e) => {
    e.preventDefault();
    const result = await signIn(email, password);

    setMessage(result.message);
    setTimeout(() => setMessage(""), 3000);

    if (result.success){
      if(result.userLevel === "admin"){
        navigate("/account");
      }else{
        navigate("/account");
      }
    }
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-md-center">
        <Col md={6}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-center mb-4">Sign In</h2>
            {message && (
              <Alert
                variant={message.includes("Error") ? "danger" : "success"}
                className="text-center"
              >
                {message}
              </Alert>
            )}
            <Form onSubmit={handleSignIn}>
              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email Address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Enter Your Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </Form.Group>

              <Button variant="primary" type="submit" className="w-100">
                Sign In
              </Button>
            </Form>
            <p className="text-center mt-3">
              Need To Make An Account? <Link to="/sign-up">Sign Up</Link>
            </p>
            <br></br>
            <br></br>
            <br></br>
          </motion.div>
        </Col>
      </Row>
    </Container>
  );
}

export default SignUp;
