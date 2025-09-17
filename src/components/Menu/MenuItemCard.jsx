import React from "react";

const MenuItemCard = ({ imageUrl, name }) => (
  <div className="menu-item-card">
    <img
      src={imageUrl}
      alt={name}
      className="menu-item-image"
      loading="lazy"
    />
    <div className="menu-item-name">{name}</div>
    <button className="menu-item-btn">Añadir al Carrito</button>
  </div>
);

export default MenuItemCard;
