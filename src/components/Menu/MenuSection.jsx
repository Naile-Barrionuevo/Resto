import React from "react";
import MenuItemCard from "../MenuItemCard";
import "./Menu.css";

// Datos de ejemplo
const menuItems = [
  {
    id: 1,
    name: "Classic Burger",
    imageUrl: "/images/burger.jpg",
    price: 12,
  },
  {
    id: 2,
    name: "Sunrise Scramble",
    imageUrl: "/images/scramble.jpg",
    price: 10,
  },
  {
    id: 3,
    name: "Avocado Toast",
    imageUrl: "/images/avocado-toast.jpg",
    price: 9,
  },
  {
    id: 4,
    name: "French Toast",
    imageUrl: "/images/french-toast.jpg",
    price: 11,
  },
  {
    id: 5,
    name: "Caesar Salad",
    imageUrl: "/images/caesar-salad.jpg",
    price: 8,
  },
  {
    id: 6,
    name: "Berry Pancakes",
    imageUrl: "/images/pancakes.jpg",
    price: 10,
  },
];

const MenuSection = () => (
  <section className="menu-section">
    <hr className="menu-divider" />
    <h2 className="menu-title">CULINARY DELIGHTS</h2>
    <div className="menu-grid">
      {menuItems.map((item) => (
        <MenuItemCard key={item.id} {...item} />
      ))}
    </div>
    <hr className="menu-divider" />
  </section>
);

export default MenuSection;
