import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";

function Footnote() {
  return (
    <>
      {/* Footer Section */}
      <motion.div
          initial={{ y: -100 }}
          animate={{ y: 0 }}
        >
      <footer className="footer-section bg-dark text-white py-4">

          <Container>
            <Row>
              <Col md={6}>
                <h5 className="mb-3">EXPLORE:</h5>
                <ul className="list-unstyled">
                  {[
                    { title: "Database", link: "/database" },
                    { title: "Submit Lost Item", link: "/lost-item-submission" },
                    { title: "Submit Found Item", link: "/found-item-submission" },
                    { title: "Your Items", link: "/users-item" },
                    { title: "Help", link: "/help" },
                    { title: "Judge", link: "/judge"},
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
              <Col md={6} className="text-md-end">
                <h5 className="mb-3">CONTACT US</h5>
                <p>
                  <a
                    href="mailto:thomas.xu28@icloud.com"
                    className="text-white text-decoration-none"
                  >
                    Email: thomas.xu28@icloud.com
                  </a>
                </p>
                <p className="mt-3">
                  &copy; {new Date().getFullYear()} Lost At Creekside. All rights
                  reserved.
                </p>
                <p className="mt-3">
                  Developed By Brandon M, Nathan T, Zichen X
                </p>
                <p>
                  V 1.2.2
                </p>
              </Col>
            </Row>
          </Container>

      </footer>
      </motion.div>
    </>
  );
}


export default Footnote;
