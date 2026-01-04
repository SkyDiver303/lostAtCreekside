import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { listenToItem } from "../utils/database";
import { formatDate } from "../utils/formatDate";
import { Form, Modal, Button, Row, Col } from "react-bootstrap";
import { mail, receipt } from "../utils/message.js";
import { getUserInfo } from "../utils/userinfo.js";
import { auth } from "../firebase.js";
import { updateItemStatus } from "../utils/admin.js";

const ItemDetail = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [itemStatus, setItemStatus] = useState("");
  const [message, setMessage] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showMessageForm, setShowMessageForm] = useState(false);
  const [itemEmail, setItemEmail] = useState("");
  const currentUserId = auth.currentUser?.uid;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message) {
      setModalMessage("Please Fill In A Message");
      setShowModal(true);
      return;
    }
    const result = await mail(message, item.userId, item.id);
    receipt(message, item.userId, item.id, item.itemName);
    if (result.success) {
      setMessage("");
      setModalMessage("Message Has Been Sent");
      setShowModal(true);
      setShowMessageForm(false);
    }
  };

  // Listen to single item instead of all items
  useEffect(() => {
    setIsLoading(true);
    const unsubscribe = listenToItem(id, (itemData) => {
      setItem(itemData);
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, [id]);

  useEffect(() => {
    if (item) {
      setItemStatus(item.itemStatus);
    }
  }, [item]);

  useEffect(() => {
    if (item?.userId) {
      getUserInfo(item.userId)
        .then((data) => setItemEmail(data?.userEmail || ""))
        .catch((err) => console.error("Error getting user info:", err));
    }
  }, [item]);

  const handleCloseModal = () => setShowModal(false);

  // Loading state
  if (isLoading) {
    return (
      <div className="container mt-4 text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Loading item details...</p>
      </div>
    );
  }

  // Not found state
  if (!item) {
    return (
      <div className="container mt-4 text-center py-5">
        <h3 className="text-muted">Item not found</h3>
        <p className="text-muted">This item may have been removed or doesn't exist.</p>
        <button
          className="btn btn-primary mt-3"
          onClick={() => window.history.back()}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2>
        <strong>{item.itemName}</strong>
      </h2>
      <h4
        className={
          item.itemStatus === "recovered" ? "text-success" : "text-danger"
        }
      >
        <strong>{item.itemStatus}</strong>
      </h4>
      <h5>
        <strong>{item.itemStatus} on:</strong>{" "}
        {formatDate(`${item.itemDate} ${item.itemTime}`)}{" "}
        <strong>at the</strong> {item.itemLocation}
      </h5>
      <div>
        {item.submissionStatus === "pending" ? (
          <span className="badge bg-warning text-dark me-2">
            Pending Admin Review
          </span>
        ) : item.submissionStatus === "disapproved" ? (
          <span className="badge bg-danger me-2">Admin Disapproved</span>
        ) : null}
      </div>
      <br></br>

      <div className="row text-muted">
        <div className="col-md-8">
          {/* Full image URL for detail view */}
          <img
            src={item.itemImageUrl || "../images/noItem.png"}
            alt={item.itemName || "Item"}
            className="img-fluid mb-3 img-with-border"
            style={{ maxWidth: "100%", height: "auto" }}
            loading="lazy"
            onError={(e) => {
              e.target.src = "../images/noItem.png";
            }}
          />
        </div>
        <div className="col-md-4">
          {itemStatus !== "recovered" && (
            <div
              className="card"
              style={{
                backgroundColor: "#333",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
              }}
            >
              <div className="card-body text-center">
                {itemStatus === "lost" ? (
                  <>
                    <p>Know Something About This Item?</p>
                    <h1 className="card-title">Contact The Owner</h1>
                  </>
                ) : (
                  <>
                    <p>Did You Lose This Item?</p>
                    <h1 className="card-title">Contact The Finder</h1>
                  </>
                )}

                <button
                  className="btn btn-primary btn-lg w-100 mb-3"
                  onClick={() => setShowMessageForm((prev) => !prev)}
                >
                  {showMessageForm
                    ? "Hide Message Form"
                    : "Write Them A Message"}
                </button>
                {showMessageForm && (
                  <Form className="mt-3" onSubmit={handleSubmit}>
                    <textarea
                      className="form-control mb-2"
                      rows="4"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Type your message here..."
                    ></textarea>
                    <button className="btn btn-light w-100">
                      Send Message
                    </button>
                  </Form>
                )}
                <br></br>
                <a
                  className="btn btn-secondary btn-lg w-100"
                  href={`mailto:${itemEmail}`}
                >
                  Write Them An Email
                </a>
              </div>
            </div>
          )}
          <br></br>
          <br></br>
          {item.userId === currentUserId && (
            <div
              className="card"
              style={{
                backgroundColor: "#333",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
              }}
            >
              <div className="card-body text-center">
                <div className="m-2">Is Your Item Recovered?</div>
                <h1 className="card-title">Change Lost Item Status</h1>

                <select
                  className="form-select"
                  value={item.itemStatus || "pending"}
                  onChange={(e) =>
                    updateItemStatus(item.id, e.target.value, item.itemName)
                  }
                >
                  <option value="found">Found Items</option>
                  <option value="lost">Lost Items</option>
                  <option value="recovered">Recovered</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>

      <Row className="mt-5">
        <Col md={6}>
          <h5 className="fw-bold mb-2">Item Details:</h5>
          <ul className="list-unstyled">
            <li>
              <strong>Type:</strong> {item.itemType || "—"}
            </li>
            <li>
              <strong>Color:</strong>{" "}
              {item.itemColors?.join(", ") || "Not specified"}
            </li>
            <li>
              <strong>Brand:</strong> {item.itemBrand || "Unknown"}
            </li>
          </ul>
        </Col>
        <Col md={6}>
          <h5 className="fw-bold mb-2">Location & Time:</h5>
          <ul className="list-unstyled">
            <li>
              <strong>Location:</strong> {item.itemLocation || "—"}
            </li>
            <li>
              <strong>Date & Time Lost:</strong>{" "}
              {formatDate(`${item.itemDate} ${item.itemTime}`)}
            </li>
          </ul>
        </Col>
      </Row>

      <Row className="mt-4">
        <Col>
          <h5 className="fw-bold mb-2">Description:</h5>
          <p className="text-muted">
            {item.itemDescription || "No description provided."}
          </p>

          {item.additionalDetails && (
            <>
              <h5 className="fw-bold mt-4 mb-2">Additional Details:</h5>
              <p className="text-muted">{item.additionalDetails}</p>
            </>
          )}
        </Col>
      </Row>

      <button
        className="btn btn-primary mt-3"
        onClick={() => window.history.back()}
      >
        Back to List
      </button>
      <br />
      <br />
      <br />
      <br />
      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>Submission Status</Modal.Title>
        </Modal.Header>
        <Modal.Body>{modalMessage}</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ItemDetail;
