import { useState, useEffect, useMemo } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";
import { listenToItems } from "../utils/database";
import { useNavigate } from "react-router-dom";
import { Row, Col, Form } from "react-bootstrap";
import { colors, types, locations } from "../utils/filters.js";
import { formatDate } from "../utils/formatDate";
import MultiSelectDropdown from "../utils/multiSelect";
import AutocompleteInput from "../utils/AutoComplete.jsx";

// ── Utility: Simple debounce hook ───────────────────────────────────────────
function useDebounce(value, delay = 350) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// ── All filter options with unique prefixed values ───────────────────────────
const allFilterOptions = [
  ...colors.map((color) => ({
    category: "Color",
    label: color,
    value: `color:${color}`,
  })),
  ...locations.map((loc) => ({
    category: "Location",
    label: loc,
    value: `location:${loc}`,
  })),
  ...types.map((type) => ({
    category: "Type",
    label: type,
    value: `type:${type}`,
  })),
];

const ItemsList = () => {
  const [items, setItems] = useState([]);
  const [searchNameRaw, setSearchNameRaw] = useState("");
  const [searchDescriptionRaw, setSearchDescriptionRaw] = useState("");

  // Debounced search values (performance friendly)
  const searchName = useDebounce(searchNameRaw.trim(), 400);
  const searchDescription = useDebounce(searchDescriptionRaw.trim(), 400);

  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const [selectedFilters, setSelectedFilters] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All Statuses");

  const [currentPage, setCurrentPage] = useState(1);
  const entriesPerPage = 2;
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = listenToItems(
      (items) => setItems(items),
      (error) => console.error("Error fetching items:", error)
    );
    return () => unsubscribe();
  }, []);
  useEffect(() => {
    setCurrentPage(1);
  }, [
    searchName,
    searchDescription,
    selectedFilters,
    statusFilter,
    dateFrom,
    dateTo,
  ]);

  // ── Extract filter values ─────────────────────────────────────────────────
  const getSelectedColors = () =>
    selectedFilters
      .filter((f) => f.startsWith("color:"))
      .map((f) => f.replace("color:", ""));

  const getSelectedLocation = () => {
    const loc = selectedFilters.find((f) => f.startsWith("location:"));
    return loc ? loc.replace("location:", "") : null;
  };

  const getSelectedType = () => {
    const type = selectedFilters.find((f) => f.startsWith("type:"));
    return type ? type.replace("type:", "") : null;
  };

  const handleFilterChange = (newSelected) => {
    const currentColors = newSelected.filter((f) => f.startsWith("color:"));
    const currentLocation = newSelected.find((f) => f.startsWith("location:"));
    const currentType = newSelected.find((f) => f.startsWith("type:"));

    const finalSelection = [
      ...currentColors,
      ...(currentLocation ? [currentLocation] : []),
      ...(currentType ? [currentType] : []),
    ];

    setSelectedFilters(finalSelection);
  };

  // ── Prepare autocomplete suggestions (only unique values) ─────────────────
  const itemNames = useMemo(
    () =>
      [...new Set(items.map((item) => item.itemName).filter(Boolean))].sort(),
    [items]
  );

  const itemDescriptions = useMemo(
    () =>
      [
        ...new Set(
          items
            .flatMap((item) => [
              item.itemDescription,
              item.additionalDetails,
              item.itemBrand,
            ])
            .filter(Boolean)
        ),
      ].sort(),
    [items]
  );

  // ── Main filtering logic ──────────────────────────────────────────────────
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // Text search
      const matchesName = item.itemName
        ? item.itemName.toLowerCase().includes(searchName.toLowerCase())
        : false;

      const matchesDescription =
        (item.itemDescription
          ?.toLowerCase()
          .includes(searchDescription.toLowerCase()) ??
          false) ||
        (item.additionalDetails
          ?.toLowerCase()
          .includes(searchDescription.toLowerCase()) ??
          false) ||
        (item.itemBrand
          ?.toLowerCase()
          .includes(searchDescription.toLowerCase()) ??
          false);

      // Category filters
      const selectedColors = getSelectedColors();
      const selectedLocation = getSelectedLocation();
      const selectedType = getSelectedType();

      const matchesColor =
        selectedColors.length === 0 ||
        (Array.isArray(item.itemColors) &&
          item.itemColors.some((color) => selectedColors.includes(color)));
      const matchesLocation =
        !selectedLocation || item.itemLocation === selectedLocation;
      const matchesType = !selectedType || item.itemType === selectedType;

      // Status
      const matchesStatus =
        statusFilter === "All Statuses" || item.itemStatus === statusFilter;

      // Date range (assuming item.itemDate is in YYYY-MM-DD format)
      let matchesDate = true;
      if (dateFrom || dateTo) {
        const itemDate = item.itemDate ? new Date(item.itemDate) : null;
        if (!itemDate || isNaN(itemDate)) {
          matchesDate = false;
        } else {
          if (dateFrom) {
            const from = new Date(dateFrom);
            matchesDate = matchesDate && itemDate >= from;
          }
          if (dateTo) {
            const to = new Date(dateTo);
            to.setHours(23, 59, 59, 999); // include whole end day
            matchesDate = matchesDate && itemDate <= to;
          }
        }
      }

      const approved = item.submissionStatus === "approved";

      return (
        matchesName &&
        matchesDescription &&
        matchesColor &&
        matchesLocation &&
        matchesType &&
        matchesStatus &&
        matchesDate &&
        approved
      );
    });
  });

  // ── Pagination ────────────────────────────────────────────────────────────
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

  const handleItemClick = (itemId) => {
    navigate(`/item/${itemId}`);
  };

  return (
    <div className="container mt-4 min-vh-100">
      <h2>Search Item Registrations</h2>

      {/* Search + Date filters */}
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
            placeholder="Search Descriptions / Brand / Details"
            value={searchDescriptionRaw}
            onChange={setSearchDescriptionRaw}
            suggestions={itemDescriptions}
          />
        </Col>
      </Row>

      {/* Category multi-select */}
      <Row className="mb-4 text-muted">
        <Col md={8}>
          <MultiSelectDropdown
            label="Filter by Color (multiple), Location (one), Type (one)"
            options={allFilterOptions}
            selected={selectedFilters}
            onChange={handleFilterChange}
            placeholder="No category filters applied"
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

      {/* Status buttons */}
      <Row className="mb-5">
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
      </Row>

      {/* Results */}
      <div className="list-group">
        {currentEntries.length === 0 ? (
          <p className="text-center text-muted py-5">
            No items match your search criteria.
          </p>
        ) : (
          currentEntries.map((item, index) => (
            <motion.div
              key={item.id}
              className="list-group-item d-flex align-items-start mb-3 bg-light shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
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
                <p className=" small text-muted">
                  Type: {item.itemType ?? "—"}
                </p>
                <p className="mb-1 small text-muted">
                  Color: {item.itemColors?.join(", ") || "Not specified"}
                </p>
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
                </p>

                <p className="small text-muted">{item.itemLocation ?? "—"}</p>
              </div>
            </motion.div>
          ))
        )}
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
};

export default ItemsList;
