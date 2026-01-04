import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaEnvelope, FaCode,} from "react-icons/fa";
import { HiOutlineDatabase, HiOutlineClipboardList, HiOutlineQuestionMarkCircle, HiOutlineUser, HiOutlineBell, HiOutlineAcademicCap } from "react-icons/hi";

function Footnote() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { title: "Database", link: "/database", icon: HiOutlineDatabase },
    { title: "Report Lost Item", link: "/lost-item-submission", icon: HiOutlineClipboardList },
    { title: "Report Found Item", link: "/found-item-submission", icon: HiOutlineClipboardList },
    { title: "Your Items", link: "/account", icon: HiOutlineUser },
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
        background: '#212529',
        color: 'var(--color-white)',
        paddingTop: 'var(--space-16)',
        paddingBottom: 'var(--space-8)',
        marginTop: 'auto',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
     
     
      <Container style={{ position: 'relative', zIndex: 2 }}>
        {/* Main Footer Content */}
        <Row className="gy-5 mb-5">
          {/* Brand Column */}
          <Col lg={4} md={6}>
            <div className="d-flex align-items-center mb-4">
              <Link to="/" style={{ textDecoration: 'none' }}>
                <img
                  src="../images/lostlogo.png"
                  alt="Lost At Creekside Logo"
                  style={{ height: '75px' }}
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
                lineHeight: 1.8,
                maxWidth: '320px',
                marginBottom: 'var(--space-5)'
              }}
            >
              The official lost and found platform for Creekside High School.
              Helping students reconnect with their belongings since 2024.
            </p>

            {/* School Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                background: 'linear-gradient(135deg, rgba(136, 29, 5, 0.2) 0%, rgba(136, 29, 5, 0.1) 100%)',
                padding: 'var(--space-2) var(--space-4)',
                borderRadius: 'var(--radius-full)',
                border: '1px solid rgba(136, 29, 5, 0.3)',
              }}
            >
              <HiOutlineAcademicCap size={18} style={{ color: 'var(--color-primary)' }} />
              <span style={{ fontSize: 'var(--text-sm)', color: 'rgba(255, 255, 255, 0.9)' }}>
                Creekside High School
              </span>
            </div>
          </Col>

          {/* Quick Links */}
          <Col lg={4} md={6}>
            <h5
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: 'var(--text-sm)',
                color: '#ffff',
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

          {/* Contact & Credits Column */}
          <Col lg={4} md={12}>
            <h5
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: 'var(--text-sm)',
                color: '#fff',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: 'var(--space-4)'
              }}
            >
              Development Team
            </h5>

            {/* Team Card */}
            <div
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.04) 100%)',
                borderRadius: 'var(--radius-xl)',
                padding: 'var(--space-5)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                marginBottom: 'var(--space-4)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--radius-lg)',
                    background: '',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FaCode size={20} style={{ color: 'white' }} />
                </div>
                <div>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'rgba(255, 255, 255, 0.6)', marginBottom: '2px' }}>
                    Developed by
                  </p>
                  <p style={{ fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--color-white)', marginBottom: 0, fontSize: 'var(--text-base)' }}>
                    Brandon M, Nathan T, Zichen X
                  </p>
                </div>
              </div>
            </div>

            {/* Contact */}
            <a
              href="mailto:thomas.xu28@icloud.com"
              style={{
                color: 'rgba(255, 255, 255, 0.8)',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-3)',
                fontSize: 'var(--text-sm)',
                transition: 'color 0.2s',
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
          </Col>
        </Row>

        {/* Divider with Gradient */}
        <div
          style={{
            height: '1px',
            background: '#6b7280',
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
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: 'var(--space-4)',
                flexWrap: 'wrap',
              }}
            >
              <span
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  padding: '2px 10px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: 'var(--text-xs)',
                  color: 'rgba(255, 255, 255, 0.6)',
                }}
              >
                v2.0.0
              </span>
            </div>
          </Col>
        </Row>
      </Container>
    </motion.footer>
  );
}

export default Footnote;
