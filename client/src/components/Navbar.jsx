import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { assets } from '../assets/assets.js';
import { useAppContext } from '../context/AppContext.jsx';

const Navbar = () => {
  
  const [open, setOpen] = useState(false);

  const { user, setUser, setShowUserLogin, navigate } = useAppContext();
  const [openProfile, setOpenProfile] = useState(false);

  const logout = () => {
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">

      {/* Logo */}
      <NavLink to="/" onClick={()=>setOpen(false)}>
        <img src={assets.logo} alt="GreenCart Logo" className="w-32 md:w-40 lg:w-48" />
      </NavLink>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-8">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/product">All Product</NavLink>
        <NavLink to="/contact">Contact</NavLink>

        {/* Search */}
        <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
          <input
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
            type="text"
            placeholder="Search products"
          />
          <img src={assets.search_icon} alt="Search" className="w-4 h-4" />
        </div>

        {/* Cart */}
        <div onClick={()=> navigate("/cart")} className="relative cursor-pointer">
          <img src={assets.nav_cart_icon} alt="Cart" className="w-6 opacity-80" />
          <span className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[18px] h-[18px] flex items-center justify-center rounded-full">
            1
          </span>
        </div>

        {/* Login / Logout */}
        {!user ? (
          <button
            onClick={() => setShowUserLogin(true)}
            className="cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dull transition text-white rounded-full"
          >
            Login
          </button>
        
        ) : (
      <div className="relative z-50">
        <img
          src={assets.profile_icon}
          alt="Profile"
          onClick={() => setOpenProfile(!openProfile)}
          className="w-8 h-8 rounded-full cursor-pointer"
        />

        {openProfile && (
          <ul className="absolute top-10 right-0 bg-white shadow border border-gray-200 py-2 w-32 rounded-md text-sm z-50">
            <li
              onClick={() => {
                navigate('/my-orders');
                setOpenProfile(false);
              }}
              className="p-1.5 pl-3 hover:bg-primary/10 cursor-pointer"
            >
              My Orders
            </li>
            <li
              onClick={() => {
                logout();
                setOpenProfile(false);
              }}
              className="p-1.5 pl-3 hover:bg-primary/10 cursor-pointer"
            >
              Logout
            </li>
          </ul>
        )}
      </div>

        )}
      </div>

      {/* Mobile Menu Toggle */}
      <button onClick={() => setOpen(!open)} className="sm:hidden">
        <img src={assets.menu_icon} alt="Menu" className="w-6 h-6" />
      </button>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex flex-col gap-3 px-5 text-sm md:hidden">
          <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/product" onClick={() => setOpen(false)}>All Product</NavLink>
          {user && (
            <NavLink to="/orders" onClick={() => setOpen(false)}>My Orders</NavLink>
          )}
          <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>

          {!user ? (
            <button
              onClick={() => {
                setOpen(false);
                setShowUserLogin(true);
              }}
              className="cursor-pointer px-6 py-2 mt-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm"
            >
              Login
            </button>
          ) : (
            <button
              onClick={logout}
              className="cursor-pointer px-6 py-2 mt-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
