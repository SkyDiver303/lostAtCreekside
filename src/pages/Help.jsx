import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";

function Help() {
  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mt-3" id="info">
          <h1 style={{ textAlign: "center" }}>Welcome To Lost At Creekside</h1>
          <br></br>
          <h2 style={{ textAlign: "center" }}>Website Information</h2>
          <div className="card mb-4">
            <div className="card-body">
              <h3>What Is This Website?</h3>
              <p>
                This website is designed to help Creekside High School students
                find their lost items or report found items. Users can create an
                account, report lost or found items, and search through the
                databasae to find items that other people lost or found.
              </p>
              <h3>To Report A Lost Item</h3>
              <p>
                To report a lost item, first create an account and sign in.
                Then, navigate to the "Report Lost Item" page. Fill in the
                required information about the lost item, including a
                description, date, and location where it was lost. Once
                submitted, the item will need to be approved by the admin. After
                so it will be added to the database for others to see.
              </p>
              <h3>To Report A Found Item</h3>
              <p>
                To report a found item, first create an account and sign in.
                Then, navigate to the "Report Found Item" page. Fill in the
                required information about the found item, including a
                description, date, and location where it was found. Once
                submitted, the item will need to be approved by the admin. After
                so it will be added to the database for others to see.
              </p>
              <h3>What Do Admins Do?</h3>
              <p>
                Admins are responsible for managing the website and ensuring
                that all reported items are legitimate. They review reported
                lost and found items and approve or reject them based on the
                provided information. Admins also have the ability to remove
                items from the database if necessary.
              </p>
            </div>
          </div>

          <h2 style={{ textAlign: "center" }}>Common Questions</h2>
          <div className="card mb-4">
            <div className="card-body">
              <h3>Frequently Asked Questions:</h3>

              <div class="accordion accordion-flush" id="accordionFlushExample">
                <div class="accordion-item">
                  <h2 class="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseOne"
                      aria-expanded="false"
                      aria-controls="flush-collapseOne"
                      style={{ fontWeight: "bold" }}
                    >
                      How do I create an account?
                    </button>
                  </h2>
                  <div
                    id="flush-collapseOne"
                    className="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div class="accordion-body">
                      To create an account, click on the "Sign Up" button
                      located at the top right corner of the navbar. Fill in the
                      required information, including your name, email address,
                      and a secure password. Once you have completed the form,
                      click on the "Create Account" button to register.
                    </div>
                  </div>
                </div>
                <div class="accordion-item">
                  <h2 class="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseTwo"
                      aria-expanded="false"
                      aria-controls="flush-collapseTwo"
                      style={{ fontWeight: "bold" }}
                    >
                      How will I know if my lost item is found?
                    </button>
                  </h2>
                  <div
                    id="flush-collapseTwo"
                    className="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div class="accordion-body">
                      When you report a lost item you will be notified via
                      either the notification or email when someone messages you
                      about an item that matches up with your lost item. In
                      addition you can look through the found items list to see
                      if any of the items matches your item. Furthermore we have
                      systems in place where we can match lost and found items
                      and you will be notified if we found a possible item.
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseThree"
                      aria-expanded="false"
                      aria-controls="flush-collapseThree"
                      style={{ fontWeight: "bold" }}
                    >
                      How do I contact someone who found my item?
                    </button>
                  </h2>
                  <div
                    id="flush-collapseThree"
                    className="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div className="accordion-body">
                      To contact someone go to the database, find an item and
                      click on it to view the details. You will find a "Contact"
                      button that allows you to send a message to the person
                      either through the website or via email.
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseFour"
                      aria-expanded="false"
                      aria-controls="flush-collapseFour"
                      style={{ fontWeight: "bold" }}
                    >
                      How do I know if my item has been approved by an admin?
                    </button>
                  </h2>
                  <div
                    id="flush-collapseFour"
                    className="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div className="accordion-body">
                      Once you submit a lost or found item, it will be reviewed
                      by an admin. You will receive a notification once your
                      item has been approved and is now visible in the database
                      for others to see.
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseFive"
                      aria-expanded="false"
                      aria-controls="flush-collapseFive"
                      style={{ fontWeight: "bold" }}
                    >
                      Why should I use this website?
                    </button>
                  </h2>
                  <div
                    id="flush-collapseFive"
                    className="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div className="accordion-body">
                      This website provides a centralized platform for Creekside
                      High School students to report and find lost items. By
                      using this website, you increase the chances of recovering
                      your lost belongings and help others do the same. The
                      website is user-friendly, secure, and specifically
                      tailored to the needs of the Creekside High School
                      community.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div class="container mt-3">
              <h2 style={{ textAlign: "center" }}>Judge Info</h2>

              <div class="card mb-4">
                <div class="card-body">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-2xl font-semibold text-gray-700 mb-4">
                      Project Overview
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Lost At Creekside is a web-based application that enables
                      students at Creekside High School to report and find lost
                      and found items. Users can create accounts, report their
                      lost or found items, and then instantly search the found
                      item database. Submissions are reviewed and moderated by
                      administrators for listing integrity. It has dynamic,
                      user-friendly platform designed to streamline the lost and
                      found process within the school community.
                    </p>
                    <p className="text-gray-600 mb-4">
                      Accessible on any device—computers, laptops, smartphones,
                      tablets, and more—it empowers students to efficiently
                      manage lost and found items from anywhere at any time.
                      Students can easily report lost or found items, search the
                      database, and contact others regarding their belongings
                      with an intuitive responsive interface.
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 mb-6">
                    <h3 className="text-2xl font-semibold text-gray-700 mb-4">
                      Administrator Information
                    </h3>
                    <div>
                      The Admin portal allows authorized administrators to
                      review and approve all items.
                    </div>
                    <div>The Admin login details are as follows:</div>

                    <ul className="list-disc list-inside text-gray-600 mb-4">
                      <li>
                        Email:{" "}
                        <code className="bg-gray-200 px-1 rounded">
                          admin@gmail.com
                        </code>
                      </li>
                      <li>
                        Password:{" "}
                        <code className="bg-gray-200 px-1 rounded">
                          admin12345
                        </code>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3>My Website Coding and Development Code </h3>
                    <div>
                      Access The Complete Source Code And Project File:{" "}
                      <a href="https://drive.google.com/drive/folders/19kqiKh1UxcPuuNOmMjKMrdwsnwwcsD-E?dmr=1&ec=wgc-drive-globalnav-goto">
                        View Source Code
                      </a>
                    </div>
                    <br></br>
                  </div>
                  <div>
                    <h3>Learn More About My Website:</h3>
                    <p>
                      Information relating to how my website works, how to
                      navigate it, its impacts, questions and citations
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          <h2 style={{ textAlign: "center" }}>Website Citations</h2>
          <div className="card mb-4">
            <div className="card-body">
              <p>The libraries I have used to make my website possible.</p>
              <h3>Citations:</h3>
              <ul>
                <li>
                  <a href="https://firebase.google.com/">Firebase</a>: Provided
                  the backend and database hosting for the website.
                </li>
                <li>
                  <a href="https://motion.dev/">Framer Motion</a>: Provided
                  smooth animations throughout my website, adding improvements
                  to the user experience.
                </li>
                <li>
                  <a href="https://react.dev/">React</a>: Provides the frontend
                  of my website, making the website more interactive and better
                  usability.
                </li>
                <li>
                  <a href="https://getbootstrap.com/">Bootstrap</a>: Provides
                  responsive designs and reactive websites.
                </li>
                <li>
                  <a href="https://react-icons.github.io/react-icons/">
                    React Icons
                  </a>
                  : Provides incons in my website to enhance visual appeal.
                </li>
                <li>
                  <a href="https://vite.dev/">Vite</a>: Provides optimization of
                  websites and improved performance of the frontend.
                </li>
              </ul>
              <div>
                Developed By Brandon M, Nathan T, Zichen X from Creekside
                Highschool for the 2025-26 "Website Coding &amp; Development"{" "}
                <a href="https://connect.fbla.org/headquarters/files/High%20School%20Competitive%20Events%20Resources/Individual%20Guidelines/Presentation%20Events/Website-Coding-and-Development.pdf">
                  FBLA project.
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </>
  );
  
}

export default Help;
