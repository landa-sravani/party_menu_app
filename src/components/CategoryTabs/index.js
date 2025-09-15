import React from "react";
import "./index.css";

const CategoryTabs = ({ categories, active, onSelect }) => {
  return (
    <div className="category-tabs-wrapper">
      <div className="category-tabs">
        {categories.map((c) => {
          const isActive = c.id === active;
          return (
            <button
              key={c.id}
              className={`tab ${isActive ? "active" : ""}`}
              onClick={() => onSelect(c.id)}
            >
              <span className="tab-title">{c.name}</span>
              <span className={`tab-badge ${c.count > 0 ? "has" : ""}`}>
                {c.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryTabs;
