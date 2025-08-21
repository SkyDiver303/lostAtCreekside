import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <motion.header initial={{ y: -100 }} animate={{ y: 0 }}>
        <nav className="navbar navbar-expand-lg">
          <div className="container-fluid">
            <Link to="/" style={{ textDecoration: "none" }}>
              <div className="navbar-brand">
                <img
                  src="../images/temp.webp"
                  alt="Lost At Creekside"
                />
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
                  <Link to="/TEMP" style={{ textDecoration: "none" }}>
                    <motion.div
                      className="nav-link"
                      role="button"
                      initial={{ y: -100 }}
                      animate={{ y: 0 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      TEMP
                    </motion.div>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/TEMP" style={{ textDecoration: "none" }}>
                    <motion.div
                      className="nav-link"
                      role="button"
                      initial={{ y: -100 }}
                      animate={{ y: 0 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      TEMP
                    </motion.div>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/TEMP" style={{ textDecoration: "none" }}>
                    <motion.div
                      className="nav-link"
                      role="button"
                      initial={{ y: -100 }}
                      animate={{ y: 0 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      TEMP
                    </motion.div>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    to="/TEMP"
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
                      TEMP
                    </motion.div>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/TEMP" style={{ textDecoration: "none" }}>
                    <motion.div
                      className="nav-link"
                      role="button"
                      initial={{ y: -100 }}
                      animate={{ y: 0 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      TEMP
                    </motion.div>
                  </Link>
                </li>

                
              </ul>
              <ul className="navbar-nav ms-auto">
                <li className="nav-item" >
                  <Link to="/sign-in" style={{ textDecoration: "none"}}>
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
                    HOMEPAGE
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/TEMP" style={{ textDecoration: "none" }}>
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                    TEMP
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/TEMP" style={{ textDecoration: "none" }}>
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                    TEMP
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/TEMP" style={{ textDecoration: "none" }}>
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                    TEMP
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/TEMP"
                  style={{ textDecoration: "none" }}
                >
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                   TEMP
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/TEMP" style={{ textDecoration: "none" }}>
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                    TEMP
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/TEMP" style={{ textDecoration: "none" }}>
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                    TEMP
                  </div>
                </Link>
              </li>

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
              </li>              <li className="nav-item">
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
            </ul>
          </div>
        </div>
      </motion.header>
    </>
  );
}

export default Navbar;
