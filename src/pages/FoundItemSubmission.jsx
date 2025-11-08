import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Button, Modal, Form, Container, Row, Col } from "react-bootstrap";
import { itemSubmission } from "../utils/itemSubmission.js";
import { colors, types, locations } from "../utils/filters.js";

function FoundItemSubmission() {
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
      setModalMessage("Please Fill In All Required Fields.");
      setShowModal(true);
      return;
    }

    const result = await itemSubmission(
      "found",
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
        <h2 className="mb-4 text-center">Report a Found Item</h2>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="itemName">
                <Form.Label>
                  Item Name <span style={{ color: "red" }}>*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  maxLength={50}
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  placeholder="Enter Item Name"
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
                  {types.map((types) => (
                    <option key={types} value={types}>
                      {types}
                    </option>
                  ))}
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
              maxLength={500}
              rows={3}
              value={itemDescription}
              onChange={(e) => setItemDescription(e.target.value)}
              placeholder="Describe The Item In Detail"
              required
            />
          </Form.Group>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="itemLocation">
                <Form.Label>
                  Location Found <span style={{ color: "red" }}>*</span>
                </Form.Label>
                <Form.Select
                  value={itemLocation}
                  onChange={(e) => setItemLocation(e.target.value)}
                  required
                >
                  {locations.map((locations) => (
                    <option key={locations} value={locations}>
                      {locations}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="itemDate">
                <Form.Label>
                  Date Found <span style={{ color: "red" }}>*</span>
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
                  Time Found (Approximate){" "}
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
                  Primay Colors <span style={{ color: "red" }}>*</span>
                </Form.Label>
                <Form.Select
                  value={itemColor}
                  onChange={(e) => setItemColor(e.target.value)}
                  required
                >
                  {colors.map((colors) => (
                    <option key={colors} value={colors}>
                      {colors}
                    </option>
                  ))}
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
                  placeholder="Item Brand"
                  maxLength={50}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="itemImage">
                <Form.Label>
                  Item Image  <span style={{ color: "blue" }}>*</span>
                </Form.Label>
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
              placeholder="Any Additional Information"
              maxLength={500}
            />
          </Form.Group>

          <div className="d-flex justify-content-center">
            <Button variant="primary" type="submit" className="px-5">
              Submit Found Item
            </Button>
          </div>
          <br></br>
          <div className="text-muted d-flex justify-content-center ">
            Note: The Item Must Be First Be Approved By An Admin Before It Is
            Published And Can Be Searched For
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

export default FoundItemSubmission;
