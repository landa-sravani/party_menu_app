import React from "react";
import "./index.css";

const SummaryBar = ({ total, onContinue }) => {
  return (
    <div className="summary-bar">
      <div className="summary-left">Total Dish Selected {total}</div>
      <button className="continue-btn" onClick={onContinue}>
        Continue
      </button>
    </div>
  );
};

export default SummaryBar;
