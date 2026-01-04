// Notification.js
import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { ListGroup, Badge, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  getNotifications,
  deleteNotification,
  allRead,
} from "../utils/notification";
import { FaBell } from "react-icons/fa";
import { auth } from "../firebase.js";

const timeAgo = (timeStamp) => {
  if (!timeStamp) return "";
  const date = new Date(timeStamp); // Parse ISO string directly
  const seconds = Math.floor((new Date() - date) / 1000);
  let interval = Math.floor(seconds / 31536000);
  if (interval > 1) return `${interval} years ago`;
  interval = Math.floor(seconds / 2592000);
  if (interval > 1) return `${interval} months ago`;
  interval = Math.floor(seconds / 86400);
  if (interval > 1) return `${interval} days ago`;
  if (interval === 1) return "1 day ago";
  interval = Math.floor(seconds / 3600);
  if (interval > 1) return `${interval} hours ago`;
  if (interval === 1) return "1 hour ago";
  interval = Math.floor(seconds / 60);
  if (interval > 1) return `${interval} minutes ago`;
  return "Just now";
};

function Notification() {
  const currentUserId = auth.currentUser.uid;
  const [notifications, setNotifications] = useState([]);
  const amount = notifications.filter((n) => !n.read).length;
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = getNotifications(currentUserId, setNotifications);
    return () => unsubscribe();
  }, [currentUserId]);

  const handleDelete = (notifId) => {
    deleteNotification(notifId);
  };
  const handleItemClick = (itemId) => {
    navigate(`/item/${itemId}`);
  };

  allRead(currentUserId); //makes all the message readStatus === true
  return (
    <div className="container mt-5  min-vh-100"> 
      <h1>
        Notifications <Badge bg="danger">{amount}</Badge>
      </h1>
      <br/>
      <ListGroup>
        {notifications.map((notif, index) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <ListGroup.Item
              className={`d-flex justify-content-between align-items-center ${
                !notif.read ? "font-weight-bold" : ""
              }`}
            >
              <div className="d-flex align-items-center">
                <FaBell className="me-3" style={{ fontSize: "1.5rem" }} />
                <div>
                  {notif.messageType === "userMessage" ? (
                    <>
                      <strong>Notification</strong>
                      <small className="text-muted ms-2">
                        {timeAgo(notif.timeStamp)}
                      </small>
                      <p className="mb-0">Message: {notif.message}</p>
                      <p className="mb-0">
                        Item:{" "}
                        <span
                          role="button"
                          className="text-primary"
                          style={{ cursor: "pointer" }}
                          onClick={() => handleItemClick(notif.itemId)}
                        >
                          Item Link
                        </span>
                      </p>
                      <p className="mb-0">
                        Writer Email:{" "}
                        <a href={`mailto:${notif.writerEmail}`}>
                          {notif.writerEmail}
                        </a>
                      </p>
                    </>
                  ) : notif.messageType === "submissionMade" ? (
                    <>
                      <strong>Notification</strong>
                      <small className="text-muted ms-2">
                        {timeAgo(notif.timeStamp)}
                      </small>
                      <p className="mb-0">
                        Message: Your item, {notif.itemName} Has Been Sent And
                        Waiting For Admin Approval.
                      </p>
                      <p className="mb-0">
                        Item:{" "}
                        <span
                          role="button"
                          className="text-primary"
                          style={{ cursor: "pointer" }}
                          onClick={() => handleItemClick(notif.itemId)}
                        >
                          Item Link
                        </span>
                      </p>
                    </>
                  ) : notif.messageType === "statusMade" ? (
                    <>
                      <strong>Notification</strong>
                      <small className="text-muted ms-2">
                        {timeAgo(notif.timeStamp)}
                      </small>
                      <p className="mb-0">
                        Message: Your item, {notif.itemName} Had Been{" "}
                        {notif.newStatus} By The Admin
                      </p>
                      <p className="mb-0">
                        Item:{" "}
                        <span
                          role="button"
                          className="text-primary"
                          style={{ cursor: "pointer" }}
                          onClick={() => handleItemClick(notif.itemId)}
                        >
                          Item Link
                        </span>
                      </p>
                    </>
                  ) : notif.messageType === "messageReceipt" ? (
                    <>
                      <strong>Notification</strong>{" "}
                      <small className="text-muted ms-2">
                        {timeAgo(notif.timeStamp)}
                      </small>
                      <p className="mb-0">
                        Your Message To Item, {notif.itemName} Has Been Made
                      </p>
                      <p className="mb-0">
                        The Message You Have Sent: {notif.message}
                      </p>
                      <p className="mb-0">
                        Item:{" "}
                        <span
                          role="button"
                          className="text-primary"
                          style={{ cursor: "pointer" }}
                          onClick={() => handleItemClick(notif.itemId)}
                        >
                          Item Link
                        </span>
                      </p>
                    </>
                  ) : notif.messageType === "itemStatus" ? (
                    <>
                    <strong>Notification</strong>{" "}
                      <small className="text-muted ms-2">
                        {timeAgo(notif.timeStamp)}
                      </small>
                      <p className="mb-0">
                        Your Message To Item, {notif.itemName} Status Has Been Changed To {notif.newItemStatus}
                      </p>
                      <p className="mb-0">
                        Item:{" "}
                        <span
                          role="button"
                          className="text-primary"
                          style={{ cursor: "pointer" }}
                          onClick={() => handleItemClick(notif.itemId)}
                        >
                          Item Link
                        </span>
                      </p>
                    </>
                  ): notif.messageType === "matchMade" ? (
                    <>
                      <strong>Notification</strong> <p>Match Made in heaven</p>
                    </>
                  ) : null}
                </div>
              </div>
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(notif.id)}
              >
                Delete
              </Button>
            </ListGroup.Item>
          </motion.div>
        ))}
      </ListGroup>
      {notifications.length === 0 && <p>No Notifications Yet.</p>}
      <br />
      <br />
      <br />
      <br />
    </div>
  );
}

export default Notification;
