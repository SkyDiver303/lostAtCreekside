import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";
import { listenToItems } from "../utils/database";
import { updateSubmissionStatus } from "../utils/admin.js";
import { useNavigate } from "react-router-dom";
import { Row, Col } from "react-bootstrap";
import { colors, types, locations } from "../utils/filters.js";
import { formatDate } from "../utils/formatDate";

function Admin() {
  const [items, setItems] = useState([]);
  const [searchName, setSearchName] = useState("");
  const [searchDescription, setSearchDescription] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [colorFilter, setColorFilter] = useState("Colors");
  const [typeFilter, setTypeFilter] = useState("Item Types");
  const [locationFilter, setLocationFilter] = useState("Locations");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [reviewFilter, setReviewFilter] = useState("All Reviews");
  const entriesPerPage = 3;
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = listenToItems(setItems);
    return () => unsubscribe();
  }, []);

  // Filter items
  const filteredItems = items.filter((item) => {
    const matchesName = item.itemName
      .toLowerCase()
      .includes(searchName.toLowerCase());
    const matchesDescription =
      item.itemDescription
        .toLowerCase()
        .includes(searchDescription.toLowerCase()) ||
      item.additionalDetails
        .toLowerCase()
        .includes(searchDescription.toLowerCase()) ||
      item.itemBrand.toLowerCase().includes(searchDescription.toLowerCase()) ||
      item.itemDate.toLowerCase().includes(searchDescription.toLowerCase()) ||
      item.itemDescription
        .toLowerCase()
        .includes(searchDescription.toLowerCase()) ||
      item.itemTime;
    const matchesColor =
      colorFilter === "Colors" || item.itemColor === colorFilter;
    const matchesType =
      typeFilter === "Item Types" || item.itemType === typeFilter;
    const matchesLocation =
      locationFilter === "Locations" || item.itemLocation === locationFilter;
    const matchesStatus =
      statusFilter === "All Statuses" || item.itemStatus === statusFilter;
    const matchesReview =
      reviewFilter === "All Reviews" || item.submissionStatus === reviewFilter;
    return (
      matchesName &&
      matchesDescription &&
      matchesColor &&
      matchesType &&
      matchesLocation &&
      matchesStatus &&
      matchesReview
    );
  });

  // Pagination logic
  const indexOfLastEntry = currentPage * entriesPerPage;
  const indexOfFirstEntry = indexOfLastEntry - entriesPerPage;
  const currentEntries = filteredItems.slice(
    indexOfFirstEntry,
    indexOfLastEntry
  );
  const totalPages = Math.ceil(filteredItems.length / entriesPerPage);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const handleItemClick = (itemId) => {
    navigate(`/item/${itemId}`);
  };

  // Handle submission status change
  const handleSelectChange = async (itemId, newStatus, itemName, receiverId) => {
    try {
      await updateSubmissionStatus(itemId, newStatus, itemName, receiverId); // <-- call backend
      // Optimistic UI update
      setItems((prev) =>
        prev.map((item) =>
          item.id === itemId ? { ...item, submissionStatus: newStatus } : item
        )
      );
    } catch (err) {
      console.error("Failed to update submission status:", err);
      alert("Failed to update submission status.");
    }
  };

  // Generate array of page numbers for pagination
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="container mt-4">
      <h2>Admin Approve Item Registrations Page</h2>
      <h5>Hello Admin, Please Approve New Item Postings</h5>
      {/* Search Inputs */}
      <Row className="mb-3">
        <Col md={6}>
          <input
            type="text"
            className="form-control"
            placeholder="Search Item Names"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
          />
        </Col>
        <Col md={6}>
          <input
            type="text"
            className="form-control"
            placeholder="Search Item Details"
            value={searchDescription}
            onChange={(e) => setSearchDescription(e.target.value)}
          />
        </Col>
      </Row>

      {/* Filters */}
      <Row className="mb-1">
        <Col className="mb-4">
          <select
            className="form-select"
            value={colorFilter}
            onChange={(e) => setColorFilter(e.target.value)}
            aria-label="Filter by category"
          >
            {colors.map((colors) => (
              <option key={colors} value={colors}>
                {colors}
              </option>
            ))}
          </select>
        </Col>
        <Col className="mb-4">
          <select
            className="form-select"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
          >
            {locations.map((locations) => (
              <option key={locations} value={locations}>
                {locations}
              </option>
            ))}
          </select>
        </Col>
        <Col className="mb-4">
          <select
            className="form-select"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            {types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Col>
        <Row className="mb-3">
          <Col md={6}>
            <div className="btn-group mb-6" role="group">
              <button
                value={"lost"}
                onClick={(e) => setStatusFilter(e.target.value)}
                type="button"
                className="btn btn-outline-secondary"
              >
                Lost Items
              </button>
              <button
                value={"found"}
                onClick={(e) => setStatusFilter(e.target.value)}
                type="button"
                className="btn btn-outline-secondary"
              >
                Found Items
              </button>
              <button
                value={"recovered"}
                onClick={(e) => setStatusFilter(e.target.value)}
                type="button"
                className="btn btn-outline-secondary"
              >
                Recovered Items
              </button>
              <button
                value={"All Statuses"}
                onClick={(e) => setStatusFilter(e.target.value)}
                type="button"
                className="btn btn-outline-secondary ms-2"
              >
                All
              </button>
            </div>
          </Col>
          <Col md={6}>
            <div
              className="btn-group mb-6"
              role="group"
              style={{ float: "right" }}
            >
              <button
                value={"All Reviews"}
                onClick={(e) => setReviewFilter(e.target.value)}
                type="button"
                className="btn btn-outline-secondary"
              >
                All
              </button>
              <button
                value={"approved"}
                onClick={(e) => setReviewFilter(e.target.value)}
                type="button"
                className="btn btn-outline-secondary ms-2"
              >
                Approved
              </button>
              <button
                value={"pending"}
                onClick={(e) => setReviewFilter(e.target.value)}
                type="button"
                className="btn btn-outline-secondary"
              >
                Not Reviewed
              </button>
              <button
                value={"disapproved"}
                onClick={(e) => setReviewFilter(e.target.value)}
                type="button"
                className="btn btn-outline-secondary"
              >
                Disapproved
              </button>
            </div>
          </Col>
        </Row>
      </Row>

      {/* Item List */}
      <div className="list-group">
        {currentEntries.map((item, index) => (
          <motion.div
            key={item.id}
            className="list-group-item d-flex align-items-start mb-3 bg-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <img
              src={item.itemImage || "../images/noItem.png"}
              alt="Item"
              className="me-3 img-with-border"
              style={{
                width: "100px",
                height: "100px",
                objectFit: "cover",
                cursor: "pointer",
              }}
              onClick={() => handleItemClick(item.id)}
            />
            <div
              className="flex-grow-1"
              style={{ cursor: "pointer" }}
              onClick={() => handleItemClick(item.id)}
            >
              <h5>{item.itemName}</h5>
              <p>Item Type: {item.itemType}</p>
              <p>Item Color: {item.itemColor}</p>
            </div>
            <div className="text-end">
              <h5
                className={
                  item.itemStatus === "recovered"
                    ? "text-success"
                    : "text-danger"
                }
              >
                {item.itemStatus}:{" "}
                {formatDate(`${item.itemDate} ${item.itemTime}`)}
              </h5>
              <p>Location: {item.itemLocation}</p>

              <select
                className="form-select"
                style={{ width: "150px", float: "right" }}
                value={item.submissionStatus || "pending"}
                onChange={(e) => handleSelectChange(item.id, e.target.value, item.itemName, item.userId)}
              >
                <option value="pending">Not Reviewed Yet</option>
                <option value="approved">Approve</option>
                <option value="disapproved">Disapprove</option>
              </select>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pagination */}
      <nav aria-label="Page navigation">
        <ul className="pagination justify-content-center mt-3">
          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
            <a
              className="page-link"
              onClick={(e) => {
                e.preventDefault();
                handlePageChange(currentPage - 1);
              }}
            >
              Previous
            </a>
          </li>
          {pageNumbers.map((number) => (
            <li
              key={number}
              className={`page-item ${currentPage === number ? "active" : ""}`}
            >
              <a
                className="page-link"
                onClick={(e) => {
                  e.preventDefault();
                  handlePageChange(number);
                }}
              >
                {number}
              </a>
            </li>
          ))}
          <li
            className={`page-item ${
              currentPage === totalPages ? "disabled" : ""
            }`}
          >
            <a
              className="page-link"
              onClick={(e) => {
                e.preventDefault();
                handlePageChange(currentPage + 1);
              }}
            >
              Next
            </a>
          </li>
        </ul>
      </nav>
      <br />
    </div>
  );
}

export default Admin;
