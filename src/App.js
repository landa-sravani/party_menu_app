import React, { useMemo, useState } from "react";
import "./index.css";

import mockDishes from "./data/mockDishes";
import SearchBar from "./components/SearchBar";
import CategoryTabs from "./components/CategoryTabs";
import Filters from "./components/Filters";
import DishList from "./components/DishList";
import SummaryBar from "./components/SummaryBar";
import IngredientModal from "./components/IngredientModal";

function App() {
  const categoriesInit = [
    { id: "starter", name: "Starter", count: 0 },
    { id: "main", name: "Main Course", count: 0 },
    { id: "dessert", name: "Dessert", count: 0 },
    { id: "sides", name: "Sides", count: 0 },
  ];

  const [categories, setCategories] = useState(categoriesInit);
  const [activeCategory, setActiveCategory] = useState("main");
  const [search, setSearch] = useState("");
  const [veg, setVeg] = useState(true);
  const [nonVeg, setNonVeg] = useState(true);
  const [addedSet, setAddedSet] = useState(new Set());
  const [ingredientDish, setIngredientDish] = useState(null);

  
  const filtered = useMemo(() => {
    let list = mockDishes.filter((d) => d.category === activeCategory);

   
    if (veg && !nonVeg) list = list.filter((d) => d.type === "veg");
    if (!veg && nonVeg) list = list.filter((d) => d.type === "non-veg");
    if (!veg && !nonVeg) list = []; // nothing selected

   
    if (search && search.trim().length > 0) {
      const s = search.trim().toLowerCase();
      list = list.filter((d) => d.name.toLowerCase().includes(s));
    }

    return list;
  }, [activeCategory, veg, nonVeg, search]);

  
  React.useEffect(() => {
    const counts = {
      starter: 0,
      main: 0,
      dessert: 0,
      sides: 0,
    };
    for (const id of addedSet) {
      const item = mockDishes.find((d) => d.id === id);
      if (item) counts[item.category] = (counts[item.category] || 0) + 1;
    }
    setCategories((prev) =>
      prev.map((c) => ({ ...c, count: counts[c.id] || 0 }))
    );
  }, [addedSet]);

  const toggleAdd = (dishId) => {
    setAddedSet((prev) => {
      const next = new Set(prev);
      if (next.has(dishId)) next.delete(dishId);
      else next.add(dishId);
      return next;
    });
  };

  const openIngredients = (dish) => {
    setIngredientDish(dish);
  };

  const closeIngredients = () => setIngredientDish(null);

  const totalSelected = addedSet.size;

  const handleContinue = () => {
    alert(`Continue pressed. Total selected: ${totalSelected}`);
  };

  return (
    <div className="app-root">
      <SearchBar value={search} onChange={setSearch} onBack={() => {}} />

      <CategoryTabs
        categories={categories}
        active={activeCategory}
        onSelect={(id) => {
          setActiveCategory(id);
          setSearch("");
        }}
      />

      <div className="meta-row">
        <div className="selected-summary">
          <strong>{categories.find((c) => c.id === activeCategory)?.name}</strong>
          &nbsp;Selected ({categories.find((c) => c.id === activeCategory)?.count || 0})
        </div>
        <Filters veg={veg} nonVeg={nonVeg} setVeg={setVeg} setNonVeg={setNonVeg} />
      </div>

      <div className="content-area">
        <DishList
          dishes={filtered}
          addedSet={addedSet}
          onToggleAdd={toggleAdd}
          onShowIngredients={openIngredients}
        />
      </div>

      <SummaryBar total={totalSelected} onContinue={handleContinue} />

      <IngredientModal dish={ingredientDish} onClose={closeIngredients} />
    </div>
  );
}

export default App;
