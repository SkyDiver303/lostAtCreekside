import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Button, Modal, Form, Container, Row, Col } from "react-bootstrap";
import { itemSubmission } from "../utils/itemSubmission.js";
import { colors, types, locations } from "../utils/filters.js";
import MultiSelectDropdown from "../utils/multiSelect";
import imageCompression from "browser-image-compression"; // new

function LostItemSubmission() {
  const [itemName, setItemName] = useState("");
  const [itemDescription, setItemDescription] = useState("");
  const [itemType, setItemType] = useState("");
  const [itemLocation, setItemLocation] = useState("");
  const [itemDate, setItemDate] = useState("");
  const [itemImage, setItemImage] = useState(null);
  const [itemColors, setItemColors] = useState([]);
  const [itemBrand, setItemBrand] = useState("");
  const [itemTime, setItemTime] = useState("");
  const [additionalDetails, setAdditionalDetails] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [isCompressing, setIsCompressing] = useState(false);

  const navigate = useNavigate();

  // Prepare options just for colors
  const colorOptions = colors.map((color) => ({
    category: "Color",
    label: color,
    value: `${color}`,
  }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !itemName ||
      !itemDescription ||
      !itemType ||
      !itemLocation ||
      !itemDate ||
      !itemTime ||
      itemColors.length === 0
    ) {
      setModalMessage(
        "Please fill in all required fields, including at least one color."
      );
      setShowModal(true);
      return;
    }

    // Extract just the color strings from prefixed values
    const plainColors = itemColors.map((val) => val.replace("color:", ""));

    const result = await itemSubmission(
      "lost",
      itemName,
      itemDescription,
      itemType,
      itemLocation,
      itemDate,
      itemImage,
      plainColors, // Send clean array: ["Red", "Black"]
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

  const handleImageChange = async (e) => {
    if (e.target.files && e.target.files[0]) {
      let file = e.target.files[0];

      const allowedTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
      ];
      if (!allowedTypes.includes(file.type)) {
        alert("Only JPEG, JPG, PNG and WEBP files are allowed!");
        return;
      }

      setIsCompressing(true);

      try {
        const options = {
          maxSizeMB: 1, // Target max 1 MB
          maxWidthOrHeight: 1920, // Resize longest side to 1920px
          useWebWorker: true,
          initialQuality: 0.8,
        };

        const compressedFile = await imageCompression(file, options);

        console.log(
          `Original: ${(file.size / 1024 / 1024).toFixed(2)} MB → ` +
            `Compressed: ${(compressedFile.size / 1024 / 1024).toFixed(2)} MB`
        );

        if (compressedFile.size > 5 * 1024 * 1024) {
          alert("Even after compression, the file is too large (>5 MB).");
          setIsCompressing(false);
          return;
        }

        setItemImage(compressedFile);
      } catch (error) {
        console.error("Image compression failed:", error);
        alert("Compression failed - uploading original image (may be large).");
        if (file.size <= 5 * 1024 * 1024) {
          setItemImage(file);
        }
      } finally {
        setIsCompressing(false);
      }
    }
  };

  const handleCloseModal = () => setShowModal(false);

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
                  maxLength={50}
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
                  <option value="">Select Type</option>
                  {types.map((type) => (
                    <option key={type} value={type}>
                      {type}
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
              rows={3}
              maxLength={500}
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
                  Location Lost <span style={{ color: "red" }}>*</span>
                </Form.Label>
                <Form.Select
                  value={itemLocation}
                  onChange={(e) => setItemLocation(e.target.value)}
                  required
                >
                  <option value="">Select Location</option>
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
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
                  Time Lost (Approximate){" "}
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

            {/* MULTI-SELECT COLORS FIELD */}
            <Col md={6}>
              <Form.Group className="mb-3" controlId="itemColors">
                <Form.Label>
                  Primary Colors <span style={{ color: "red" }}>*</span>
                </Form.Label>

                <MultiSelectDropdown
                  options={colorOptions}
                  selected={itemColors}
                  onChange={setItemColors}
                  placeholder="Select one or more colors..."
                  label=""
                />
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
                  Item Image
                  <span style={{ color: "blue" }}>(Recommended)</span>
                </Form.Label>
                <Form.Control
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/jpg"
                  onChange={handleImageChange}
                  disabled={isCompressing}
                />
                {isCompressing && (
                  <small className="text-info">Compressing image...</small>
                )}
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
            <Button
              variant="primary"
              type="submit"
              className="px-5"
              disabled={isCompressing}
            >
              Submit Lost Item
            </Button>
          </div>

          <br />

          <div className="text-muted text-center">
            Note: The item must first be approved by an admin before it is
            published and searchable.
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
