// src/components/AutocompleteInput.jsx
import React, { useState, useEffect, useRef } from "react";

const AutocompleteInput = ({
  placeholder,
  value,
  onChange,
  suggestions = [], // array of strings (e.g. item names)
  onSelect, // called when user selects a suggestion
}) => {
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (value.trim() === "") {
      setFilteredSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    const lowerValue = value.toLowerCase();
    const matches = suggestions
      .filter((suggestion) =>
        suggestion.toLowerCase().includes(lowerValue)
      )
      .slice(0, 8); // limit to 8 suggestions

    setFilteredSuggestions(matches);
    setShowSuggestions(matches.length > 0);
    setActiveSuggestionIndex(-1);
  }, [value, suggestions]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        inputRef.current &&
        !inputRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = (e) => {
    if (!showSuggestions) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveSuggestionIndex((prev) =>
        prev < filteredSuggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveSuggestionIndex((prev) => (prev > 0 ? prev - 1 : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeSuggestionIndex >= 0) {
        selectSuggestion(filteredSuggestions[activeSuggestionIndex]);
      }
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  };

  const selectSuggestion = (suggestion) => {
    onChange(suggestion);
    onSelect?.(suggestion);
    setShowSuggestions(false);
  };

  const highlightMatch = (text, query) => {
    if (!query) return text;
    const parts = text.split(new RegExp(`(${query})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <strong key={i}>{part}</strong>
      ) : (
        part
      )
    );
  };

  return (
    <div className="position-relative">
      <input
        ref={inputRef}
        type="text"
        className="form-control"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => value && filteredSuggestions.length > 0 && setShowSuggestions(true)}
        onKeyDown={handleKeyDown}
      />

      {showSuggestions && (
        <div
          ref={dropdownRef}
          className="position-absolute w-100 bg-white border rounded-bottom shadow-sm mt-1"
          style={{ top: "100%", zIndex: 1000, maxHeight: "300px", overflowY: "auto" }}
        >
          {filteredSuggestions.map((suggestion, index) => (
            <div
              key={suggestion}
              className={`px-3 py-2 cursor-pointer ${
                index === activeSuggestionIndex ? "bg-primary text-white" : "hover-bg-light"
              }`}
              onMouseDown={(e) => e.preventDefault()} // prevent input blur
              onClick={() => selectSuggestion(suggestion)}
            >
              {highlightMatch(suggestion, value)}
            </div>
          ))}
          {filteredSuggestions.length === 0 && (
            <div className="px-3 py-2 text-muted">No matches found</div>
          )}
        </div>
      )}
    </div>
  );
};

export default AutocompleteInput;