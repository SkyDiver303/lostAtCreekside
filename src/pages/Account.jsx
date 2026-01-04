// src/pages/Account.jsx
import React, { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Button, Card, Form } from "react-bootstrap";
import { getAuth, onAuthStateChanged } from "../firebase.js";
import { doc, getDoc } from "../firebase.js";
import { db } from "../firebase.js";
import { listenToUserItems, listenToApprovedItems } from "../utils/database";
import { formatDate } from "../utils/formatDate";
import { useNavigate } from "react-router-dom";
import AutocompleteInput from "../utils/AutoComplete.jsx";

const Account = () => {
  const auth = getAuth();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userName, setUserName] = useState("Guest");
  const [loading, setLoading] = useState(true);
  const [userItems, setUserItems] = useState([]); // User's own items
  const [approvedItems, setApprovedItems] = useState([]); // Public approved items
  const [searchQuery, setSearchQuery] = useState("");
  const [showMineOnly, setShowMineOnly] = useState(false);
  const entriesPerPage = 3;
  const [currentPage, setCurrentPage] = useState(1);

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate("/sign-in");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  // Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        localStorage.setItem("loggedInUserId", currentUser.uid);

        const docRef = doc(db, "users", currentUser.uid);
        try {
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const userData = docSnap.data();
            setUserName(
              userData.userFullName || currentUser.displayName || "User"
            );
            setIsAdmin(userData.userLevel === "admin");
          }
        } catch (error) {
          console.error("Error fetching user document:", error);
        }
      } else {
        setUser(null);
        setUserName("Guest");
        setIsAdmin(false);
        localStorage.removeItem("loggedInUserId");
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth]);

  // Fetch user's own items (optimized query)
  useEffect(() => {
    if (!user) {
      setUserItems([]);
      return;
    }

    const unsubscribe = listenToUserItems(user.uid, (items) => {
      setUserItems(items);
    });

    return () => unsubscribe();
  }, [user]);

  // Fetch approved items for public view (optimized with limit)
  useEffect(() => {
    const unsubscribe = listenToApprovedItems(
      (items) => {
        setApprovedItems(items);
      },
      { maxItems: 50 } // Only need recent items for account page
    );

    return () => unsubscribe();
  }, []);

  // Stats based on user's items
  const yourLostItems = userItems.filter(
    (item) => item.itemStatus === "lost"
  ).length;

  const totalItems = userItems.length;

  const yourReviewedItems = userItems.filter(
    (item) => item.submissionStatus === "pending"
  ).length;

  // Visible items based on toggle
  const visibleItems = showMineOnly ? userItems : approvedItems;

  const recentItems = [...visibleItems]
    .sort((a, b) => {
      const dateA = new Date(`${a.itemDate} ${a.itemTime || ""}`);
      const dateB = new Date(`${b.itemDate} ${b.itemTime || ""}`);
      return dateB - dateA;
    })
    .slice(0, 6);

  const filteredItems = recentItems.filter((item) => {
    const matchesSearch =
      item.itemName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.itemDescription?.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSearch;
  });

  const itemNames = useMemo(
    () =>
      [...new Set(visibleItems.map((item) => item.itemName).filter(Boolean))].sort(),
    [visibleItems]
  );

  // Pagination
  const totalPages = Math.ceil(filteredItems.length / entriesPerPage);
  const indexOfLastEntry = currentPage * entriesPerPage;
  const indexOfFirstEntry = indexOfLastEntry - entriesPerPage;

  const paginatedItems = filteredItems.slice(
    indexOfFirstEntry,
    indexOfLastEntry
  );

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  // Get display image URL - prefer thumbnail for list view
  const getDisplayImageUrl = (item) => {
    return item.itemThumbnailUrl || item.itemImageUrl || "../images/noItem.png";
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </Container>
    );
  }

  return (
    <div>
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <br/>
        <Container className="text-center py-2">
          <h1 className="display-5 fw-bold">
            Welcome, {userName} to Lost At Creekside!
          </h1>
          <div className="lead">
            Helping our Creekside reunite with lost belongings.
          </div>
        </Container>
      </motion.div>

      <div className="text-center py-4" >
        <button
          className="btn btn-lg me-2"
          style={{
            background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-dark) 100%)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-3) var(--space-6)',
          }}
          onClick={() => navigate("/database")}
        >
          Database
        </button>
        {isAdmin && (
          <button
            className="btn btn-lg"
            style={{
              background: 'transparent',
              color: 'var(--color-accent)',
              border: '2px solid var(--color-accent)',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-3) var(--space-6)',
            }}
            onClick={() => navigate("/admin")}
          >
            Admin
          </button>
        )}
      </div>

      {/* Stats */}
      <Container className="my-5">
        <Row className="g-4">
          <Col md={4}>
            <div className="stat-card stat-card-primary">
              <p className="stat-card-title">Your Lost Items</p>
              <h2 className="stat-card-value stat-card-value-primary">{yourLostItems}</h2>
            </div>
          </Col>
          <Col md={4}>
            <div className="stat-card stat-card-success">
              <p className="stat-card-title">Your Total Items</p>
              <h2 className="stat-card-value stat-card-value-success">{totalItems}</h2>
            </div>
          </Col>
          <Col md={4}>
            <div className="stat-card stat-card-warning">
              <p className="stat-card-title">Pending Review</p>
              <h2 className="stat-card-value stat-card-value-warning">{yourReviewedItems}</h2>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Search + Toggle */}
      <Container className="my-5">
        <Form className="d-flex gap-2 align-items-end">
          <Form.Group className="flex-grow-1">
            <Form.Label>Quick Search Recent Items</Form.Label>
            <AutocompleteInput
            placeholder="Search Item Names"
            value={searchQuery}
            onChange={setSearchQuery}
            suggestions={itemNames}
          />
          </Form.Group>

          <button
            type="button"
            onClick={() => {
              setShowMineOnly(!showMineOnly);
              setCurrentPage(1);
            }}
            style={{
              background: showMineOnly
                ? 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-dark) 100%)'
                : 'transparent',
              color: showMineOnly ? 'white' : 'var(--color-gray-600)',
              border: showMineOnly ? 'none' : '2px solid var(--color-gray-300)',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-2) var(--space-4)',
              fontFamily: 'var(--font-display)',
              fontWeight: 500,
            }}
          >
            My Posts
          </button>
        </Form>
      </Container>

      {/* Items */}
      <Container className="my-5">
        <h2 className="mb-4">Recent Items ({filteredItems.length})</h2>

        {paginatedItems.length === 0 ? (
          <div className="text-center text-muted py-5">
            {searchQuery || showMineOnly
              ? "No items match your filters."
              : "No recent items available yet."}
          </div>
        ) : (
          <Row>
            {paginatedItems.map((item, index) => (
              <Col md={6} lg={4} key={item.id} className="mb-4">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                >
                  <Card
                    className="h-100 shadow-sm"
                    style={{ cursor: "pointer" }}
                    onClick={() => (window.location.href = `/item/${item.id}`)}
                  >
                    <Card.Img
                      variant="top"
                      src={getDisplayImageUrl(item)}
                      alt={item.itemName}
                      style={{
                        height: "200px",
                        objectFit: "cover",
                        backgroundColor: "#f0f0f0",
                      }}
                      loading="lazy"
                      onError={(e) => {
                        e.target.src = "../images/noItem.png";
                      }}
                    />
                    <Card.Body>
                      <Card.Title>{item.itemName || "Unnamed Item"}</Card.Title>
                      <Card.Text className="text-truncate">
                        <div>
                          {item.itemStatus} At:{" "}
                          {item.itemDate &&
                            formatDate(
                              `${item.itemDate} ${item.itemTime || ""}`
                            )}
                        </div>
                        <div className="text-muted">
                          Submission Status: {item.submissionStatus}
                        </div>
                      </Card.Text>
                      <button
                        style={{
                          background: 'transparent',
                          color: 'var(--color-accent)',
                          border: '2px solid var(--color-accent)',
                          borderRadius: 'var(--radius-lg)',
                          padding: 'var(--space-2) var(--space-4)',
                          fontFamily: 'var(--font-display)',
                          fontWeight: 500,
                          fontSize: 'var(--text-sm)',
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          window.location.href = `/item/${item.id}`;
                        }}
                      >
                        View Details
                      </button>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav className="mt-5">
            <ul className="pagination justify-content-center">
              <li
                className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
              >
                <button
                  className="page-link"
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  Previous
                </button>
              </li>

              {pageNumbers.map((number) => (
                <li
                  key={number}
                  className={`page-item ${
                    currentPage === number ? "active" : ""
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(number)}
                  >
                    {number}
                  </button>
                </li>
              ))}

              <li
                className={`page-item ${
                  currentPage === totalPages ? "disabled" : ""
                }`}
              >
                <button
                  className="page-link"
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        )}
        <button
          type="button"
          style={{
            background: 'linear-gradient(135deg, var(--color-secondary) 0%, var(--color-secondary-dark) 100%)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-3) var(--space-6)',
            fontFamily: 'var(--font-display)',
            fontWeight: 500,
          }}
          onClick={handleLogout}
        >
          Log Out
        </button>
      </Container>
    </div>
  );
};

export default Account;
