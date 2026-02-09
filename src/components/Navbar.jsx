
import React from "react";
import { NavLink, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import LogoutButton from "./LogoutButton";

const Navbar = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.cart);

  const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex items-center">

      {/* Logo */}
      <NavLink to="/" className="text-2xl font-bold text-purple-600">
        Shopper Stop
      </NavLink>

      {/* Spacer */}
      <div className="flex-1" />

      {/* ===== MENUS ===== */}
      <div className="hidden md:flex items-center gap-6 mr-6">
        <NavLink to="/" className="text-gray-700 hover:text-purple-600 font-medium">
          Home
        </NavLink>

        <NavLink to="/products" className="text-gray-700 hover:text-purple-600 font-medium">
          Products
        </NavLink>

        <NavLink to="/categories" className="text-gray-700 hover:text-purple-600 font-medium">
          Categories
        </NavLink>

        <NavLink to="/about" className="text-gray-700 hover:text-purple-600 font-medium">
          About
        </NavLink>

        <NavLink to="/contact" className="text-gray-700 hover:text-purple-600 font-medium">
          Contact
        </NavLink>

        {/* Only hide when NOT authenticated */}
        {isAuthenticated && (<>
          <NavLink to="/checkout" className="text-gray-700 hover:text-purple-600 font-medium">
            Checkout
          </NavLink>
          <NavLink to="/orders" className="text-gray-700 hover:text-purple-600 font-medium">
            Order
          </NavLink>
        </>
        )}
      </div>
      <div className="flex items-center gap-4">

        {isAuthenticated && (
          <Link to="/cart" className="relative text-xl">
            🛒
            {totalQty > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
                {totalQty}
              </span>
            )}
          </Link>
        )}


        {!isAuthenticated ? (
          <>
            <NavLink
              to="/login"
              className="text-gray-700 hover:text-purple-600 font-medium"
            >
              Login
            </NavLink>

            <NavLink
              to="/register"
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
            >
              Register
            </NavLink>
          </>
        ) : (
          <>
            <span className="text-gray-700 font-medium">
              Hi, {user?.displayName}
            </span>
            <LogoutButton />
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

