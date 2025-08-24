import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Button, Modal, Form, Container, Row, Col } from "react-bootstrap";
import { lostItemSubmission } from "../utils/lostItemSubmission.js";

function LostItemSubmission() {
  const [itemName, setItemName] = useState("");
  const [itemDescription, setItemDescription] = useState("");
  const [itemType, setItemType] = useState("");
  const [itemLocation, setItemLocation] = useState("");
  const [itemDate, setItemDate] = useState("");
  const [itemImage, setItemImage] = useState(null);
  const [itemColor, setItemColor] = useState("");
  const [itemBrand, setItemBrand] = useState("");
  const [itemTime, setItemTime] = useState("");
  const [additionalDetails, setAdditionalDetails] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !itemName ||
      !itemDescription ||
      !itemType ||
      !itemLocation ||
      !itemDate ||
      !itemColor ||
      !itemTime
    ) {
      setModalMessage("Please fill in all required fields.");
      setShowModal(true);
      console.log(
        itemName,
        itemDescription,
        itemType,
        itemLocation,
        itemDate,
        itemImage,
        itemColor,
        itemBrand,
        itemTime,
        additionalDetails
      );
      return;
    }

    const result = await lostItemSubmission(
      itemName,
      itemDescription,
      itemType,
      itemLocation,
      itemDate,
      itemImage,
      itemColor,
      itemBrand,
      itemTime,
      additionalDetails
    );
    setModalMessage(result.message);
    setShowModal(true);

    if (result.success) {
      setItemName("");
      setItemDescription("");
      setItemType("");
      setItemLocation("");
      setItemDate("");
      setItemImage(null);
      setItemColor("");
      setItemBrand("");
      setItemTime("");
      setAdditionalDetails("");
      setTimeout(() => {
        navigate("/account");
      }, 1500);
    }
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      // Define allowed file types
      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/jpg",
      ];

      // Define maximum file size (e.g., 5MB)
      const maxSizeInMB = 5;
      const maxSizeInBytes = maxSizeInMB * 1024 * 1024;

      // Check file type
      if (!allowedTypes.includes(file.type)) {
        alert("Only JPEG, PNG, WEBP and JPG files are allowed!");
        return;
      }

      // Check file size
      if (file.size > maxSizeInBytes) {
        alert(`File size exceeds ${maxSizeInMB}MB limit!`);
        return;
      }
      setItemImage(file);
    }
  };

  const handleCloseModal = () => setShowModal(false);

  // Animation variants
  const formVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <Container className="my-5">
      <motion.div variants={formVariants} initial="hidden" animate="visible">
        <h2 className="mb-4 text-center">Report a Lost Item</h2>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="itemName">
                <Form.Label>
                  Item Name <span style={{ color: "red" }}>*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  placeholder="Enter item name"
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="itemType">
                <Form.Label>
                  Item Type <span style={{ color: "red" }}>*</span>
                </Form.Label>
                <Form.Select
                  value={itemType}
                  onChange={(e) => setItemType(e.target.value)}
                  required
                >
                  <option value="">Select item type</option>
                  <option value="electronics">Electronics</option>
                  <option value="clothing">Clothing</option>
                  <option value="accessories">Accessories</option>
                  <option value="documents">Documents</option>
                  <option value="other">Other</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3" controlId="itemDescription">
            <Form.Label>
              Description <span style={{ color: "red" }}>*</span>
            </Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={itemDescription}
              onChange={(e) => setItemDescription(e.target.value)}
              placeholder="Describe the item in detail"
              required
            />
          </Form.Group>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="itemLocation">
                <Form.Label>
                  Location Lost <span style={{ color: "red" }}>*</span>
                </Form.Label>
                <Form.Select
                  value={itemLocation}
                  onChange={(e) => setItemLocation(e.target.value)}
                  required
                >
                  <option value="">Select item type</option>
                  <option value="outside">outside</option>
                  <option value="inside">inside</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="itemDate">
                <Form.Label>
                  Date Lost <span style={{ color: "red" }}>*</span>
                </Form.Label>
                <Form.Control
                  type="date"
                  value={itemDate}
                  onChange={(e) => setItemDate(e.target.value)}
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="itemTime">
                <Form.Label>
                  Time Lost (Approximate)
                  <span style={{ color: "red" }}>*</span>
                </Form.Label>
                <Form.Control
                  type="time"
                  value={itemTime}
                  onChange={(e) => setItemTime(e.target.value)}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="itemColor">
                <Form.Label>
                  Color<span style={{ color: "red" }}>*</span>
                </Form.Label>
                <Form.Select
                  value={itemColor}
                  onChange={(e) => setItemColor(e.target.value)}
                  required
                >
                  <option value="">Select item type</option>
                  <option value="blue">Blue</option>
                  <option value="red">Red</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="itemBrand">
                <Form.Label>Brand</Form.Label>
                <Form.Control
                  type="text"
                  value={itemBrand}
                  onChange={(e) => setItemBrand(e.target.value)}
                  placeholder="Item brand"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="itemImage">
                <Form.Label>Item Image</Form.Label>
                <Form.Control
                  type="file"
                  accept="image/jpeg,image/png,image/webp,item/jpg"
                  onChange={handleImageChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3" controlId="additionalDetails">
            <Form.Label>Additional Details</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={additionalDetails}
              onChange={(e) => setAdditionalDetails(e.target.value)}
              placeholder="Any additional information"
            />
          </Form.Group>

          <div className="d-flex justify-content-center">
            <Button variant="primary" type="submit" className="px-5">
              Submit Lost Item
            </Button>
          </div>
        </Form>
      </motion.div>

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
    </Container>
  );
}

export default LostItemSubmission;
