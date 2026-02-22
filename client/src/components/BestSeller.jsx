import React from "react";
import ProductCard from "./ProductCard";
import { useAppContext } from "../context/AppContext";

const BestSeller = () => {
  const { products } = useAppContext();

  // Guard clause: if no products or empty array, render nothing
  if (!products || products.length === 0) {
    return null;
  }

  // Filter only in-stock products and take the first 5
  const bestSellers = products
    .filter((product) => product.inStock === true)
    .slice(0, 5);

  return (
    <div className="mt-16">
      <p className="text-2xl md:text-3xl font-medium mb-6">Best Seller</p>

      <div className="flex gap-6 overflow-x-auto pb-4">
        {bestSellers.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default BestSeller;