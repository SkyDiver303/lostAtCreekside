import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { listenToItems } from "../utils/database";

const ItemDetail = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [itemStatus, setItemStatus] = useState("");
  const [submissionStatus, setSubmissionStatus] = useState("");
  const [showMessageForm, setShowMessageForm] = useState(false);

  useEffect(() => {
    const unsubscribe = listenToItems((items) => {
      const selectedBike = items.find((b) => b.id === id);
      setItem(selectedBike);
    });
    return () => unsubscribe();
  }, [id]);

  useEffect(() => {
    if (item) {
      setItemStatus(item.itemStatus);
      setSubmissionStatus(item.submissionStatus);
    }
  }, [item]);

  if (!item) return <div className="container mt-4">Loading...</div>;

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
        <strong>Stolen:</strong> {item.itemLocation} <strong>on</strong>{" "}
        {item.itemDate} <strong>at</strong> {item.itemTime}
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
          <img
            src={item.itemImage || "../images/noItem.png"}
            alt={item.itemName}
            className="img-fluid mb-3 img-with-border"
            style={{ maxWidth: "100%", height: "auto" }}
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
                  <div className="mt-3">
                    <textarea
                      className="form-control mb-2"
                      rows="4"
                      placeholder="Type your message here..."
                    ></textarea>
                    <button className="btn btn-light w-100">
                      Send Message
                    </button>
                  </div>
                )}
                <br></br>
                <button className="btn btn-secondary btn-lg w-100">
                  Write Them An Email
                </button>
              </div>
              (this does not work yet, update soon!!!)
            </div>
          )}
        </div>
      </div>

      <div className="row text-muted mt-4">
        <div className="col-md-6">
          <p>
            <strong>Item Type:</strong> {item.itemType}
          </p>
          <p>
            <strong>Item Color:</strong> {item.itemColor}
          </p>
          <p>
            <strong>Item Brand:</strong> {item.itemBrand || "Unknown"}
          </p>
        </div>
        <div className="col-md-6">
          <p>
            <strong>Location Lost:</strong> {item.itemLocation}
          </p>
          <p>
            <strong>Date Lost:</strong> {item.itemDate}
          </p>
          <p>
            <strong>Time Lost (Approximate):</strong> {item.itemTime}
          </p>
        </div>
      </div>

      <div className="text-muted mt-4">
        <p>
          <strong>Description:</strong> {item.itemDescription}
        </p>
        <p>
          <strong>Additional Details:</strong> {item.itemDetails || "None"}
        </p>
      </div>

      <button
        className="btn btn-primary mt-3"
        onClick={() => window.history.back()}
      >
        Back to List
      </button>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
    </div>
  );
};

export default ItemDetail;
