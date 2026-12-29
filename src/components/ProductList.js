import React from 'react';
import ProductCard from './ProductCard';

function ProductList() {

  const products = [
    {
      id: 1,
      name: 'Laptop',
      description: 'HP Laptop',
      price: 5000
    },
    {
      id: 2,
      name: 'Phone',
      description: 'Samsung Phone',
      price: 3000
    },
    {
      id: 3,
      name: 'Headphones',
      description: 'Bluetooth Headphones',
      price: 250
    }
  ];

  return (
    <div id="products">
      <h2>Our Products</h2>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          description={product.description}
          price={product.price}
        />
      ))}
    </div>
  );
}

export default ProductList;