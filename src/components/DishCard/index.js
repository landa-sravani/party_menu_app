import React from "react";
import "./index.css";

const DishCard = ({ dish, isAdded, onToggleAdd, onShowIngredients }) => {
  return (
    <div className={`dish-card ${isAdded ? "added" : ""}`}>
      <div className="dish-left">
        <h4 className="dish-title">
          {dish.name}
          <span className={`veg-dot ${dish.type === "veg" ? "veg" : "nonveg"}`}></span>
        </h4>
        <p className="dish-desc">{dish.desc}</p>
        <div className="dish-actions">
          <button className="ingredient-btn" onClick={() => onShowIngredients(dish)}>
            Ingredient
          </button>
        </div>
      </div>

      <div className="dish-right">
        <img className="dish-image" src={dish.image} alt={dish.name} />
        <button
          className={`add-btn ${isAdded ? "remove" : "add"}`}
          onClick={() => onToggleAdd(dish.id)}
        >
          {isAdded ? "Remove" : "Add +"}
        </button>
      </div>
    </div>
  );
};

export default DishCard;
