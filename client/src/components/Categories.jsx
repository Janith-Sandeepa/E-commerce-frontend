import React from 'react';
import { categories } from '../assets/assets.js';
import { useAppContext } from '../context/AppContext.jsx';

const Categories = () => {
  const { navigate } = useAppContext();

  return (
    <section className="mt-16">
      <p className="text-2xl md:text-3xl font-medium animate-fadeIn">
        Categories
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 mt-6 gap-6">
        {categories.map((category, index) => (
          <div
            key={index}
            className="group cursor-pointer py-5 px-3 gap-2 rounded-lg flex flex-col justify-center items-center
                       transition transform hover:scale-105 hover:shadow-lg
                       animate-slideUp"
            style={{ backgroundColor: category.bgColor }}
            onClick={() => {
              navigate(`/products/${category.path.toLowerCase()}`);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <img
              src={category.image}
              alt={category.text}
              loading="lazy"
              className="transition-transform duration-300 group-hover:scale-110 max-w-28"
            />

            <p className="text-sm font-medium mt-2">
              {category.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;

