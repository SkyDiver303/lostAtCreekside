import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";
import { listenToItems } from "../utils/database";
import { useNavigate } from "react-router-dom";
import { Row, Col } from "react-bootstrap";

const ItemsList = () => {
  const [items, setItems] = useState([]);
  const [searchName, setSearchName] = useState("");
  const [searchDescription, setSearchDescription] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const entriesPerPage = 2;
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = listenToItems(setItems);
    return () => unsubscribe();
  }, []);

  // Filter items based on search inputs
  const filteredItems = items.filter((item) => {
    const matchesName = item.itemName
      .toLowerCase()
      .includes(searchName.toLowerCase());
    const matchesDescription = item.itemDescription
      .toLowerCase()
      .includes(searchDescription.toLowerCase());
    return matchesName && matchesDescription;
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

  // Generate array of page numbers for pagination
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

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
            placeholder="Search Item Descriptions"
            value={searchDescription}
            onChange={(e) => setSearchDescription(e.target.value)}
          />
        </Col>
      </Row>
      <Row className="mb-3">
        <Col md={6}>
          <div className="btn-group mb-6" role="group">
            <button type="button" className="btn btn-outline-secondary">
              Lost Items
            </button>
            <button type="button" className="btn btn-outline-secondary">
              Found Items
            </button>
            <button type="button" className="btn btn-outline-secondary">
              Recovered Items
            </button>
            <button type="button" className="btn btn-outline-secondary ms-2">
              All
            </button>
          </div>
        </Col>
      </Row>
      <div className="list-group">
        {currentEntries.map((item, index) => (
          <motion.div
            key={item.id}
            className="list-group-item d-flex align-items-start mb-3 bg-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => handleItemClick(item.id)}
            style={{ cursor: "pointer" }}
          >
            <img
              src={item.itemImage || "../images/noItem.png"}
              alt="Item Image"
              className="me-3"
              style={{ width: "100px", height: "100px", objectFit: "cover" }}
            />
            <div className="flex-grow-1">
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
                {item.itemStatus}: {item.itemTime} {item.itemDate}
              </h5>
              <p>Location: {item.itemLocation}</p>
            </div>
          </motion.div>
        ))}
      </div>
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
};

export default ItemsList;
