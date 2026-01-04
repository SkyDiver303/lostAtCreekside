import { useState, useEffect, useMemo } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";
import { listenToItems } from "../utils/database";
import { updateSubmissionStatus } from "../utils/admin";
import { useNavigate } from "react-router-dom";
import { Row, Col, Form } from "react-bootstrap";
import { colors, types, locations } from "../utils/filters";
import { formatDate } from "../utils/formatDate";
import MultiSelectDropdown from "../utils/multiSelect";
import AutocompleteInput from "../utils/AutoComplete";

// ─────────────────────────────────────────────────────────
// Debounce hook
function useDebounce(value, delay = 350) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);

  return debounced;
}

// ─────────────────────────────────────────────────────────
// Filter options
const allFilterOptions = [
  ...colors.map((c) => ({ category: "Color", label: c, value: `color:${c}` })),
  ...locations.map((l) => ({
    category: "Location",
    label: l,
    value: `location:${l}`,
  })),
  ...types.map((t) => ({ category: "Type", label: t, value: `type:${t}` })),
];

function Admin() {
  const [items, setItems] = useState([]);

  const [searchNameRaw, setSearchNameRaw] = useState("");
  const [searchDescRaw, setSearchDescRaw] = useState("");

  const searchName = useDebounce(searchNameRaw.trim(), 400);
  const searchDescription = useDebounce(searchDescRaw.trim(), 400);

  const [selectedFilters, setSelectedFilters] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [reviewFilter, setReviewFilter] = useState("All Reviews");

  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const entriesPerPage = 2;
  const navigate = useNavigate();
  const handleItemClick = (itemId) => {
    navigate(`/item/${itemId}`);
  };

  // ─────────────────────────────────────────────────────────
  // Fetch items
  useEffect(() => {
    const unsubscribe = listenToItems(
      (items) => setItems(items),
      (err) => console.error(err)
    );
    return () => unsubscribe();
  }, []);
  useEffect(() => {
    setCurrentPage(1);
  }, [
    searchName,
    searchDescription,
    selectedFilters,
    reviewFilter,
    statusFilter,
    dateFrom,
    dateTo,
  ]);

  // ─────────────────────────────────────────────────────────
  // Helpers for multi-select
  const selectedColors = selectedFilters
    .filter((f) => f.startsWith("color:"))
    .map((f) => f.replace("color:", ""));

  const selectedLocation = selectedFilters
    .find((f) => f.startsWith("location:"))
    ?.replace("location:", "");

  const selectedType = selectedFilters
    .find((f) => f.startsWith("type:"))
    ?.replace("type:", "");

  const handleFilterChange = (newSelected) => {
    const colors = newSelected.filter((f) => f.startsWith("color:"));
    const location = newSelected.find((f) => f.startsWith("location:"));
    const type = newSelected.find((f) => f.startsWith("type:"));

    setSelectedFilters([
      ...colors,
      ...(location ? [location] : []),
      ...(type ? [type] : []),
    ]);
  };

  // ─────────────────────────────────────────────────────────
  // Autocomplete suggestions
  const itemNames = useMemo(
    () => [...new Set(items.map((i) => i.itemName).filter(Boolean))].sort(),
    [items]
  );

  const itemDescriptions = useMemo(
    () =>
      [
        ...new Set(
          items.flatMap((i) => [
            i.itemDescription,
            i.additionalDetails,
            i.itemBrand,
          ])
        ),
      ].filter(Boolean),
    [items]
  );

  // ─────────────────────────────────────────────────────────
  // Filtering logic
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesName = item.itemName
        ?.toLowerCase()
        .includes(searchName.toLowerCase());

      const matchesDesc =
        item.itemDescription
          ?.toLowerCase()
          .includes(searchDescription.toLowerCase()) ||
        item.additionalDetails
          ?.toLowerCase()
          .includes(searchDescription.toLowerCase()) ||
        item.itemBrand?.toLowerCase().includes(searchDescription.toLowerCase());

      const matchesColor =
        selectedColors.length === 0 ||
        item.itemColors?.some((c) => selectedColors.includes(c));

      const matchesLocation =
        !selectedLocation || item.itemLocation === selectedLocation;

      const matchesType = !selectedType || item.itemType === selectedType;

      const matchesStatus =
        statusFilter === "All Statuses" || item.itemStatus === statusFilter;

      const matchesReview =
        reviewFilter === "All Reviews" ||
        item.submissionStatus === reviewFilter;

      let matchesDate = true;
      if (dateFrom || dateTo) {
        const d = item.itemDate ? new Date(item.itemDate) : null;
        if (!d) return false;
        if (dateFrom && d < new Date(dateFrom)) matchesDate = false;
        if (dateTo) {
          const end = new Date(dateTo);
          end.setHours(23, 59, 59, 999);
          if (d > end) matchesDate = false;
        }
      }

      return (
        matchesName &&
        matchesDesc &&
        matchesColor &&
        matchesLocation &&
        matchesType &&
        matchesStatus &&
        matchesReview &&
        matchesDate
      );
    });
  });

  // ─────────────────────────────────────────────────────────
  // Pagination
  const totalPages = Math.ceil(filteredItems.length / entriesPerPage);
  const indexOfLastEntry = currentPage * entriesPerPage;
  const indexOfFirstEntry = indexOfLastEntry - entriesPerPage;
  const currentEntries = filteredItems.slice(
    indexOfFirstEntry,
    indexOfLastEntry
  );
  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const handleSelectChange = async (id, newStatus, name, userId) => {
    await updateSubmissionStatus(id, newStatus, name, userId);
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, submissionStatus: newStatus } : i))
    );
  };

  // ─────────────────────────────────────────────────────────
  return (
    <div className="container mt-4 min-vh-100">
      <h2>Admin Item Review Panel</h2>

      {/* Search */}
      <Row className="mb-4 g-3">
        <Col md={6}>
          <AutocompleteInput
            placeholder="Search Item Names"
            value={searchNameRaw}
            onChange={setSearchNameRaw}
            suggestions={itemNames}
          />
        </Col>
        <Col md={6}>
          <AutocompleteInput
            placeholder="Search Description / Brand / Details"
            value={searchDescRaw}
            onChange={setSearchDescRaw}
            suggestions={itemDescriptions}
          />
        </Col>
      </Row>

      {/* Filters */}
      <Row className="mb-4">
        <Col md={8}>
          <MultiSelectDropdown
            label="Color (multi), Location (one), Type (one)"
            options={allFilterOptions}
            selected={selectedFilters}
            onChange={handleFilterChange}
          />
        </Col>
        <Col md={4}>
          <Form.Label>Date Range</Form.Label>
          <div className="d-flex gap-2">
            <Form.Control
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
            />
            <Form.Control
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
            />
          </div>
        </Col>
      </Row>

      {/* Status filters */}
      <Row className="mb-4">
        <Col>
          <div className="btn-group" role="group">
            <button
              onClick={() => setStatusFilter("lost")}
              className={`btn ${
                statusFilter === "lost"
                  ? "btn-primary"
                  : "btn-outline-secondary"
              }`}
            >
              Lost Items
            </button>
            <button
              onClick={() => setStatusFilter("found")}
              className={`btn ${
                statusFilter === "found"
                  ? "btn-primary"
                  : "btn-outline-secondary"
              }`}
            >
              Found Items
            </button>
            <button
              onClick={() => setStatusFilter("recovered")}
              className={`btn ${
                statusFilter === "recovered"
                  ? "btn-primary"
                  : "btn-outline-secondary"
              }`}
            >
              Recovered Items
            </button>
            <button
              onClick={() => setStatusFilter("All Statuses")}
              className={`btn ${
                statusFilter === "All Statuses"
                  ? "btn-primary"
                  : "btn-outline-secondary"
              } ms-2`}
            >
              All
            </button>
          </div>
        </Col>
        <Col className="text-end">
          <div className="btn-group" role="group">
            <button
              onClick={() => setReviewFilter("approved")}
              className={`btn ${
                reviewFilter === "approved"
                  ? "btn-primary"
                  : "btn-outline-secondary"
              }`}
            >
              Approved
            </button>
            <button
              onClick={() => setReviewFilter("pending")}
              className={`btn ${
                reviewFilter === "pending"
                  ? "btn-primary"
                  : "btn-outline-secondary"
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setReviewFilter("disapproved")}
              className={`btn ${
                reviewFilter === "disapproved"
                  ? "btn-primary"
                  : "btn-outline-secondary"
              }`}
            >
              Disapproved
            </button>
            <button
              onClick={() => setReviewFilter("All Reviews")}
              className={`btn ${
                reviewFilter === "All Reviews"
                  ? "btn-primary"
                  : "btn-outline-secondary"
              } ms-2`}
            >
              All
            </button>
          </div>
        </Col>
      </Row>

      {/* Results */}
      <div>
        {currentEntries.map((item, idx) => (
          <motion.div
            key={item.id}
            className="list-group-item d-flex align-items-start mb-3 bg-light shadow-sm"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
          >
            <img
              src={item.itemImageUrl || "../images/noItem.png"}
              alt={item.itemName || "Item"}
              className="me-3 img-with-border"
              style={{
                width: "135px",
                height: "135px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
              loading="lazy"
              onClick={() => handleItemClick(item.id)}
            />
            <div
              className="flex-grow-1"
              style={{ cursor: "pointer" }}
              onClick={() => handleItemClick(item.id)}
            >
              <h5>{item.itemName}</h5>
              <div className="mb-1 small text-muted">
                Type: {item.itemType ?? "—"}
              </div>
              <div className="mb-1 small text-muted">
                Color: {item.itemColors?.join(", ") || "Not specified"}
              </div>
            </div>
            <div className="text-end">
              <h5
                className={
                  item.itemStatus === "recovered"
                    ? "text-success mb-1"
                    : "text-danger mb-1"
                }
              >
                {item.itemStatus?.toUpperCase() ?? "UNKNOWN"}
              </h5>
              <p className="small text-muted mb-1">
                time:{" "}
                {item.itemDate && item.itemTime
                  ? formatDate(`${item.itemDate} ${item.itemTime}`)
                  : "Not specified"}
              </p>{" "}
              <p className="small text-muted">{item.itemLocation ?? "—"}</p>
              <select
                className="form-select"
                value={item.submissionStatus}
                onChange={(e) =>
                  handleSelectChange(
                    item.id,
                    e.target.value,
                    item.itemName,
                    item.userId
                  )
                }
              >
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="disapproved">Disapproved</option>
              </select>
            </div>
          </motion.div>
        ))}
      </div>
      {/* Pagination */}
      {totalPages > 1 && (
        <nav aria-label="Page navigation" className="mt-5">
          <ul className="pagination justify-content-center">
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
                className={`page-item ${
                  currentPage === number ? "active" : ""
                }`}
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
      )}
    </div>
  );
}

export default Admin;
