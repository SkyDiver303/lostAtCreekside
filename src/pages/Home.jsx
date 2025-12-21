import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { BiAbacus } from "react-icons/bi";
import { MdAccountCircle } from "react-icons/md";
import { SiGoogleforms } from "react-icons/si";
import { IoMdNotificationsOutline } from "react-icons/io";
import { FaCheckCircle } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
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
      {/* HERO SECTION WITH WAVE */}
      <section
        className="hero-section position-relative overflow-hidden d-flex align-items-center"
        style={{
          backgroundImage: "url('../images/creekbuilding.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundAttachment: "fixed",
          backgroundRepeat: "no-repeat",
          minHeight: "70vh",
          color: "white",
        }}
      >
        {/* Dark overlay with fade-in animation */}
        <motion.div
          className="position-absolute w-100 h-100 top-0 start-0"
          style={{ background: "rgba(0, 0, 0, 0.4)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />

        {/* Content with fade-in */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="position-relative text-center container"
          style={{ marginTop: "-60px" }}
        >
          <h1 className="display-4 mb-3">LOST AT CREEKSIDE</h1>
          <p className="lead">Finding Your Lost Items At school</p>
          <button className="btn btn-outline-light" onClick={signUp}>
            Sign Up
          </button>
        </motion.div>

        {/* WHITE CURVED WAVE AT BOTTOM */}
        <div className="position-absolute bottom-0 start-0 w-100">
          <svg
            viewBox="0 0 1440 280"
            preserveAspectRatio="none"
            style={{ width: "100%", height: "200px", display: "block" }}
          >
            <path
              fill="#f8f9fa"
              d="
          M0,170
          C360,270 720,70 1080,170
          C1440,270 1440,270 1440,280
          L1440,280
          L0,280
          Z
        "
            />
          </svg>
        </div>
      </section>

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
              <Col md={6} key={index} className="mb-4">
                <motion.div
                  className="apply-post-box hover-zoom"
                  style={{
                    backgroundImage: `url(${box.img})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "400px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    overflow: "hidden",
                  }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <div className="box-overlay"></div>
                  <div className="box-content text-center">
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

      <motion.section
        className="py-5 bg-light"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeIn}
      >
        <Container>
          {/* Intro Row: Image left, text right */}
          <Row className="align-items-center mb-5">
            <Col md={6} className="order-md-1">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {" "}
                <img
                  src={"../images/boxboxbla.png"}
                  alt={"Image of a box"}
                  width="400"
                  height="323"
                  class="border: 5px solid black;"
                />{" "}
              </div>
            </Col>
            <Col md={6} className="order-md-2">
              <h2 className="mb-4">Our Simple Recovery Process</h2>
              <p className="lead">
                Lost something at Creekside? Our platform makes it easy to
                report, match, and recover your items quickly and securely.
              </p>
              <p className="lead">
                Follow the simple steps below to get started — no complicated
                forms or waiting in line at the office.
              </p>
            </Col>
          </Row>

          {/* Zig-zag Steps with Center Line */}
          <br></br>
          <h1 className="text-center mb-5">What Happens If My Item Is Lost?</h1>
          <div className="position-relative">
            {/* Center vertical line (hidden on mobile) */}
            <div
              className="d-none d-md-block position-absolute top-0 start-50 translate-middle-x"
              style={{
                width: "4px",
                height: "100%",
                background:
                  "linear-gradient(to bottom, #ddd 50%, transparent 50%)",
                backgroundSize: "100% 40px",
                zIndex: 1,
              }}
            />

            {/* Step 1: Left */}
            <Row className="align-items-center mb-5">
              <Col md={5}>
                <motion.div
                  className="d-flex align-items-center"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeIn}
                  transition={{ delay: 0.2 }}
                >
                  <div
                    className="flex-shrink-0 d-flex align-items-center justify-content-center rounded-circle bg-white shadow"
                    style={{
                      width: "120px",
                      height: "120px",
                      border: "4px solid #D40000",
                      zIndex: 2,
                    }}
                  >
                    <MdAccountCircle size={60} color="#D40000" />
                  </div>
                  <div className="ms-4">
                    <h4 className="mb-1">1. Sign Up</h4>
                    <p className="mb-0">Create your free account in seconds</p>
                  </div>
                </motion.div>
              </Col>
              <Col md={7} /> {/* Empty spacer */}
            </Row>

            {/* Step 2: Right */}
                       <Row className="align-items-center mb-5 flex-row-reverse" >
              <Col md={5}>
                <motion.div
                  className="d-flex align-items-center"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeIn}
                  transition={{ delay: 0.2 }}
                >
                  <div
                    className="flex-shrink-0 d-flex align-items-center justify-content-center rounded-circle bg-white shadow"
                    style={{
                      width: "120px",
                      height: "120px",
                      border: "4px solid #D40000",
                      zIndex: 2,
                    }}
                  >
                    <SiGoogleforms size={60} color="#D40000" />
                  </div>
                  <div className="ms-4">
                    <h4 className="mb-1">2. Submission</h4>
                    <p className="mb-0">Report your lost item with details and photos</p>
                  </div>
                </motion.div>
              </Col>
              <Col md={7} /> {/* Empty spacer */}
            </Row>


            {/* Step 3: Left */}
            <Row className="align-items-center mb-5">
              <Col md={5}>
                <motion.div
                  className="d-flex align-items-center"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeIn}
                  transition={{ delay: 0.6 }}
                >
                  <div
                    className="flex-shrink-0 d-flex align-items-center justify-content-center rounded-circle bg-white shadow"
                    style={{
                      width: "120px",
                      height: "120px",
                      border: "4px solid #D40000",
                      zIndex: 2,
                    }}
                  >
                    <IoMdNotificationsOutline size={60} color="#D40000" />
                  </div>
                  <div className="ms-4">
                    <h4 className="mb-1">3. Wait for Match</h4>
                    <p className="mb-0">
                      Get notified instantly when someone finds it
                    </p>
                  </div>
                </motion.div>
              </Col>
              <Col md={7} />
            </Row>

            {/* Step 4: Right */}
           <Row className="align-items-center mb-5 flex-row-reverse" >
              <Col md={5}>
                <motion.div
                  className="d-flex align-items-center"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeIn}
                  transition={{ delay: 0.2 }}
                >
                  <div
                    className="flex-shrink-0 d-flex align-items-center justify-content-center rounded-circle bg-white shadow"
                    style={{
                      width: "120px",
                      height: "120px",
                      border: "4px solid #D40000",
                      zIndex: 2,
                    }}
                  >
                    <FaCheckCircle size={60} color="#D40000" />
                  </div>
                  <div className="ms-4">
                    <h4 className="mb-1">4. Retrieve</h4>
                    <p className="mb-0">Coordinate pickup and get your item back!</p>
                  </div>
                </motion.div>
              </Col>
              <Col md={7} /> {/* Empty spacer */}
            </Row>

          </div>
        </Container>
      </motion.section>

      {/* Success Stories Section */}
      <section
        className="success-stories-section py-5"
        style={{ backgroundColor: "#ffff" }}
      >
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
                quote:
                  "This has helped plenty of students find their lost items!",
                img: "../images/perezbla.jpg",
              },
              {
                name: "Colten Herta",
                role: "Student",
                quote:
                  "Without this I would have never found my lost backpack!",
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

      {/* Impact Section */}
      <motion.section
        className="impact-section text-white text-center py-6"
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
