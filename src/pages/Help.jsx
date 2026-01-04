import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";
import {
  FaQuestionCircle,
  FaTools,
  FaCode,
  FaUsers,
  FaBullhorn,
  FaCheckCircle,
} from "react-icons/fa";

function Help() {
  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="py-5 bg-light"
      >
        <div className="container">
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold" style={{ color: "#0f59a3" }}>
              {" "}
              Lost At Creekside{" "}
            </h1>
            <p className="lead text-muted mt-3">
              A dedicated platform for Creekside High School students to report
              lost items, claim found items, and reunite belongings quickly.
            </p>
          </div>

          {/* Website Information Section */}
          <section className="mb-5">
            <h2 className="text-center mb-4 " style={{ color: "#0f59a3" }}>
              How It Works
            </h2>
            <div className="row g-4">
              <div className="col-md-6">
                <div className="card h-100 shadow-sm border-0">
                  <div className="card-body">
                    <h4 className="card-title text-success">
                      Report a Lost Item
                    </h4>
                    <ol className="list-group list-group-numbered">
                      <li>Create an account and sign in.</li>
                      <li>Go to “Report Lost Item” in the navigation menu.</li>
                      <li>
                        Provide a detailed description, date lost, location, and
                        optional photo.
                      </li>
                      <li>Submit your report will be reviewed by an admin.</li>
                      <li>
                        Once approved, it appears in the public Lost Items
                        database.
                      </li>
                    </ol>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card h-100 shadow-sm border-0">
                  <div className="card-body">
                    <h4 className="card-title text-info">
                      Report a Found Item
                    </h4>
                    <ol className="list-group list-group-numbered">
                      <li>Create an account and sign in.</li>
                      <li>Go to “Report Found Item” in the navigation menu.</li>
                      <li>
                        Provide a detailed description, date found, location,
                        and optional photo.
                      </li>
                      <li>Submit your report will be reviewed by an admin.</li>
                      <li>
                        Once approved, it appears in the public Found Items
                        database.
                      </li>
                    </ol>
                  </div>
                </div>
              </div>

              <div className="col-12">
                <div className="card shadow-sm border-0">
                  <div className="card-body">
                    <h4 className="card-title text-warning">
                      What Do Admins Do?
                    </h4>
                    <p>
                      Administrators ensure the integrity of all listings. They
                      review every submitted lost or found item, approve
                      legitimate reports, and reject inappropriate ones. Admins
                      can also remove outdated or resolved items from the
                      database.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-5">
            <h2 className="text-center mb-4" style={{ color: "#0f59a3" }}>
              Frequently Asked Questions
            </h2>
            <div className="accordion shadow-sm" id="faqAccordion">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button fw-bold"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#faq1"
                  >
                    How do I create an account?
                  </button>
                </h2>
                <div
                  id="faq1"
                  className="accordion-collapse collapse show"
                  data-bs-parent="#faqAccordion"
                >
                  <div className="accordion-body">
                    Click the “Sign Up” button in the top-right corner of the
                    navigation bar. Fill in your name, school email address, and
                    a secure password, then click “Create Account”.
                  </div>
                </div>
              </div>

              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed fw-bold"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#faq2"
                  >
                    How will I know if my lost item has been found?
                  </button>
                </h2>
                <div
                  id="faq2"
                  className="accordion-collapse collapse"
                  data-bs-parent="#faqAccordion"
                >
                  <div className="accordion-body">
                    <ul>
                      <li>
                        You'll receive a notification and/or email when someone
                        messages you about a matching found item.
                      </li>
                      <li>
                        You can manually browse the Found Items list at any
                        time.
                      </li>
                      <li>
                        Our system automatically suggests possible matches and
                        notifies you if a strong match is detected.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed fw-bold"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#faq3"
                  >
                    How do I contact the person who found my item?
                  </button>
                </h2>
                <div
                  id="faq3"
                  className="accordion-collapse collapse"
                  data-bs-parent="#faqAccordion"
                >
                  <div className="accordion-body">
                    Browse the database, click on an item that matches yours,
                    and use the “Contact” button on the item detail page. This
                    sends a message through the website or directly via email.
                  </div>
                </div>
              </div>

              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed fw-bold"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#faq4"
                  >
                    How do I know if my submitted item has been approved?
                  </button>
                </h2>
                <div
                  id="faq4"
                  className="accordion-collapse collapse"
                  data-bs-parent="#faqAccordion"
                >
                  <div className="accordion-body">
                    You will receive a notification (and email) once an admin
                    reviews and approves your submission. Approved items will
                    then be visible in the public database.
                  </div>
                </div>
              </div>

              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed fw-bold"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#faq5"
                  >
                    Why should I use Lost At Creekside?
                  </button>
                </h2>
                <div
                  id="faq5"
                  className="accordion-collapse collapse"
                  data-bs-parent="#faqAccordion"
                >
                  <div className="accordion-body">
                    This platform is built specifically for Creekside High
                    School students. It's secure, easy to use, fully responsive
                    on any device, and centralizes all lost & found
                    activity—greatly increasing the chance of recovering your
                    belongings while helping others do the same.
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Judge/Competition Info Section */}
          <section className="mb-5">
            <h2 className="text-center mb-4 " style={{ color: "#0f59a3" }}>
              Project & Judging Information
            </h2>
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h4 className=" mb-3" style={{ color: "#0f59a3" }}>
                  Project Overview
                </h4>
                <p>
                  Lost At Creekside is a full-stack web application that allows
                  Creekside High School students to report lost items, submit
                  found items, search the database, and contact each other
                  securely. All submissions are moderated by administrators to
                  maintain quality and legitimacy.
                </p>
                <p>
                  The site is fully responsive and works on desktops, laptops,
                  tablets, and smartphones, making it accessible anytime,
                  anywhere.
                </p>

                <h4 className=" mt-4 mb-3" style={{ color: "#0f59a3" }}>
                  Administrator Access (for judging)
                </h4>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item">
                    <strong>Email:</strong>{" "}
                    <code className="bg-light px-2 rounded">
                      admin@gmail.com
                    </code>
                  </li>
                  <li className="list-group-item">
                    <strong>Password:</strong>{" "}
                    <code className="bg-light px-2 rounded">admin12345</code>
                  </li>
                </ul>

                <h4 className=" mt-4 mb-3" style={{ color: "#0f59a3" }}>
                  Source Code
                </h4>
                <p>
                  Full source code and project files are available here:{" "}
                  <a
                    href="https://drive.google.com/drive/folders/19kqiKh1UxcPuuNOmMjKMrdwsnwwcsD-E?dmr=1&ec=wgc-drive-globalnav-goto"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on Google Drive
                  </a>
                </p>
              </div>
            </div>
          </section>

          {/* Credits & Citations */}
          <section>
            <h2 className="text-center mb-4" style={{ color: "#0f59a3" }}>
              Technologies & Credits
            </h2>
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <p>
                  This project was made possible by the following open-source
                  tools and services:
                </p>
                <div className="row">
                  <div className="col-md-6">
                    <ul className="list-unstyled">
                      <li className="mb-2">
                        <a
                          href="https://firebase.google.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Firebase
                        </a>{" "}
                        - Authentication, Firestore database, and hosting
                      </li>
                      <li className="mb-2">
                        <a
                          href="https://www.framer.com/motion/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Framer Motion
                        </a>{" "}
                        - Smooth page transitions and animations
                      </li>
                      <li className="mb-2">
                        <a
                          href="https://react.dev/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          React
                        </a>{" "}
                        - Interactive frontend framework
                      </li>
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <ul className="list-unstyled">
                      <li className="mb-2">
                        <a
                          href="https://getbootstrap.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Bootstrap 5
                        </a>{" "}
                        - Responsive design and components
                      </li>
                      <li className="mb-2">
                        {" "}
                        <a
                          href="https://react-icons.github.io/react-icons/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          React Icons
                        </a>{" "}
                        - Icon library
                      </li>
                      <li className="mb-2">
                        <a
                          href="https://vitejs.dev/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Vite
                        </a>{" "}
                        - Fast development server and build tool
                      </li>
                    </ul>
                  </div>
                </div>

                <hr className="my-4" />

                <p className="text-center">
                  <strong>
                    Developed by Brandon M, Nathan T, and Zichen X
                  </strong>
                  <br />
                  Creekside High School - FBLA Website Coding & Development
                  Competition 2025-2026
                </p>
              </div>
            </div>
          </section>
        </div>
      </motion.section>
    </>
  );
}

export default Help;
