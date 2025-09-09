import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { BiAbacus } from "react-icons/bi";
const Home = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };
  const navigate = useNavigate();
  const gotohelp = () => {
    navigate("/help");
  };
  const jobsToApply = () => {
    navigate("/jobs-to-apply");
  };
  const createJobs = () => {
    navigate("/create-jobs");
  };
  const buttonActions = {
    jobsToApply: jobsToApply,
    createJobs: createJobs,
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
          <Button variant="light" size="lg" onClick={() => document.getElementById("how-it-works").scrollIntoView({ behavior: "smooth" })}>
            Learn More➔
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
                desc: "TEMP",
                img: "../images/temp.jpg",
                button: "TEMP",
              },
              {
                title: "Submit Item",
                desc: "TEMP",
                img: "../images/temp.jpg",
                button: "TEMP",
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
                    <p className="text-white mb-3">{box.desc}</p>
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
                quote: "TEMP",
                img: "../images/perezbla.jpg",
              },
              {
                name: "Colten Herta",
                role: "Student",
                quote: "TEMP",
                img: "../images/coltenbla.jpg",
              },
              {
                name: "Oliver Neiman",
                role: "Student",
                quote: "The versatility and simplicity of the website, along with the intuitively designed features makes this website one of a kind.",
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
        id="how-it-works"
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
                  <BiAbacus size={40} />
                </div>
                <h4>TEMP</h4>
                <p>TEMP</p>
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
                  <BiAbacus size={40} />
                </div>
                <h4>TEMP</h4>
                <p>TEMP</p>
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
                  <BiAbacus size={40} />
                </div>
                <h4>TEMP</h4>
                <p>TEMP</p>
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
                  <BiAbacus size={40} />
                </div>
                <h4>TEMP</h4>
                <p>TEMP</p>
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
          <h2 className="mb-5">Lost At Creekside Satistics</h2>
          <Row>
            <Col md={4}>
              <h4>TEMP</h4>
              <p>TEMP</p>
            </Col>
            <Col md={4}>
              <h4>TEMP</h4>
              <p>TEMP</p>
            </Col>
            <Col md={4}>
              <h4>TEMP</h4>
              <p>TEMP</p>
            </Col>
          </Row>
        </Container>
      </motion.section>
    </div>
  );
};

export default Home;
