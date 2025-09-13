import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { getAuth, doc, getDoc, onAuthStateChanged, db } from "../firebase.js";
import { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Spinner,
  Alert,
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function Account() {
  const navigate = useNavigate();
  const auth = getAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState(null);

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate("/sign-in");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };
  // Check authentication state and user role
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        localStorage.setItem("loggedInUserId", currentUser.uid);
        const docRef = doc(db, "users", currentUser.uid);

        getDoc(docRef)
          .then((docSnap) => {
            if (docSnap.exists()) {
              const userData = docSnap.data();
              setUserName(userData.userFullName);
              if (userData.userLevel === "admin") setIsAdmin(true);
              else {
                setIsAdmin(false);
              }
            } else {
              setIsAdmin(false);
            }
          })
          .catch((error) => {
            console.error("Error fetching user document:", error);
          });
      } else {
        localStorage.removeItem("loggedInUserId");
        setIsAdmin(false);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  });

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3, delay: 0.2 },
    },
  };
  if (loading) {
    return (
      <Container
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "100vh" }}
      >
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  return (
    <>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <Container className="py-5">
          <Row className="mb-4">
            <Col>
              <h1 className="text-center">Welcome, {userName}!</h1>
              <p className="text-center text-muted">
                Manage Your Lost And Found Items For The School Community.
              </p>
            </Col>
          </Row>

          <Row xs={1} md={2} lg={3} className="g-4">
            <Col>
              <motion.div
                variants={cardVariants}
                initial="hidden"
                animate="visible"
              >
                <Card className="h-100">
                  <Card.Body>
                    <Card.Title>Report Lost Item</Card.Title>
                    <Card.Text>TEMP</Card.Text>
                    <Button
                      variant="primary"
                      onClick={() => navigate("/lost-item-submission")}
                      className="w-100"
                    >
                      Report Lost Item
                    </Button>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
            <Col>
              <motion.div
                variants={cardVariants}
                initial="hidden"
                animate="visible"
              >
                <Card className="h-100">
                  <Card.Body>
                    <Card.Title>Report Found Item</Card.Title>
                    <Card.Text>Temp</Card.Text>
                    <Button
                      variant="primary"
                      onClick={() => navigate("/found-item-submission")}
                      className="w-100"
                    >
                      Report Found Item
                    </Button>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>

            <Col>
              <motion.div
                variants={cardVariants}
                initial="hidden"
                animate="visible"
              >
                <Card className="h-100">
                  <Card.Body>
                    <Card.Title>Browse Found Items</Card.Title>
                    <Card.Text>Temp</Card.Text>
                    <Button
                      variant="primary"
                      onClick={() => navigate("/database")}
                      className="w-100"
                    >
                      Items Database
                    </Button>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>

            {isAdmin && (
              <>
                <Col></Col>
                <Col>
                  <motion.div
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <Card className="h-100">
                      <Card.Body>
                        <Card.Title>Admin Dashboard</Card.Title>
                        <Card.Text>TEMP</Card.Text>
                        <Button
                          variant="danger"
                          onClick={() => navigate("/admin")}
                          className="w-100"
                        >
                          Admin
                        </Button>
                      </Card.Body>
                    </Card>
                  </motion.div>
                </Col>
              </>
            )}
          </Row>

          <Row className="mt-4">
            <Col className="text-center">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleLogout}
              >
                Log Out
              </button>
            </Col>
          </Row>
        </Container>
      </motion.div>
    </>
  );
}

export default Account;
