import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-green-100 text-gray-700 mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 xl:px-32 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* LOGO & ABOUT */}
        <div>
          <img src={assets.logo} alt="GreenCart" className="w-36 mb-4" />
          <p className="text-sm leading-relaxed text-gray-600">
            We deliver fresh groceries and snacks straight to your door. Trusted by thousands, we aim to make your shopping experience simple and affordable.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="hover:text-green-600 cursor-pointer">Home</li>
            <li className="hover:text-green-600 cursor-pointer">Best Sellers</li>
            <li className="hover:text-green-600 cursor-pointer">Offers & Deals</li>
            <li className="hover:text-green-600 cursor-pointer">Contact Us</li>
            <li className="hover:text-green-600 cursor-pointer">FAQs</li>
          </ul>
        </div>

        {/* NEED HELP */}
        <div>
          <h3 className="font-semibold mb-4">Need help?</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="hover:text-green-600 cursor-pointer">Delivery Information</li>
            <li className="hover:text-green-600 cursor-pointer">Return & Refund Policy</li>
            <li className="hover:text-green-600 cursor-pointer">Payment Methods</li>
            <li className="hover:text-green-600 cursor-pointer">Track your Order</li>
            <li className="hover:text-green-600 cursor-pointer">Contact Us</li>
          </ul>
        </div>

        {/* FOLLOW US */}
        <div>
          <h3 className="font-semibold mb-4">Follow Us</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="hover:text-green-600 cursor-pointer">Instagram</li>
            <li className="hover:text-green-600 cursor-pointer">Twitter</li>
            <li className="hover:text-green-600 cursor-pointer">Facebook</li>
            <li className="hover:text-green-600 cursor-pointer">YouTube</li>
          </ul>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} GreenCart. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;