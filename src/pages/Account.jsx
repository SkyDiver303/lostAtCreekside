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
} from "react-bootstrap";
import { listenToItems } from "../utils/database";
import { formatDate } from "../utils/formatDate";
import "bootstrap/dist/css/bootstrap.min.css";

function Account() {
  const navigate = useNavigate();
  const auth = getAuth();
  const [user, setUser] = useState();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState(null);
  const [items, setItems] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [currentPage, setCurrentPage] = useState(1);
  const entriesPerPage = 3;

  // Check authentication state and user role
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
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

  useEffect(() => {
    const unsubscribe = listenToItems(setItems);
    return () => unsubscribe();
  }, []);

  // Filter items
  const filteredItems = items.filter((item) => {
    const matchesStatus =
      statusFilter === "All Statuses" || item.itemStatus === statusFilter;
    const matchesUser = user?.uid === item.userId;
    return matchesStatus && matchesUser;
  });

  // Pagination logic
  const indexOfLastEntry = currentPage * entriesPerPage;
  const indexOfFirstEntry = indexOfLastEntry - entriesPerPage;
  const currentEntries = filteredItems.slice(
    indexOfFirstEntry,
    indexOfLastEntry
  );
  const totalPages = Math.ceil(filteredItems.length / entriesPerPage);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  // Generate array of page numbers for pagination
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const handleItemClick = (itemId) => {
    navigate(`/item/${itemId}`);
  };
  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate("/sign-in");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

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
                <Col className="text-center">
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
          <br></br>
          <br></br>
          <br></br>
          <h2 className="text-center">All Your Items</h2>
          <br></br>

          <Row className="mb-3">
            <Col md={6}>
              <div className="btn-group mb-6" role="group">
                <button
                  value={"lost"}
                  onClick={(e) => setStatusFilter(e.target.value)}
                  type="button"
                  className={`btn ${
                    statusFilter === "lost"
                      ? "btn-primary"
                      : "btn-outline-secondary"
                  }`}
                >
                  Lost Items
                </button>
                <button
                  value={"found"}
                  onClick={(e) => setStatusFilter(e.target.value)}
                  type="button"
                  className={`btn ${
                    statusFilter === "found"
                      ? "btn-primary"
                      : "btn-outline-secondary"
                  }`}
                >
                  Found Items
                </button>
                <button
                  value={"recovered"}
                  onClick={(e) => setStatusFilter(e.target.value)}
                  type="button"
                  className={`btn ${
                    statusFilter === "recovered"
                      ? "btn-primary"
                      : "btn-outline-secondary"
                  }`}
                >
                  Recovered Items
                </button>
                <button
                  value={"All Statuses"}
                  onClick={(e) => setStatusFilter(e.target.value)}
                  type="button"
                  className={`btn ms-2 ${
                    statusFilter === "All Statuses"
                      ? "btn-primary"
                      : "btn-outline-secondary"
                  }`}
                >
                  All
                </button>
              </div>
            </Col>
          </Row>

          {/* Item List */}
          <div className="list-group">
            {currentEntries.length === 0 ? (
              <div className="text-center text-muted mt-3">
                <h5>No Items Made</h5>
              </div>
            ) : (
              currentEntries.map((item, index) => (
                <motion.div
                  key={item.id}
                  className="list-group-item d-flex align-items-start mb-3 bg-light"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <img
                    src={item.itemImage || "../images/noItem.png"}
                    alt="Item"
                    className="me-3 img-with-border"
                    style={{
                      width: "100px",
                      height: "100px",
                      objectFit: "cover",
                      cursor: "pointer",
                    }}
                    onClick={() => handleItemClick(item.id)}
                  />
                  <div
                    className="flex-grow-1"
                    style={{ cursor: "pointer" }}
                    onClick={() => handleItemClick(item.id)}
                  >
                    <h5>{item.itemName}</h5>
                    <p>Item Type: {item.itemType}</p>
                    <p>Item Color: {item.itemColor}</p>
                  </div>
                  <div className="text-end">
                    <h5
                      className={
                        item.itemStatus === "recovered"
                          ? "text-success"
                          : "text-danger"
                      }
                    >
                      {item.itemStatus}:{" "}
                      {formatDate(`${item.itemDate} ${item.itemTime}`)}
                    </h5>
                    <p>Location: {item.itemLocation}</p>
                    <p
                      className={
                        item.submissionStatus === "approved"
                          ? "text-success"
                          : "text-danger"
                      }
                    >
                      Status: {item.submissionStatus}
                    </p>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* Pagination */}
          <nav aria-label="Page navigation">
            <ul className="pagination justify-content-center mt-3">
              <li
                className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
              >
                <a
                  className="page-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handlePageChange(currentPage - 1);
                  }}
                >
                  Previous
                </a>
              </li>
              {pageNumbers.map((number) => (
                <li
                  key={number}
                  className={`page-item ${
                    currentPage === number ? "active" : ""
                  }`}
                >
                  <a
                    className="page-link"
                    onClick={(e) => {
                      e.preventDefault();
                      handlePageChange(number);
                    }}
                  >
                    {number}
                  </a>
                </li>
              ))}
              <li
                className={`page-item ${
                  currentPage === totalPages ? "disabled" : ""
                }`}
              >
                <a
                  className="page-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handlePageChange(currentPage + 1);
                  }}
                >
                  Next
                </a>
              </li>
            </ul>
          </nav>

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
