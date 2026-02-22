import React from "react";
import { assets, features } from "../assets/assets";

const BottomBanner = () => {
  return (
    <div className="relative mt-24 rounded-2xl overflow-hidden">
      
      {/* BANNER IMAGE */}
      <img
        src={assets.bottom_banner_image}
        alt="bottom banner"
        className="w-full h-[420px] object-cover hidden md:block"
      />
      <img
        src={assets.bottom_banner_image_sm}
        alt="bottom banner"
        className="w-full h-[420px] object-cover md:hidden"
      />

      {/* DARK / LIGHT OVERLAY FOR READABILITY */}
      {/*<div className="absolute inset-0 bg-gradient-to-l from-white/90 via-white/60 to-transparent"></div>*/}

      {/* CONTENT INSIDE IMAGE */}
      <div className="absolute inset-0 flex justify-end items-center px-6 md:px-16 lg:px-24 xl:px-32">
        <div className="max-w-md text-right">

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary leading-tight animate-fadeIn">
            Why We Are the Best Choice for Your Needs?
          </h2>

          <div className="mt-6 space-y-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3 justify-end animate-slideUp">
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="w-8 h-8"
                />
                <div className="text-right">
                  <p className="font-semibold text-gray-900 text-sm md:text-base">
                    {feature.title}
                  </p>
                  <p className="text-gray-600 text-xs md:text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BottomBanner;
