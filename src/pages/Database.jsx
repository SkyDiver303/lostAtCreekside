import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";
import { listenToItems } from "../utils/database";
import { useNavigate } from "react-router-dom";
import { Row, Col } from "react-bootstrap";
import { colors, types, locations } from "../utils/filters.js";
import { formatDate } from "../utils/formatDate";
import MultiSelectDropdown from "../utils/multiSelect";

// Create unique values: "color:Red", "location:Library", "type:Wallet"
const allFilterOptions = [
  ...colors.map(color => ({
    category: "Color",
    label: color,
    value: `color:${color}`
  })),
  ...locations.map(loc => ({
    category: "Location",
    label: loc,
    value: `location:${loc}`
  })),
  ...types.map(type => ({
    category: "Type",
    label: type,
    value: `type:${type}`
  })),
];

const ItemsList = () => {
  const [items, setItems] = useState([]);
  const [searchName, setSearchName] = useState("");
  const [searchDescription, setSearchDescription] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  
  // Single array of selected unique values: e.g. ["color:Red", "color:Blue", "location:Library", "type:Wallet"]
  const [selectedFilters, setSelectedFilters] = useState([]);
  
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

  // Helper to extract actual values by category
  const getSelectedColors = () => 
    selectedFilters
      .filter(f => f.startsWith("color:"))
      .map(f => f.replace("color:", ""));

  const getSelectedLocation = () => {
    const loc = selectedFilters.find(f => f.startsWith("location:"));
    return loc ? loc.replace("location:", "") : null;
  };

  const getSelectedType = () => {
    const type = selectedFilters.find(f => f.startsWith("type:"));
    return type ? type.replace("type:", "") : null;
  };

  // Custom onChange to enforce: multiple colors, only one location, only one type
  const handleFilterChange = (newSelected) => {
    // Extract current selections by category
    const currentColors = newSelected.filter(f => f.startsWith("color:"));
    const currentLocation = newSelected.find(f => f.startsWith("location:"));
    const currentType = newSelected.find(f => f.startsWith("type:"));

    // Build new selection:
    // - Allow multiple colors
    // - Only keep the latest location (if any)
    // - Only keep the latest type (if any)
    const finalSelection = [
      ...currentColors,
      ...(currentLocation ? [currentLocation] : []),
      ...(currentType ? [currentType] : [])
    ];

    setSelectedFilters(finalSelection);
  };

  // Filter logic
  const filteredItems = items.filter((item) => {
    const matchesName = item.itemName
      ? item.itemName.toLowerCase().includes(searchName.toLowerCase())
      : false;

    const matchesDescription =
      (item.itemDescription?.toLowerCase().includes(searchDescription.toLowerCase()) ?? false) ||
      (item.additionalDetails?.toLowerCase().includes(searchDescription.toLowerCase()) ?? false) ||
      (item.itemBrand?.toLowerCase().includes(searchDescription.toLowerCase()) ?? false) ||
      (item.itemDate?.toLowerCase().includes(searchDescription.toLowerCase()) ?? false) ||
      (item.itemTime?.toLowerCase().includes(searchDescription.toLowerCase()) ?? false);

    const selectedColors = getSelectedColors();
    const selectedLocation = getSelectedLocation();
    const selectedType = getSelectedType();

    const matchesColor = selectedColors.length === 0 || selectedColors.includes(item.itemColor);
    const matchesLocation = !selectedLocation || item.itemLocation === selectedLocation;
    const matchesType = !selectedType || item.itemType === selectedType;

    const matchesStatus = statusFilter === "All Statuses" || item.itemStatus === statusFilter;
    const submissionStatus = item.submissionStatus === "approved";

    return (
      matchesName &&
      matchesDescription &&
      matchesColor &&
      matchesLocation &&
      matchesType &&
      matchesStatus &&
      submissionStatus
    );
  });

  // Pagination (unchanged)
  const indexOfLastEntry = currentPage * entriesPerPage;
  const indexOfFirstEntry = indexOfLastEntry - entriesPerPage;
  const currentEntries = filteredItems.slice(indexOfFirstEntry, indexOfLastEntry);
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
            placeholder="Search Item Description"
            value={searchDescription}
            onChange={(e) => setSearchDescription(e.target.value)}
          />
        </Col>
      </Row>

      <Row className="text-muted mb-4">
        <Col md={6}>
          <MultiSelectDropdown
            label="Filter by Color (multiple), Location (one), Type (one)"
            options={allFilterOptions}
            selected={selectedFilters}
            onChange={handleFilterChange}  // Use custom handler
            placeholder="No filters applied"
          />
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={12}>
          <div className="btn-group" role="group">
            <button
              onClick={() => setStatusFilter("lost")}
              type="button"
              className={`btn ${statusFilter === "lost" ? "btn-primary" : "btn-outline-secondary"}`}
            >
              Lost Items
            </button>
            <button
              onClick={() => setStatusFilter("found")}
              type="button"
              className={`btn ${statusFilter === "found" ? "btn-primary" : "btn-outline-secondary"}`}
            >
              Found Items
            </button>
            <button
              onClick={() => setStatusFilter("recovered")}
              type="button"
              className={`btn ${statusFilter === "recovered" ? "btn-primary" : "btn-outline-secondary"}`}
            >
              Recovered Items
            </button>
            <button
              onClick={() => setStatusFilter("All Statuses")}
              type="button"
              className={`btn ${statusFilter === "All Statuses" ? "btn-primary" : "btn-outline-secondary"} ms-2`}
            >
              All
            </button>
          </div>
        </Col>
      </Row>

      {/* List and pagination remain the same */}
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
            <button className="page-link" onClick={() => handlePageChange(currentPage - 1)}>
              Previous
            </button>
          </li>
          {pageNumbers.map((number) => (
            <li key={number} className={`page-item ${currentPage === number ? "active" : ""}`}>
              <button className="page-link" onClick={() => handlePageChange(number)}>
                {number}
              </button>
            </li>
          ))}
          <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => handlePageChange(currentPage + 1)}>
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