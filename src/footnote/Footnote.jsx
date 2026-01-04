import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaEnvelope, FaGithub, FaHeart } from "react-icons/fa";
import { HiOutlineDatabase, HiOutlineClipboardList, HiOutlineQuestionMarkCircle, HiOutlineUser, HiOutlineBell } from "react-icons/hi";

function Footnote() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { title: "Database", link: "/database", icon: HiOutlineDatabase },
    { title: "Report Lost Item", link: "/lost-item-submission", icon: HiOutlineClipboardList },
    { title: "Report Found Item", link: "/found-item-submission", icon: HiOutlineClipboardList },
    { title: "Your Items", link: "/users-items", icon: HiOutlineUser },
    { title: "Notifications", link: "/notification", icon: HiOutlineBell },
    { title: "Help", link: "/help", icon: HiOutlineQuestionMarkCircle },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="footer-lac"
      style={{
        background: 'linear-gradient(135deg, var(--color-gray-900) 0%, #0f1a2b 100%)',
        color: 'var(--color-white)',
        paddingTop: 'var(--space-12)',
        paddingBottom: 'var(--space-8)',
        marginTop: 'auto',
      }}
    >
      <Container>
        {/* Main Footer Content */}
        <Row className="gy-5 mb-5">
          {/* Brand Column */}
          <Col lg={4} md={6}>
            <div className="d-flex align-items-center mb-4">
              <Link to="/" style={{ textDecoration: 'none' }}>
                <img
                  src="../images/lostlogo.png"
                  alt="Lost At Creekside Logo"
                  style={{ height: '50px' }}
                />
              </Link>
              <h4
                className="mb-0 ms-3"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  color: 'var(--color-white)',
                  fontSize: 'var(--text-lg)'
                }}
              >
                Lost At Creekside
              </h4>
            </div>
            <p
              style={{
                color: 'rgba(255, 255, 255, 0.7)',
                lineHeight: 1.7,
                maxWidth: '300px'
              }}
            >
              The official lost and found platform for Creekside High School.
              Helping students reconnect with their belongings since 2024.
            </p>
          </Col>

          {/* Quick Links */}
          <Col lg={4} md={6}>
            <h5
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: 'var(--text-sm)',
                color: 'var(--color-accent)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: 'var(--space-4)'
              }}
            >
              Quick Links
            </h5>
            <Row>
              <Col xs={6}>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {footerLinks.slice(0, 3).map((item, index) => (
                    <li key={index} style={{ marginBottom: 'var(--space-3)' }}>
                      <Link
                        to={item.link}
                        style={{
                          color: 'rgba(255, 255, 255, 0.8)',
                          textDecoration: 'none',
                          fontSize: 'var(--text-sm)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 'var(--space-2)',
                          transition: 'color 0.2s'
                        }}
                        onMouseOver={(e) => e.target.style.color = 'var(--color-accent)'}
                        onMouseOut={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.8)'}
                      >
                        <item.icon size={16} />
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Col>
              <Col xs={6}>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {footerLinks.slice(3).map((item, index) => (
                    <li key={index} style={{ marginBottom: 'var(--space-3)' }}>
                      <Link
                        to={item.link}
                        style={{
                          color: 'rgba(255, 255, 255, 0.8)',
                          textDecoration: 'none',
                          fontSize: 'var(--text-sm)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 'var(--space-2)',
                          transition: 'color 0.2s'
                        }}
                        onMouseOver={(e) => e.target.style.color = 'var(--color-accent)'}
                        onMouseOut={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.8)'}
                      >
                        <item.icon size={16} />
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Col>
            </Row>
          </Col>

          {/* Contact Column */}
          <Col lg={4} md={12}>
            <h5
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: 'var(--text-sm)',
                color: 'var(--color-accent)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: 'var(--space-4)'
              }}
            >
              Get In Touch
            </h5>
            <a
              href="mailto:thomas.xu28@icloud.com"
              style={{
                color: 'rgba(255, 255, 255, 0.8)',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-3)',
                marginBottom: 'var(--space-4)',
                fontSize: 'var(--text-sm)'
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: 'var(--radius-lg)',
                  background: 'rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <FaEnvelope />
              </div>
              thomas.xu28@icloud.com
            </a>

            <div
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: 'var(--radius-lg)',
                padding: 'var(--space-4)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <p
                style={{
                  fontSize: 'var(--text-sm)',
                  color: 'rgba(255, 255, 255, 0.6)',
                  marginBottom: 'var(--space-2)'
                }}
              >
                Developed by
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 500,
                  color: 'var(--color-white)',
                  marginBottom: 0
                }}
              >
                Brandon M, Nathan T, Zichen X
              </p>
            </div>
          </Col>
        </Row>

        {/* Divider */}
        <div
          style={{
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
            marginBottom: 'var(--space-6)'
          }}
        />

        {/* Bottom Bar */}
        <Row className="align-items-center">
          <Col md={6}>
            <p
              style={{
                color: 'rgba(255, 255, 255, 0.5)',
                fontSize: 'var(--text-sm)',
                marginBottom: 0
              }}
            >
              &copy; {currentYear} Lost At Creekside. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <p
              style={{
                color: 'rgba(255, 255, 255, 0.5)',
                fontSize: 'var(--text-sm)',
                marginBottom: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: 'var(--space-2)'
              }}
            >
              Made with <FaHeart style={{ color: 'var(--color-accent)' }} /> for Creekside
              <span style={{ marginLeft: 'var(--space-3)', opacity: 0.6 }}>
                v1.2.2
              </span>
            </p>
          </Col>
        </Row>
      </Container>
    </motion.footer>
  );
}

export default Footnote;
