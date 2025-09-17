import React, { useState } from "react";
import MenuItemCard from "./MenuItemCard";
import "./InteractiveMenu.css";

// Datos de ejemplo agrupados por categoría
const menuData = [
  {
    category: "HAPPY HOUR",
    items: [
      { id: 1, name: "Mini Sliders", imageUrl: "/images/sliders.jpg" },
      { id: 2, name: "Bruschetta", imageUrl: "/images/bruschetta.jpg" },
    ],
  },
  {
    category: "SNACKS",
    items: [
      { id: 3, name: "Truffle Fries", imageUrl: "/images/fries.jpg" },
      { id: 4, name: "Stuffed Olives", imageUrl: "/images/olives.jpg" },
    ],
  },
  {
    category: "BURGERS & SANDWICHES",
    items: [
      { id: 5, name: "Classic Burger", imageUrl: "/images/burger.jpg" },
      { id: 6, name: "Chicken Club", imageUrl: "/images/club.jpg" },
    ],
  },
];

const categories = menuData.map((cat) => cat.category);

const InteractiveMenu = () => {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const currentItems = menuData.find((cat) => cat.category === activeCategory)?.items || [];

  return (
    <section className="interactive-menu-section">
      <div className="interactive-menu-layout">
        {/* Navegación de categorías */}
        <nav className="menu-categories">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-btn${cat === activeCategory ? " active" : ""}`}
              onClick={() => setActiveCategory(cat)}
              type="button"
            >
              {cat}
            </button>
          ))}
        </nav>
        {/* Grid de platos */}
        <div className="menu-items-grid">
          {currentItems.map((item) => (
            <MenuItemCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default InteractiveMenu;
