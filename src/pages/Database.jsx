import { useState, useEffect, useMemo, useCallback } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";
import { listenToApprovedItems, fetchApprovedItems } from "../utils/database";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Form } from "react-bootstrap";
import { colors, types, locations } from "../utils/filters.js";
import { formatDate } from "../utils/formatDate";
import MultiSelectDropdown from "../utils/multiSelect";
import AutocompleteInput from "../utils/AutoComplete.jsx";
import { FaSearch, FaMapMarkerAlt, FaClock, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { HiOutlineSearch, HiOutlineFilter } from "react-icons/hi";

// Debounce hook for search inputs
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

// All filter options with unique prefixed values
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
  const [isLoading, setIsLoading] = useState(true);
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
  const entriesPerPage = 6;
  const navigate = useNavigate();

  // Extract filter values
  const getSelectedColors = useCallback(() =>
    selectedFilters
      .filter((f) => f.startsWith("color:"))
      .map((f) => f.replace("color:", "")),
    [selectedFilters]
  );

  const getSelectedLocation = useCallback(() => {
    const loc = selectedFilters.find((f) => f.startsWith("location:"));
    return loc ? loc.replace("location:", "") : null;
  }, [selectedFilters]);

  const getSelectedType = useCallback(() => {
    const type = selectedFilters.find((f) => f.startsWith("type:"));
    return type ? type.replace("type:", "") : null;
  }, [selectedFilters]);

  // Server-side filters that can be applied to Firestore query
  const serverFilters = useMemo(() => ({
    itemStatus: statusFilter,
    itemType: getSelectedType(),
    itemLocation: getSelectedLocation()
  }), [statusFilter, getSelectedType, getSelectedLocation]);

  // Fetch items with server-side filtering
  useEffect(() => {
    setIsLoading(true);

    // Use real-time listener with server-side filters
    const unsubscribe = listenToApprovedItems(
      (fetchedItems) => {
        setItems(fetchedItems);
        setIsLoading(false);
      },
      {
        maxItems: 100, // Reasonable limit
        itemStatus: serverFilters.itemStatus
      }
    );

    return () => unsubscribe();
  }, [serverFilters.itemStatus]);

  // Reset to page 1 when filters change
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

  // Autocomplete suggestions (memoized from loaded items)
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

  // Client-side filtering for text search, colors, dates, location, type
  // (Server handles status filter, client handles the rest for flexibility)
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // Text search
      const matchesName = item.itemName
        ? item.itemName.toLowerCase().includes(searchName.toLowerCase())
        : false;

      const matchesDescription =
        !searchDescription ||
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

      // Date range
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
            to.setHours(23, 59, 59, 999);
            matchesDate = matchesDate && itemDate <= to;
          }
        }
      }

      return (
        (searchName === "" || matchesName) &&
        matchesDescription &&
        matchesColor &&
        matchesLocation &&
        matchesType &&
        matchesDate
      );
    });
  }, [items, searchName, searchDescription, dateFrom, dateTo, getSelectedColors, getSelectedLocation, getSelectedType]);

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
      // Scroll to top of results
      window.scrollTo({ top: 200, behavior: 'smooth' });
    }
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const handleItemClick = (itemId) => {
    navigate(`/item/${itemId}`);
  };

  // Get display image URL - prefer thumbnail for list view
  const getDisplayImageUrl = (item) => {
    return item.itemThumbnailUrl || item.itemImageUrl || "../images/noItem.png";
  };

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  return (
    <Container className="py-5" style={{ minHeight: '100vh' }}>
      {/* Page Header */}
      <motion.div
        className="text-center mb-5"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
          Lost & Found Database
        </h1>
        <p className="text-lead" style={{ color: 'var(--color-gray-600)', maxWidth: '600px', margin: '0 auto' }}>
          Search through all reported items. Use filters to narrow down your search.
        </p>
      </motion.div>

      {/* Search Section */}
      <motion.div
        className="card-lac mb-5"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        {/* Search Inputs */}
        <Row className="mb-4 g-3">
          <Col md={6}>
            <Form.Label className="form-lac-label">
              <HiOutlineSearch className="me-2" />
              Search by Name
            </Form.Label>
            <AutocompleteInput
              placeholder="e.g., iPhone, Backpack, Keys..."
              value={searchNameRaw}
              onChange={setSearchNameRaw}
              suggestions={itemNames}
            />
          </Col>

          <Col md={6}>
            <Form.Label className="form-lac-label">
              <HiOutlineSearch className="me-2" />
              Search Description / Brand
            </Form.Label>
            <AutocompleteInput
              placeholder="e.g., Nike, Black leather, Serial number..."
              value={searchDescriptionRaw}
              onChange={setSearchDescriptionRaw}
              suggestions={itemDescriptions}
            />
          </Col>
        </Row>

        {/* Filters Row */}
        <Row className="mb-4 g-3">
          <Col lg={8} md={12}>
            <Form.Label className="form-lac-label">
              <HiOutlineFilter className="me-2" />
              Filter by Category
            </Form.Label>
            <MultiSelectDropdown
              label=""
              options={allFilterOptions}
              selected={selectedFilters}
              onChange={handleFilterChange}
              placeholder="Select colors, location, or type..."
            />
          </Col>
          <Col lg={4} md={12}>
            <Form.Label className="form-lac-label">
              <FaClock className="me-2" />
              Date Range
            </Form.Label>
            <div className="date-range-container">
              <Form.Control
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                style={{ flex: 1, minWidth: 0 }}
              />
              <Form.Control
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                style={{ flex: 1, minWidth: 0 }}
              />
            </div>
          </Col>
        </Row>

        {/* Status Filter */}
        <div>
          <Form.Label className="form-lac-label mb-3">Item Status</Form.Label>
          <div className="status-filter-group">
            {[
              { value: "lost", label: "Lost Items", color: "#e53e3e" },
              { value: "found", label: "Found Items", color: "#38a169" },
              { value: "recovered", label: "Recovered", color: "#3182ce" },
              { value: "All Statuses", label: "All Items", color: "#6b7280" },
            ].map((status) => (
              <button
                key={status.value}
                onClick={() => setStatusFilter(status.value)}
                className={`status-filter-btn ${statusFilter === status.value ? 'active' : ''}`}
                style={{
                  ...(statusFilter === status.value && {
                    background: status.color,
                    borderColor: status.color,
                  })
                }}
              >
                {status.label}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Results Count */}
      <motion.div
        className="d-flex justify-content-between align-items-center mb-4"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        <p style={{ color: 'var(--color-gray-600)', margin: 0 }}>
          <strong style={{ color: 'var(--color-gray-900)' }}>{filteredItems.length}</strong> items found
        </p>
        {totalPages > 1 && (
          <p style={{ color: 'var(--color-gray-500)', margin: 0, fontSize: 'var(--text-sm)' }}>
            Page {currentPage} of {totalPages}
          </p>
        )}
      </motion.div>

      {/* Loading State */}
      {isLoading ? (
        <motion.div
          className="text-center py-5"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3" style={{ color: 'var(--color-gray-600)' }}>Loading items...</p>
        </motion.div>
      ) : (
        /* Results */
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          {currentEntries.length === 0 ? (
            <motion.div
              className="empty-state"
              variants={fadeInUp}
            >
              <div className="empty-state-icon">
                <FaSearch />
              </div>
              <h3 className="empty-state-title">No items found</h3>
              <p className="empty-state-description">
                Try adjusting your search filters or check back later for new items.
              </p>
            </motion.div>
          ) : (
            <Row className="g-4">
              {currentEntries.map((item) => (
                <Col md={6} lg={4} key={item.id}>
                  <motion.div
                    className="item-card"
                    variants={fadeInUp}
                    onClick={() => handleItemClick(item.id)}
                    whileHover={{ y: -4 }}
                    style={{ flexDirection: 'column', height: '100%' }}
                  >
                    {/* Image - Using thumbnail for faster loading */}
                    <div style={{ position: 'relative', marginBottom: 'var(--space-4)' }}>
                      <img
                        src={getDisplayImageUrl(item)}
                        alt={item.itemName || "Item"}
                        style={{
                          width: '100%',
                          height: '180px',
                          objectFit: 'cover',
                          borderRadius: 'var(--radius-lg)',
                          backgroundColor: 'var(--color-gray-100)',
                        }}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          e.target.src = "../images/noItem.png";
                        }}
                      />
                      {/* Status Badge */}
                      <span
                        className={`badge-lac badge-lac-${item.itemStatus}`}
                        style={{
                          position: 'absolute',
                          top: 'var(--space-3)',
                          right: 'var(--space-3)',
                        }}
                      >
                        {item.itemStatus?.toUpperCase()}
                      </span>
                    </div>

                    {/* Content */}
                    <div style={{ flex: 1 }}>
                      <h5 className="item-card-title">{item.itemName}</h5>
                      <p className="item-card-meta">
                        <strong>Type:</strong> {item.itemType ?? "Not specified"}
                      </p>
                      <p className="item-card-meta">
                        <strong>Colors:</strong> {item.itemColors?.join(", ") || "Not specified"}
                      </p>
                    </div>

                    {/* Footer */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: 'var(--space-4)',
                        paddingTop: 'var(--space-3)',
                        borderTop: '1px solid var(--color-gray-100)',
                      }}
                    >
                      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-500)', display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
                        <FaMapMarkerAlt size={12} />
                        {item.itemLocation ?? "Unknown"}
                      </span>
                      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-500)', display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
                        <FaClock size={12} />
                        {item.itemDate && item.itemTime
                          ? formatDate(`${item.itemDate} ${item.itemTime}`)
                          : "Not specified"}
                      </span>
                    </div>
                  </motion.div>
                </Col>
              ))}
            </Row>
          )}
        </motion.div>
      )}

      {/* Pagination */}
      {totalPages > 1 && !isLoading && (
        <motion.nav
          aria-label="Page navigation"
          className="mt-5"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <ul className="pagination justify-content-center" style={{ gap: 'var(--space-2)' }}>
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() => handlePageChange(currentPage - 1)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-2)',
                }}
              >
                <FaChevronLeft size={12} />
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
              className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}
            >
              <button
                className="page-link"
                onClick={() => handlePageChange(currentPage + 1)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-2)',
                }}
              >
                Next
                <FaChevronRight size={12} />
              </button>
            </li>
          </ul>
        </motion.nav>
      )}
    </Container>
  );
};

export default ItemsList;
