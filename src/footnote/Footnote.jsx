import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaEnvelope, FaGithub, FaHeart, FaReact, FaDatabase, FaCode, FaAward } from "react-icons/fa";
import { SiFirebase, SiVite, SiBootstrap } from "react-icons/si";
import { HiOutlineDatabase, HiOutlineClipboardList, HiOutlineQuestionMarkCircle, HiOutlineUser, HiOutlineBell, HiOutlineAcademicCap } from "react-icons/hi";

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

  const techStack = [
    { name: "React 19", icon: FaReact },
    { name: "Firebase", icon: SiFirebase },
    { name: "Vite", icon: SiVite },
    { name: "Bootstrap", icon: SiBootstrap },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="footer-lac"
      style={{
        background: 'linear-gradient(135deg, var(--color-gray-900) 0%, #1a1a2e 100%)',
        color: 'var(--color-white)',
        paddingTop: 'var(--space-16)',
        paddingBottom: 'var(--space-8)',
        marginTop: 'auto',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative Background Pattern */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(136, 29, 5, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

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

          {/* Contact & Credits Column */}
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
                    background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-dark) 100%)',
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

              {/* Tech Stack */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                {techStack.map((tech, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-1)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: 'var(--text-xs)',
                      color: 'rgba(255, 255, 255, 0.8)',
                    }}
                  >
                    <tech.icon size={12} />
                    {tech.name}
                  </div>
                ))}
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
            background: 'linear-gradient(90deg, transparent, rgba(136, 29, 5, 0.4), rgba(37, 99, 235, 0.4), transparent)',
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
              <p
                style={{
                  color: 'rgba(255, 255, 255, 0.5)',
                  fontSize: 'var(--text-sm)',
                  marginBottom: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-2)'
                }}
              >
                Made with <FaHeart style={{ color: '#e53e3e' }} /> for Creekside
              </p>
              <span
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  padding: '2px 10px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: 'var(--text-xs)',
                  color: 'rgba(255, 255, 255, 0.6)',
                }}
              >
                v1.2.2
              </span>
            </div>
          </Col>
        </Row>
      </Container>
    </motion.footer>
  );
}

export default Footnote;
