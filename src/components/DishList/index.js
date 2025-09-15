import React from "react";
import DishCard from "../DishCard";
import "./index.css";

const DishList = ({ dishes, addedSet, onToggleAdd, onShowIngredients }) => {
  if (dishes.length === 0) {
    return <div className="no-results">No dishes found</div>;
  }

  return (
    <div className="dish-list">
      {dishes.map((d) => (
        <DishCard
          key={d.id}
          dish={d}
          isAdded={addedSet.has(d.id)}
          onToggleAdd={onToggleAdd}
          onShowIngredients={onShowIngredients}
        />
      ))}
    </div>
  );
};

export default DishList;
