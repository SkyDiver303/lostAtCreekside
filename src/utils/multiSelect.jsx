// src/components/MultiSelectDropdown.jsx
import React, { useState, useRef, useEffect } from "react";

const MultiSelectDropdown = ({
  options = [],
  selected = [],
  onChange,
  placeholder = "Select options...",
  label,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (option) => {
    if (selected.includes(option)) {
      onChange(selected.filter((item) => item !== option));
    } else {
      onChange([...selected, option]);
    }
  };

  const removeTag = (option, e) => {
    e.stopPropagation();
    onChange(selected.filter((item) => item !== option));
  };

  const clearAll = (e) => {
    e.stopPropagation();
    onChange([]);
  };

  return (
    <div className="multi-select-wrapper" ref={dropdownRef}>
      {label && <label className="form-label">{label}</label>}

      <div
        className="form-control d-flex align-items-center flex-wrap gap-2"
        style={{
          minHeight: "38px",
          cursor: "pointer",
          backgroundColor: "white",
          padding: "0.375rem 0.75rem",
        }}
        onClick={() => setIsOpen(!isOpen)}
      >
        {selected.length === 0 ? (
          <span className="text-muted">{placeholder}</span>
        ) : (
          selected.map((opt) => (
            <span
              key={opt}
              className="badge bg-primary rounded-pill d-flex align-items-center"
              style={{ fontSize: "0.85em", padding: "0.35em 0.65em" }}
            >
              {opt}
              <button
                type="button"
                className="btn-close btn-close-white ms-2"
                style={{ fontSize: "0.7em" }}
                onClick={(e) => removeTag(opt, e)}
                aria-label="Remove"
              />
            </span>
          ))
        )}
        <span className="ms-auto">
          <i className={`bi ${isOpen ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
        </span>
      </div>

      {isOpen && (
        <div
          className="border rounded mt-1 shadow-sm bg-white"
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            zIndex: 1050,
            maxHeight: "250px",
            overflowY: "auto",
          }}
        >
 {options.map((opt) => (
  <label
    key={opt.value}
    className="d-block px-3 py-2 hover-bg-light"
    style={{ cursor: "pointer" }}
    onMouseDown={(e) => e.preventDefault()}
  >
    <input
      type="checkbox"
      className="form-check-input me-2"
      checked={selected.includes(opt.value)}
      onChange={() => toggleOption(opt.value)}
    />
    <span className="fw-bold me-2">{opt.category}:</span>
    {opt.label}
  </label>
))}
          {selected.length > 0 && (
            <>
              <hr className="my-1" />
              <div className="px-3 py-2">
                <button
                  className="btn btn-sm btn-outline-danger w-100"
                  onClick={clearAll}
                >
                  Clear All
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default MultiSelectDropdown;