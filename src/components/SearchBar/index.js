import React from "react";
import { FaArrowLeft, FaSearch } from "react-icons/fa";
import "./index.css";

const SearchBar = ({ value, onChange, onBack }) => {
  return (
    <div className="search-bar">
      <button className="icon-btn" onClick={onBack} aria-label="back">
        <FaArrowLeft />
      </button>

      <div className="search-input-wrapper">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search dish for your party......"
          className="search-input"
        />
      </div>

      <button className="icon-btn" aria-hidden>
        <FaSearch />
      </button>
    </div>
  );
};

export default SearchBar;
