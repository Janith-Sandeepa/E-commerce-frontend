import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets.js";

const MainBanner = () => {
  return (
    <section
      className="relative overflow-hidden"
      aria-label="Main promotional banner for grocery delivery"
    >
      {/* Desktop banner (LCP optimized) */}
      <img
        src={assets.main_banner_bg}
        alt="Fresh groceries delivered fast to your doorstep"
        className="w-full hidden md:block"
        loading="eager"
        fetchPriority="high"
      />

      {/* Mobile banner */}
      <img
        src={assets.main_banner_bg_sm}
        alt="Online grocery shopping banner"
        className="w-full md:hidden"
        loading="eager"
      />

      {/* Overlay content */}
      <div className="absolute inset-0 flex flex-col justify-center items-center md:items-start h-full px-6 md:px-16 lg:px-24 xl:px-32 ">
        {/* SEO-friendly H1 */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center md:text-left max-w-80 lg:max-w-105 leading-tight lg:leading-15 animate-fadeIn">
          Fresh Groceries Delivered Fast & Safely
        </h1>

        {/* CTA Buttons */}
        <div className="flex items-center mt-6 font-medium gap-4 animate-slideUp">
          {/* Primary CTA */}
          <NavLink
            to="/products"
            aria-label="Shop fresh grocery products online"
            className={({ isActive }) =>
              `group flex items-center gap-2 px-7 md:px-9 py-3 rounded transition
               ${
                 isActive
                   ? "bg-primary-dull text-white"
                   : "bg-primary hover:bg-primary-dull text-white"
               }`
            }
          >
            Shop Now
            <img
              src={assets.white_arrow_icon}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="md:hidden transition group-hover:translate-x-1"
            />
          </NavLink>

          {/* Secondary CTA */}
          <NavLink
            to="/products"
            aria-label="Explore grocery offers and deals"
            className={({ isActive }) =>
              `group hidden md:flex items-center gap-2 px-9 py-3 transition
               ${
                 isActive
                   ? "text-primary font-semibold"
                   : " hover:text-primary"
               }`
            }
          >
            Explore Deals
            <img
              src={assets.black_arrow_icon}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="transition group-hover:translate-x-1"
            />
          </NavLink>
        </div>
      </div>
    </section>
  );
};

export default MainBanner;
