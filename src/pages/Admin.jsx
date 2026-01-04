import { useState, useEffect, useMemo } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";
import { listenToAdminItems } from "../utils/database";
import { updateSubmissionStatus } from "../utils/admin";
import { useNavigate } from "react-router-dom";
import { Row, Col, Form } from "react-bootstrap";
import { colors, types, locations } from "../utils/filters";
import { formatDate } from "../utils/formatDate";
import MultiSelectDropdown from "../utils/multiSelect";
import AutocompleteInput from "../utils/AutoComplete";

// Debounce hook
function useDebounce(value, delay = 350) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);

  return debounced;
}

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
  const [isLoading, setIsLoading] = useState(true);

  const [searchNameRaw, setSearchNameRaw] = useState("");
  const [searchDescRaw, setSearchDescRaw] = useState("");

  const searchName = useDebounce(searchNameRaw.trim(), 400);
  const searchDescription = useDebounce(searchDescRaw.trim(), 400);

  const [selectedFilters, setSelectedFilters] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  // Default to pending items for admin review
  const [reviewFilter, setReviewFilter] = useState("pending");

  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const entriesPerPage = 10; // Increased from 2 for better UX
  const navigate = useNavigate();

  const handleItemClick = (itemId) => {
    navigate(`/item/${itemId}`);
  };

  // Fetch items with server-side filtering by submission status
  useEffect(() => {
    setIsLoading(true);
    const unsubscribe = listenToAdminItems(
      (fetchedItems) => {
        setItems(fetchedItems);
        setIsLoading(false);
      },
      {
        submissionStatus: reviewFilter,
        maxItems: 100 // Reasonable limit for admin
      }
    );
    return () => unsubscribe();
  }, [reviewFilter]);

  // Reset page when filters change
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

  // Client-side filtering for text search, colors, dates
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesName = !searchName || item.itemName
        ?.toLowerCase()
        .includes(searchName.toLowerCase());

      const matchesDesc = !searchDescription ||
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
        matchesDate
      );
    });
  }, [items, searchName, searchDescription, selectedColors, selectedLocation, selectedType, statusFilter, dateFrom, dateTo]);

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

  // Get display image URL - prefer thumbnail for list view
  const getDisplayImageUrl = (item) => {
    return item.itemThumbnailUrl || item.itemImageUrl || "../images/noItem.png";
  };

  return (
    <div className="admin-container min-vh-100">
      <div className="admin-header">
        <h2>Admin Item Review Panel</h2>
        <p className="admin-header-meta">
          {reviewFilter === "pending"
            ? "Showing items pending review"
            : reviewFilter === "All Reviews"
            ? "Showing all items"
            : `Showing ${reviewFilter} items`}
          {" "}&bull;{" "}
          <strong>{filteredItems.length}</strong> items
        </p>
      </div>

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
      <div className="admin-filter-section">
        <div className="admin-filter-group">
          <button
            onClick={() => setStatusFilter("lost")}
            className={`admin-filter-btn ${statusFilter === "lost" ? "active" : ""}`}
          >
            Lost
          </button>
          <button
            onClick={() => setStatusFilter("found")}
            className={`admin-filter-btn ${statusFilter === "found" ? "active" : ""}`}
          >
            Found
          </button>
          <button
            onClick={() => setStatusFilter("recovered")}
            className={`admin-filter-btn ${statusFilter === "recovered" ? "active" : ""}`}
          >
            Recovered
          </button>
          <button
            onClick={() => setStatusFilter("All Statuses")}
            className={`admin-filter-btn ${statusFilter === "All Statuses" ? "active" : ""}`}
          >
            All
          </button>
        </div>
        <div className="admin-filter-group">
          <button
            onClick={() => setReviewFilter("pending")}
            className={`admin-filter-btn ${reviewFilter === "pending" ? "active-warning" : ""}`}
          >
            Pending
          </button>
          <button
            onClick={() => setReviewFilter("approved")}
            className={`admin-filter-btn ${reviewFilter === "approved" ? "active-success" : ""}`}
          >
            Approved
          </button>
          <button
            onClick={() => setReviewFilter("disapproved")}
            className={`admin-filter-btn ${reviewFilter === "disapproved" ? "active-danger" : ""}`}
          >
            Rejected
          </button>
          <button
            onClick={() => setReviewFilter("All Reviews")}
            className={`admin-filter-btn ${reviewFilter === "All Reviews" ? "active-primary" : ""}`}
          >
            All
          </button>
        </div>
      </div>

      {/* Loading State */}
      {isLoading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading items...</p>
        </div>
      ) : (
        /* Results */
        <div>
          {currentEntries.length === 0 ? (
            <div className="text-center py-5">
              <h4 className="text-muted">No items found</h4>
              <p className="text-muted">
                {reviewFilter === "pending"
                  ? "No items pending review!"
                  : "Try adjusting your filters."}
              </p>
            </div>
          ) : (
            currentEntries.map((item, idx) => (
              <motion.div
                key={item.id}
                className="admin-item-card"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                {/* Image - Vertically Centered */}
                <div className="admin-item-image-container">
                  <img
                    src={getDisplayImageUrl(item)}
                    alt={item.itemName || "Item"}
                    className="admin-item-image"
                    loading="lazy"
                    onClick={() => handleItemClick(item.id)}
                    onError={(e) => {
                      e.target.src = "../images/noItem.png";
                    }}
                  />
                </div>

                {/* Content - Vertically Centered */}
                <div
                  className="admin-item-content"
                  onClick={() => handleItemClick(item.id)}
                >
                  <h5 className="admin-item-title">{item.itemName}</h5>
                  <p className="admin-item-meta">
                    <strong>Type:</strong> {item.itemType ?? "—"}
                  </p>
                  <p className="admin-item-meta">
                    <strong>Colors:</strong> {item.itemColors?.join(", ") || "Not specified"}
                  </p>
                </div>

                {/* Actions - Vertically Centered */}
                <div className="admin-item-actions">
                  <span className={`admin-item-status status-${item.itemStatus}`}>
                    {item.itemStatus ?? "Unknown"}
                  </span>
                  <div className="admin-item-time">
                    {item.itemDate && item.itemTime
                      ? formatDate(`${item.itemDate} ${item.itemTime}`)
                      : "Not specified"}
                  </div>
                  <div className="admin-item-location">
                    {item.itemLocation ?? "—"}
                  </div>
                  {/* Approval Buttons */}
                  <div className="admin-approval-group">
                    <button
                      className={`admin-approval-btn ${item.submissionStatus === "pending" ? "active-pending" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectChange(item.id, "pending", item.itemName, item.userId);
                      }}
                    >
                      Pending
                    </button>
                    <button
                      className={`admin-approval-btn ${item.submissionStatus === "approved" ? "active-approved" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectChange(item.id, "approved", item.itemName, item.userId);
                      }}
                    >
                      Approve
                    </button>
                    <button
                      className={`admin-approval-btn ${item.submissionStatus === "disapproved" ? "active-disapproved" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectChange(item.id, "disapproved", item.itemName, item.userId);
                      }}
                    >
                      Reject
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && !isLoading && (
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
