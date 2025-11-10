import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { BiAbacus } from "react-icons/bi";
import { MdAccountCircle } from "react-icons/md";
import { SiGoogleforms } from "react-icons/si";
import { IoMdNotificationsOutline } from "react-icons/io";
import { FaCheckCircle } from "react-icons/fa";
const Home = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };
  const navigate = useNavigate();
  const signUp = () => {
    navigate("/sign-up");
  };
  const database = () => {
    navigate("/database");
  };
  const lostItemSubmission = () => {
    navigate("/lost-item-submission");
  };
  const buttonActions = {
    database: database,
    lostItemSubmission: lostItemSubmission,
  };
  return (
    <div className="main-content">
      {/* Hero Section */}
      <motion.section
        className="hero-section center py-5"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <Container>
          <br></br>
          <br></br>
          <h1 className="display-4 mb-4">LOST AT CREEKSIDE</h1>
          <p className="lead mb-4">
            Finding Your Lost Items At Creekside Highschool
          </p>
          <Button variant="light" size="lg" onClick={signUp}>
            Sign Up➔
          </Button>
        </Container>
      </motion.section>

      {/* Apply and Post Box */}
      <section className="apply-post-box py-5">
        <Container>
          <Row className="justify-content-center">
            {[
              {
                title: "Lost And Found Database",
                img: "../images/databasebla.png",
                button: "database",
              },
              {
                title: "Submit Item",
                img: "../images/lostimgbla.png",
                button: "lostItemSubmission",
              },
            ].map((box, index) => (
              <Col md={5} key={index} className="mb-4">
                <motion.div
                  className="apply-post-box"
                  style={{
                    backgroundImage: `url(${box.img})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "300px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                  }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <div className="box-overlay">
                    <h4 className="text-white">{box.title}</h4>
                    <button
                      className="btn btn-outline-light"
                      onClick={() => buttonActions[box.button]()}
                    >
                      Learn More
                    </button>
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      {/* Success Stories Section */}
      <section className="success-stories-section bg-light py-5">
        <Container>
          <motion.h2
            className="text-center mb-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            style={{ fontWeight: "bold" }}
          >
            Success Stories
          </motion.h2>
          <Row>
            {[
              {
                name: "Sergio Perez",
                role: "Administrator ",
                quote: "This has helped plenty of students find their lost items!",
                img: "../images/perezbla.jpg",
              },
              {
                name: "Colten Herta",
                role: "Student",
                quote: "Without this I would have never found my lost backpack!",
                img: "../images/coltenbla.jpg",
              },
              {
                name: "Oliver Neiman",
                role: "Student",
                quote: "This saved me from losing my laptop forever!",
                img: "../images/oliverbla.jpg",
              },
            ].map((story, index) => (
              <Col md={4} key={index} className="mb-4">
                <motion.div
                  className="story-card text-center p-4"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeIn}
                  transition={{ delay: index * 0.2 }}
                >
                  <img
                    src={story.img}
                    alt={story.name}
                    className="story-img mb-3"
                  />
                  <h6 style={{ color: "#D40000" }}>{story.name}</h6>
                  <p className="text-muted">{story.role}</p>
                  <p>"{story.quote}"</p>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section
        className="py-5"
        style={{ minHeight: "100vh", backgroundColor: "#ffff" }}
      >
        <Container>
          <h1 className="text-center mb-5">How Does It Work</h1>
          <Row className="justify-content-center align-items-center">
            <Col xs={12} md={10} className="text-center">
              <motion.div
                className="d-flex flex-column align-items-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
              >
                <div className="step-circle bg-danger text-white d-flex align-items-center justify-content-center">
                  <MdAccountCircle size={40} />
                </div>
                <h4>Sign Up</h4>
                <p>Sign up to the website</p>
              </motion.div>
              <motion.div
                className="line my-4"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <hr style={{ borderTop: "2px dashed #ccc" }} />
              </motion.div>
              <motion.div
                className="d-flex flex-column align-items-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
              >
                <div className="step-circle bg-danger text-white d-flex align-items-center justify-content-center">
                  <SiGoogleforms size={40}/>
                </div>
                <h4>Submission</h4>
                <p>Submit your lost item</p>
              </motion.div>
              <motion.div
                className="line my-4"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <hr style={{ borderTop: "2px dashed #ccc" }} />
              </motion.div>
              <motion.div
                className="d-flex flex-column align-items-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
              >
                <div className="step-circle bg-danger text-white d-flex align-items-center justify-content-center">
                  <IoMdNotificationsOutline size={40}/>
                </div>
                <h4>Wait</h4>
                <p>Wait for someone to find it</p>
              </motion.div>
              <motion.div
                className="line my-4"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <hr style={{ borderTop: "2px dashed #ccc" }} />
              </motion.div>
              <motion.div
                className="d-flex flex-column align-items-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
              >
                <div className="step-circle bg-danger text-white d-flex align-items-center justify-content-center">
                  <FaCheckCircle size={40} />
                </div>
                <h4>Results</h4>
                <p>Get your item back</p>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Impact Section */}
      <motion.section
        className="impact-section text-white text-center py-5"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        <Container>
          <h2 className="mb-5">Our Impact</h2>
          <Row>
            <Col md={4}>
              <h4>500+</h4>
              <p>Objects Found</p>
            </Col>
            <Col md={4}>
              <h4>1000+</h4>
              <p>Objects Submitted</p>
            </Col>
            <Col md={4}>
              <h4>670+</h4>
              <p>Students Registered</p>
            </Col>
          </Row>
        </Container>
      </motion.section>
    </div>
  );
};

export default Home;
