import React from "react";

const ProductCard = ({ name, price, category, image }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        margin: "10px",
        width: "220px",
      }}
    >
      <img src={image} alt={name} width="200" />

      <h3>{name}</h3>

      <p>ราคา: {price} บาท</p>

      <p>หมวดหมู่: {category}</p>
    </div>
  );
};

export default ProductCard;
