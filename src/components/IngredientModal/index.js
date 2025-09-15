import React from "react";
import { FaArrowLeft } from "react-icons/fa"; 
import "./index.css";

const IngredientModal = ({ dish, onClose }) => {
  if (!dish) return null;

  return (
    <div className="ingredient-modal">
      <div className="modal-header">
        <button className="back-btn" onClick={onClose}>
          <FaArrowLeft />
        </button>
        <h2 className="header-title">Ingredient list</h2>
      </div>
      <div className="dish-info">
        <div className="dish-text">
          <h3 className="dish-name">{dish.name}</h3>
          <p className="dish-desc">{dish.desc}</p>
        </div>
        <div className="dish-image">
          <img src={dish.image} alt={dish.name} />
        </div>
      </div>
      <div className="ingredients-section">
        <h4>Ingredients</h4>
        <p className="for-people">For 2 people</p>
        <ul className="ingredient-list">
          {dish.ingredients.map((ing, i) => (
            <li key={i} className="ingredient-item">
              <span>{ing.name}</span>
              <span className="qty">{ing.qty}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default IngredientModal;
