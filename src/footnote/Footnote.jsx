import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";

function Footnote() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* Footer Section */}
      <motion.footer
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="footer-section bg-dark text-white py-3 mt-auto"
      >
        <Container>
          {/* Logo & Site Name (Center on md+) */}
          <div className="d-flex align-items-center">
            <a href="/" className="d-inline-block">
              <img
                src={"../images/lostlogo.png"}
                alt="Lost At Creekside Logo"
                style={{ height: "60px", maxWidth: "100%" }}
                className="img-fluid"
              />
            </a>
            <h4 className="mb-0 fw-bold me-3">Lost At Creekside</h4>
          </div>

          <br></br>

          <Row className="gy-4">
            {/* Explore Links */}
            <Col md={6}>
              <h5 className="mb-2 text-uppercase fw-bold">EXPLORE:</h5>
              <ul className="list-unstyled">
                {[
                  { title: "Database", link: "/database" },
                  { title: "Submit Lost Item", link: "/lost-item-submission" },
                  {
                    title: "Submit Found Item",
                    link: "/found-item-submission",
                  },
                  { title: "Your Items", link: "/users-item" },
                  { title: "Help", link: "/help" },
                  { title: "Judge", link: "/judge" },
                  { title: "Account", link: "/account" },
                  { title: "Notification", link: "/notification" },
                ].map((job, index) => (
                  <li key={index} className="mb-2">
                    <a
                      href={job.link}
                      className="text-white text-decoration-none"
                    >
                      {job.title}
                    </a>
                  </li>
                ))}
              </ul>
            </Col>

            {/* Contact & Legal */}
            <Col md={6} className="text-md-end">
              <h5 className="mb-2 text-uppercase fw-bold">Contact Us:</h5>
              <p className="mb-3">
                <a
                  href="mailto:thomas.xu28@icloud.com"
                  className="text-white text-decoration-none opacity-75 hover-opacity-100 transition-opacity"
                >
                  <i className="bi bi-envelope me-2"></i>
                  thomas.xu28@icloud.com
                </a>
              </p>

              <p className="mb-2">
                &copy; {currentYear} Lost At Creekside. All rights reserved.
              </p>
              <p className="mb-2">Developed by Brandon M, Nathan T, Zichen X</p>
              <p className="mb-0">Version 1.2.2</p>
            </Col>
          </Row>
        </Container>
      </motion.footer>
    </>
  );
}

export default Footnote;
