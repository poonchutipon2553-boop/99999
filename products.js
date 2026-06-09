  import React from "react";
  import ProductCard from "./productCard";
  import products from "./products";

  const App = () => {
    return (
      <div>
        <h1>My Online Store Shop</h1>

        <h2>Show Products</h2>

        {products.map((prod) => (
          <ProductCard
            key={prod.id}
            name={prod.name}
            price={prod.price}
            category={prod.category}
            image={prod.image}
          />
        ))}
      </div>
    );
  };

  export default App;
