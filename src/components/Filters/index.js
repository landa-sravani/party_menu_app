import React from "react";
import "./index.css";

const Filters = ({ veg, nonVeg, setVeg, setNonVeg }) => {
  return (
    <div className="filters">
      <label className={`filter-btn ${veg ? "on" : ""}`}>
        <input
          type="checkbox"
          checked={veg}
          onChange={(e) => setVeg(e.target.checked)}
        />
        Veg
      </label>

      <label className={`filter-btn ${nonVeg ? "on" : ""}`}>
        <input
          type="checkbox"
          checked={nonVeg}
          onChange={(e) => setNonVeg(e.target.checked)}
        />
        Non-Veg
      </label>
    </div>
  );
};

export default Filters;
