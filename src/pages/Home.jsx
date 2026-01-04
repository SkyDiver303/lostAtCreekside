import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { MdAccountCircle } from "react-icons/md";
import { SiGoogleforms } from "react-icons/si";
import { IoMdNotificationsOutline } from "react-icons/io";
import { FaCheckCircle, FaArrowRight, FaSearch, FaClipboardList } from "react-icons/fa";
import { HiOutlineDocumentSearch, HiOutlineClipboardList, HiOutlineBell, HiOutlineBadgeCheck } from "react-icons/hi";

const Home = () => {
  const navigate = useNavigate();

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <div className="main-content">
      {/* ═══════════════════════════════════════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="hero-section">
        {/* Background Image */}
        <div
          className="hero-background"
          style={{ backgroundImage: "url('../images/creekbuilding.jpg')" }}
        />

        {/* Gradient Overlay */}
        <div className="hero-overlay" />

        {/* Decorative Pattern */}
        <div className="hero-pattern" />

        {/* Floating Accent Shapes */}
        <div className="hero-shapes">
          <div className="hero-shape hero-shape-1" />
          <div className="hero-shape hero-shape-2" />
        </div>

        {/* Hero Content */}
        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          {/* Badge */}
          <motion.div className="hero-badge" variants={fadeInUp}>
            <span className="hero-badge-dot" />
            <span className="hero-badge-text">Creekside High School</span>
          </motion.div>

          {/* Title */}
          <motion.h1 className="hero-title" variants={fadeInUp}>
            Never Lose Your
            <br />
            <span className="hero-title-accent">Belongings</span> Again
          </motion.h1>

          {/* Subtitle */}
          <motion.p className="hero-subtitle" variants={fadeInUp}>
            The official lost and found platform for Creekside students.
            Report lost items, find what you're missing, and reconnect with your belongings.
          </motion.p>

          {/* Buttons */}
          <motion.div className="hero-buttons" variants={fadeInUp}>
            <button
              className="btn-lac btn-lac-accent btn-lac-lg"
              onClick={() => navigate("/sign-up")}
            >
              Get Started
              <FaArrowRight />
            </button>
            <button
              className="btn-lac btn-lac-ghost btn-lac-lg"
              onClick={() => navigate("/database")}
            >
              Browse Database
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div className="hero-stats" variants={fadeInUp}>
            <div className="hero-stat">
              <div className="hero-stat-value">500+</div>
              <div className="hero-stat-label">Items Found</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">670+</div>
              <div className="hero-stat-label">Students</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">85%</div>
              <div className="hero-stat-label">Recovery Rate</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Wave Transition */}
        <div className="hero-wave">
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M0,40 C320,100 420,20 720,60 C1020,100 1200,20 1440,60 L1440,120 L0,120 Z" />
          </svg>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          FEATURE CARDS SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="features-section">
        <Container>
          <motion.div
            className="section-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
          >
            <h2>How Can We Help?</h2>
            <div className="divider-lac" />
            <p>
              Choose what you need - whether you've lost something or found an item that belongs to someone else.
            </p>
          </motion.div>

          <motion.div
            className="feature-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            {/* Database Card */}
            <motion.div
              className="feature-card"
              variants={fadeInUp}
              onClick={() => navigate("/database")}
            >
              <div className="feature-card-icon">
                <FaSearch />
              </div>
              <h3 className="feature-card-title">Search Database</h3>
              <p className="feature-card-description">
                Browse through all reported lost and found items.
                Filter by type, color, location, and date to find what you're looking for.
              </p>
              <span className="feature-card-link">
                Explore Items <FaArrowRight />
              </span>
            </motion.div>

            {/* Report Lost Card */}
            <motion.div
              className="feature-card"
              variants={fadeInUp}
              onClick={() => navigate("/lost-item-submission")}
            >
              <div className="feature-card-icon">
                <FaClipboardList />
              </div>
              <h3 className="feature-card-title">Report Lost Item</h3>
              <p className="feature-card-description">
                Lost something at school? Submit a detailed report and we'll help you track it down.
                Get notified when there's a match.
              </p>
              <span className="feature-card-link">
                Report Now <FaArrowRight />
              </span>
            </motion.div>

            {/* Report Found Card */}
            <motion.div
              className="feature-card"
              variants={fadeInUp}
              onClick={() => navigate("/found-item-submission")}
            >
              <div className="feature-card-icon" style={{ background: 'linear-gradient(135deg, #38a169 0%, #2f855a 100%)' }}>
                <FaCheckCircle />
              </div>
              <h3 className="feature-card-title">Submit Found Item</h3>
              <p className="feature-card-description">
                Found something that isn't yours? Help a fellow student by reporting it.
                Be a hero in someone's day!
              </p>
              <span className="feature-card-link">
                Submit Item <FaArrowRight />
              </span>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          HOW IT WORKS SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="process-section">
        <Container>
          <motion.div
            className="process-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
          >
            <p className="process-header-label">Simple Process</p>
            <h2>How It Works</h2>
            <div className="divider-lac" />
          </motion.div>

          {/* Intro Section */}
          <motion.div
            className="process-intro"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
          >
            <div className="process-intro-image">
              <img
                src="../images/boxboxbla.png"
                alt="Lost and Found Box"
              />
            </div>
            <div className="process-intro-text">
              <h3>Our Simple Recovery Process</h3>
              <p>
                Lost something at Creekside? Our platform makes it easy to report,
                match, and recover your items quickly and securely.
              </p>
              <p>
                Follow the simple steps below to get started — no complicated
                forms or waiting in line at the office.
              </p>
            </div>
          </motion.div>

          {/* Steps */}
          <div className="process-steps">
            <div className="process-timeline d-none d-md-block" />

            {/* Step 1 */}
            <motion.div
              className="process-step"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="process-step-content">
                <p className="process-step-number">Step 01</p>
                <h4 className="process-step-title">Create Account</h4>
                <p className="process-step-description">
                  Sign up with your email in seconds. Your account helps us notify you when items match.
                </p>
              </div>
              <div className="process-step-icon">
                <MdAccountCircle size={36} color="#1a365d" />
              </div>
              <div className="process-step-content d-none d-md-block" />
            </motion.div>

            {/* Step 2 */}
            <motion.div
              className="process-step"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="process-step-content d-none d-md-block" />
              <div className="process-step-icon">
                <SiGoogleforms size={32} color="#1a365d" />
              </div>
              <div className="process-step-content">
                <p className="process-step-number">Step 02</p>
                <h4 className="process-step-title">Submit Report</h4>
                <p className="process-step-description">
                  Fill out a quick form with item details and photos. The more detail, the better the match.
                </p>
              </div>
            </motion.div>

            {/* Step 3 */}
            <motion.div
              className="process-step"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="process-step-content">
                <p className="process-step-number">Step 03</p>
                <h4 className="process-step-title">Get Notified</h4>
                <p className="process-step-description">
                  Receive instant notifications when someone reports finding your item or a match is found.
                </p>
              </div>
              <div className="process-step-icon">
                <IoMdNotificationsOutline size={36} color="#1a365d" />
              </div>
              <div className="process-step-content d-none d-md-block" />
            </motion.div>

            {/* Step 4 */}
            <motion.div
              className="process-step"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="process-step-content d-none d-md-block" />
              <div className="process-step-icon">
                <FaCheckCircle size={32} color="#1a365d" />
              </div>
              <div className="process-step-content">
                <p className="process-step-number">Step 04</p>
                <h4 className="process-step-title">Retrieve Item</h4>
                <p className="process-step-description">
                  Coordinate with the finder or office to pick up your item. Simple and secure!
                </p>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          TESTIMONIALS SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="testimonials-section">
        <Container>
          <motion.div
            className="testimonials-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
          >
            <h2>Success Stories</h2>
            <div className="divider-lac" />
            <p className="text-lead" style={{ maxWidth: '600px', margin: '0 auto' }}>
              See what students and staff have to say about Lost At Creekside.
            </p>
          </motion.div>

          <motion.div
            className="testimonials-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            {[
              {
                name: "Sergio Perez",
                role: "Administrator",
                quote: "This has helped plenty of students find their lost items! The system is intuitive and saves us so much time.",
                img: "../images/perezbla.jpg",
              },
              {
                name: "Colten Herta",
                role: "Student",
                quote: "Without this I would have never found my lost backpack! Posted it and got a match within a day.",
                img: "../images/coltenbla.jpg",
              },
              {
                name: "Oliver Neiman",
                role: "Student",
                quote: "This saved me from losing my laptop forever! Someone found it and I got notified immediately.",
                img: "../images/oliverbla.jpg",
              },
            ].map((story, index) => (
              <motion.div
                key={index}
                className="testimonial-card"
                variants={fadeInUp}
              >
                <p className="testimonial-content">"{story.quote}"</p>
                <div className="testimonial-author">
                  <img
                    src={story.img}
                    alt={story.name}
                    className="testimonial-avatar"
                  />
                  <div className="testimonial-info">
                    <h5 className="testimonial-name">{story.name}</h5>
                    <p className="testimonial-role">{story.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          IMPACT SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="impact-section">
        <div className="impact-pattern" />
        <Container>
          <div className="impact-content">
            <motion.div
              className="impact-header"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
            >
              <h2>Our Impact</h2>
              <p>Making a difference at Creekside, one item at a time.</p>
            </motion.div>

            <motion.div
              className="impact-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={staggerContainer}
            >
              <motion.div className="impact-stat" variants={fadeInUp}>
                <div className="impact-stat-icon">
                  <HiOutlineBadgeCheck size={28} />
                </div>
                <div className="impact-stat-value">500+</div>
                <div className="impact-stat-label">Items Recovered</div>
              </motion.div>

              <motion.div className="impact-stat" variants={fadeInUp}>
                <div className="impact-stat-icon">
                  <HiOutlineClipboardList size={28} />
                </div>
                <div className="impact-stat-value">1000+</div>
                <div className="impact-stat-label">Reports Submitted</div>
              </motion.div>

              <motion.div className="impact-stat" variants={fadeInUp}>
                <div className="impact-stat-icon">
                  <MdAccountCircle size={28} />
                </div>
                <div className="impact-stat-value">670+</div>
                <div className="impact-stat-label">Registered Users</div>
              </motion.div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          CTA SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="cta-section">
        <Container>
          <motion.div
            className="cta-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
          >
            <div className="cta-content">
              <h2 className="cta-title">Ready to Find What You Lost?</h2>
              <p className="cta-description">
                Join hundreds of Creekside students already using our platform.
                Sign up today and never lose track of your belongings again.
              </p>
              <div className="cta-buttons">
                <button
                  className="btn-lac btn-lac-primary btn-lac-lg"
                  onClick={() => navigate("/sign-up")}
                >
                  Create Free Account
                  <FaArrowRight />
                </button>
                <button
                  className="btn-lac btn-lac-outline btn-lac-lg"
                  onClick={() => navigate("/help")}
                >
                  Learn More
                </button>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </div>
  );
};

export default Home;
