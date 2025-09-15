import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";
import { listenToItems } from "../utils/database";
import { useNavigate } from "react-router-dom";
import { Row, Col } from "react-bootstrap";
import { colors, types, locations } from "../utils/filters.js";
import { formatDate } from "../utils/formatDate";

const ItemsList = () => {
  const [items, setItems] = useState([]);
  const [searchName, setSearchName] = useState("");
  const [searchDescription, setSearchDescription] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [colorFilter, setColorFilter] = useState("Colors");
  const [typeFilter, setTypeFilter] = useState("Item Types");
  const [locationFilter, setLocationFilter] = useState("Locations");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const entriesPerPage = 3;
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = listenToItems(
      (items) => setItems(items),
      (error) => console.error("Error fetching items:", error)
    );
    return () => unsubscribe();
  }, []);

  // Filter items
  const lowerSearchName = searchName.toLowerCase();
  const lowerSearchDescription = searchDescription.toLowerCase();

  const filteredItems = items.filter((item) => {
    const matchesName = item.itemName
      ? item.itemName.toLowerCase().includes(lowerSearchName)
      : false;
    const matchesDescription =
      (item.itemDescription
        ? item.itemDescription.toLowerCase().includes(lowerSearchDescription)
        : false) ||
      (item.additionalDetails
        ? item.additionalDetails.toLowerCase().includes(lowerSearchDescription)
        : false) ||
      (item.itemBrand
        ? item.itemBrand.toLowerCase().includes(lowerSearchDescription)
        : false) ||
      (item.itemDate
        ? item.itemDate.toLowerCase().includes(lowerSearchDescription)
        : false) ||
      (item.itemTime
        ? item.itemTime.toLowerCase().includes(lowerSearchDescription)
        : false);
    const matchesColor =
      colorFilter === "Colors" || item.itemColor === colorFilter;
    const matchesType =
      typeFilter === "Item Types" || item.itemType === typeFilter;
    const matchesLocation =
      locationFilter === "Locations" || item.itemLocation === locationFilter;
    const matchesStatus =
      statusFilter === "All Statuses" || item.itemStatus === statusFilter;
    const submissionStatus = item.submissionStatus === "approved";
    return (
      matchesName &&
      matchesDescription &&
      matchesColor &&
      matchesType &&
      matchesLocation &&
      matchesStatus &&
      submissionStatus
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

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="container mt-4">
      <h2>Search Item Registrations</h2>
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
      <Row className="mb-1">
        <Col className="mb-4">
          <select
            className="form-select"
            value={colorFilter}
            onChange={(e) => setColorFilter(e.target.value)}
            aria-label="Filter by color"
          >
            {colors.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </Col>
        <Col className="mb-4">
          <select
            className="form-select"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            aria-label="Filter by location"
          >
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </Col>
        <Col className="mb-4">
          <select
            className="form-select"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            aria-label="Filter by type"
          >
            {types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Col>
      </Row>
      <Row className="mb-3">
        <Col md={6}>
          <div className="btn-group mb-6" role="group">
            <button
              onClick={() => setStatusFilter("lost")}
              type="button"
              className="btn btn-outline-secondary"
            >
              Lost Items
            </button>
            <button
              onClick={() => setStatusFilter("found")}
              type="button"
              className="btn btn-outline-secondary"
            >
              Found Items
            </button>
            <button
              onClick={() => setStatusFilter("recovered")}
              type="button"
              className="btn btn-outline-secondary"
            >
              Recovered Items
            </button>
            <button
              onClick={() => setStatusFilter("All Statuses")}
              type="button"
              className="btn btn-outline-secondary ms-2"
            >
              All
            </button>
          </div>
        </Col>
      </Row>
      <div className="list-group">
        {currentEntries.length === 0 ? (
          <p className="text-center">No items match your search criteria.</p>
        ) : (
          currentEntries.map((item, index) => (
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
                <h5>{item.itemName ?? "Unnamed Item"}</h5>
                <p>Item Type: {item.itemType ?? "Unknown Type"}</p>
                <p>Item Color: {item.itemColor ?? "Unknown Color"}</p>
              </div>
              <div className="text-end">
                <h5
                  className={
                    item.itemStatus === "recovered"
                      ? "text-success"
                      : "text-danger"
                  }
                >
                  {item.itemStatus ?? "Unknown Status"}:{" "}
                  {formatDate(`${item.itemDate ?? ""} ${item.itemTime ?? ""}`)}
                </h5>
                <p>Location: {item.itemLocation ?? "Unknown Location"}</p>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Pagination */}
      <nav aria-label="Page navigation">
        <ul className="pagination justify-content-center mt-3">
          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
            <button
              className="page-link"
              onClick={() => handlePageChange(currentPage - 1)}
            >
              Previous
            </button>
          </li>
          {pageNumbers.map((number) => (
            <li
              key={number}
              className={`page-item ${currentPage === number ? "active" : ""}`}
            >
              <button
                className="page-link"
                onClick={() => handlePageChange(number)}
              >
                {number}
              </button>
            </li>
          ))}
          <li
            className={`page-item ${
              currentPage === totalPages ? "disabled" : ""
            }`}
          >
            <button
              className="page-link"
              onClick={() => handlePageChange(currentPage + 1)}
            >
              Next
            </button>
          </li>
        </ul>
      </nav>
      <br />
    </div>
  );
};

export default ItemsList;