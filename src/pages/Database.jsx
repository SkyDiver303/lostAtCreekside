// src/components/BikesList.jsx
import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { motion } from 'framer-motion';
import { listenToBikes } from '../utils/database'; // Adjust path if needed
import { useNavigate } from 'react-router-dom';

const BikesList = () => {
  const [bikes, setBikes] = useState([]);
  const [searchDescription, setSearchDescription] = useState('');
  const [searchSerial, setSearchSerial] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const entriesPerPage = 2;
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = listenToBikes(setBikes);
    return () => unsubscribe();
  }, []);

  const filteredBikes = bikes.filter(bike => {
    const matchesDescription = bike.itemName.toLowerCase().includes(searchDescription.toLowerCase());
    const matchesSerial = bike.itemName.toLowerCase().includes(searchSerial.toLowerCase());
    return matchesDescription && matchesSerial;
  });

  // Pagination logic
  const indexOfLastEntry = currentPage * entriesPerPage;
  const indexOfFirstEntry = indexOfLastEntry - entriesPerPage;
  const currentEntries = filteredBikes.slice(indexOfFirstEntry, indexOfLastEntry);
  const totalPages = Math.ceil(filteredBikes.length / entriesPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleBikeClick = (bikeId) => {
    navigate(`/bike/${bikeId}`);
  };

  return (
    <div className="container mt-4">
      <h2>Search all registrations</h2>
      <div className="row mb-3">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Search descriptions"
            value={searchDescription}
            onChange={(e) => setSearchDescription(e.target.value)}
          />
        </div>
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Search for serial number"
            value={searchSerial}
            onChange={(e) => setSearchSerial(e.target.value)}
          />
        </div>
      </div>
      <div className="btn-group mb-4" role="group">
        <button type="button" className="btn btn-outline-secondary">Stolen in search area (547)</button>
        <button type="button" className="btn btn-outline-secondary">Stolen anywhere (10k+)</button>
        <button type="button" className="btn btn-outline-secondary">Not marked stolen (10k+)</button>
        <button type="button" className="btn btn-primary">All</button>
        <button type="button" className="btn btn-outline-secondary ms-2">For sale (269)</button>
      </div>
      <div className="list-group">
        {currentEntries.map((bike, index) => (
          <motion.div
            key={bike.id}
            className="list-group-item d-flex align-items-start mb-3 bg-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => handleBikeClick(bike.id)}
            style={{ cursor: 'pointer' }} // Indicate clickable area
          >
            <img
              src={bike.itemImage || '../images/temp.jpg'}
              alt="Bike"
              className="me-3"
              style={{ width: '100px', height: '100px', objectFit: 'cover' }}
            />
            <div className="flex-grow-1">
              <h5>{bike.itemName}</h5>
              <p>Serial: {bike.itemName}</p>
              <p>Primary colors: {bike.itemColor}</p>
            </div>
            <div className="text-end">
              <h5 className={bike.itemStatus === 'STOLEN' ? 'text-danger' : 'text-success'}>
                {bike.itemStatus}: {bike.itemTime}
              </h5>
              <p>Location: {bike.itemLocation}</p>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="d-flex justify-content-center mt-3">
        <button
          type="button"
          className="btn btn-secondary me-2"
          onClick={handlePrevPage}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span>Page {currentPage} of {totalPages}</span>
        <button
          type="button"
          className="btn btn-secondary ms-2"
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default BikesList;