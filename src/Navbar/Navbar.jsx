import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getAuth, onAuthStateChanged } from "../firebase.js";
import { notificationRead } from "../utils/notification.js";

function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [hasNotifications, setHasNotifications] = useState(true);
  const navigate = useNavigate();
  const auth = getAuth();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, [auth]);
useEffect(() => {
  if (!user) {
    setHasNotifications(false); // No user logged in, so no notifications
    return; // Exit early if no user
  }

  // Set up real-time listener for notifications
  const unsubscribe = notificationRead(user, (hasNoUnreadMessages) => {
    setHasNotifications(!hasNoUnreadMessages); // Invert: true if unread messages exist
  });

  // Cleanup the listener when component unmounts or user changes
  return () => unsubscribe();
}, [user]);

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
      <motion.header initial={{ y: -100 }} animate={{ y: 0 }}>
        <nav className="navbar navbar-expand-lg">
          <div className="container-fluid">
            <Link to="/" style={{ textDecoration: "none" }}>
              <div className="navbar-brand">
                <img src="../images/lostlogo.png" alt="Lost At Creekside" />
              </div>
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasNavbar"
              aria-controls="offcanvasNavbar"
            >
              <span className="navbar-toggler-icon" />
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav mx-auto">
                <li className="nav-item">
                  <Link to="/database" style={{ textDecoration: "none" }}>
                    <motion.div
                      className="nav-link"
                      role="button"
                      initial={{ y: -100 }}
                      animate={{ y: 0 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      Database
                    </motion.div>
                  </Link>
                </li>

                <li className="nav-item dropdown">
                  <motion.div
                    className="nav-link dropdown-toggle"
                    role="button"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    aria-expanded={isDropdownOpen}
                    initial={{ y: -100 }}
                    animate={{ y: 0 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    Submission Form
                  </motion.div>
                  <ul
                    className={`dropdown-menu ${isDropdownOpen ? "show" : ""}`}
                  >
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/lost-item-submission"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        Submit Lost Item
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/found-item-submission"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        Submit Found Item
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item">
                  <Link to="/users-items" style={{ textDecoration: "none" }}>
                    <motion.div
                      className="nav-link"
                      role="button"
                      initial={{ y: -100 }}
                      animate={{ y: 0 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      Your Items
                    </motion.div>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/help" style={{ textDecoration: "none" }}>
                    <motion.div
                      className="nav-link"
                      role="button"
                      initial={{ y: -100 }}
                      animate={{ y: 0 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      Help
                    </motion.div>
                  </Link>
                </li>
              </ul>

              <ul className="navbar-nav ms-auto">
                {user ? (
                  <>
                    <li className="nav-item">
                      <Link
                        to="/notification"
                        style={{ textDecoration: "none" }}
                      >
                        <motion.div
                          className="nav-link"
                          role="button"
                          initial={{ y: -100 }}
                          animate={{ y: 0 }}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <img
                            src={
                              hasNotifications
                                ? "../images/alertNotification.png"
                                : "../images/nonNotification.png"
                            }
                            alt={
                              hasNotifications
                                ? "Notifications"
                                : "No Notifications"
                            }
                            style={{ width: "45px", height: "45px" }}
                          />
                        </motion.div>
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link to="/account" style={{ textDecoration: "none" }}>
                        <motion.div
                          className="nav-link"
                          role="button"
                          initial={{ y: -100 }}
                          animate={{ y: 0 }}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          style={{ marginTop: "10px" }}
                        >
                          Account
                        </motion.div>
                      </Link>
                    </li>
                  </>
                ) : (
                  <>
                    <li className="nav-item">
                      <Link to="/sign-in" style={{ textDecoration: "none" }}>
                        <motion.div
                          className="nav-link"
                          role="button"
                          initial={{ y: -100 }}
                          animate={{ y: 0 }}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          Sign In
                        </motion.div>
                      </Link>
                    </li>
                    <li className="nav-item ms-2">
                      <Link to="/sign-up" style={{ textDecoration: "none" }}>
                        <motion.div
                          className="nav-link"
                          role="button"
                          initial={{ y: -100 }}
                          animate={{ y: 0 }}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          Sign Up
                        </motion.div>
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </nav>
        <div
          className="offcanvas offcanvas-end"
          tabIndex={-1}
          id="offcanvasNavbar"
          aria-labelledby="offcanvasNavbarLabel"
        >
          <div className="offcanvas-header">
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            />
          </div>
          <div className="offcanvas-body">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link to="/" style={{ textDecoration: "none" }}>
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                    Homepage
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/database" style={{ textDecoration: "none" }}>
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                    Database
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/lost-item-submission"
                  style={{ textDecoration: "none" }}
                >
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                    Submit Lost Item
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/found-item-submission"
                  style={{ textDecoration: "none" }}
                >
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                    Submit Found Item
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/users-items" style={{ textDecoration: "none" }}>
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                    Your Items
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/help" style={{ textDecoration: "none" }}>
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                    Help
                  </div>
                </Link>
              </li>
              {user ? (
                <>
                  <li className="nav-item">
                    <Link to="/account" style={{ textDecoration: "none" }}>
                      <div
                        className="nav-link"
                        role="button"
                        data-bs-dismiss="offcanvas"
                      >
                        Account
                      </div>
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/" style={{ textDecoration: "none" }}>
                      <div
                        className="nav-link"
                        role="button"
                        data-bs-dismiss="offcanvas"
                        onClick={handleLogout}
                      >
                        Logout
                      </div>
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item">
                    <Link to="/sign-in" style={{ textDecoration: "none" }}>
                      <div
                        className="nav-link"
                        role="button"
                        data-bs-dismiss="offcanvas"
                      >
                        Sign In
                      </div>
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/sign-up" style={{ textDecoration: "none" }}>
                      <div
                        className="nav-link"
                        role="button"
                        data-bs-dismiss="offcanvas"
                      >
                        Sign Up
                      </div>
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </motion.header>
    </>
  );
}

export default Navbar;
