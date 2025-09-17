// 📁 src/components/Header.jsx
import React, { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { FaUserCircle } from "react-icons/fa";
import logo from "../assets/logo.png";
import UserContext from "../UserContext.jsx";

const Header = () => {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === "/";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

      const profileImageUrl =
  user?.profileImage && !user.profileImage.startsWith("http")
    ? `http://localhost:8000/assets/profileImage/${user.profileImage}`
    : user?.profileImage;


  return (
    <header className="bg-white shadow-sm fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-4">
        {/* Logo and Title */}
        <div className="flex items-center space-x-2">
          <img src={logo} alt="Logo" className="h-10 w-10 rounded shadow-md" />
          <span className="text-xl font-bold text-blue-900 leading-tight">
            Health Care <br /> Pharmacy
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex space-x-6 items-center">
          {isHome ? (
            <>
              <a href="#home" className="text-gray-700 hover:text-blue-700 font-medium">Home</a>
              <a href="#services" className="text-gray-700 hover:text-blue-700 font-medium">Services</a>
              <a href="#about" className="text-gray-700 hover:text-blue-700 font-medium">About Us</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-700 font-medium">Contact Us</a>
            </>
          ) : (
            <Link to="/" className="text-gray-700 hover:text-blue-700 font-medium">Home</Link>
          )}
          <Link to="/pharmacy" className="text-gray-700 hover:text-blue-700 font-medium">Pharmacy</Link>
          <Link to="/users" className="text-gray-700 hover:text-blue-700 font-medium">Users</Link>
        </nav>

        {/* Profile / Auth */}
        <div className="flex items-center space-x-4">
          <div className="border border-gray-300 px-3 py-1 rounded-md text-sm font-semibold text-blue-900 hover:bg-gray-100 cursor-pointer">
            EN
          </div>

          {user ? (
            <Menu as="div" className="relative">
              <Menu.Button className="flex items-center space-x-2 focus:outline-none">
               {profileImageUrl ? (
  <img
    src={profileImageUrl}
    alt="Profile"
    className="w-10 h-10 rounded-full object-cover border-2 border-blue-600 shadow"
  />
) : (
  <FaUserCircle className="text-3xl text-blue-700" />
)}

                <span className="text-sm text-blue-900 font-medium">
                  Hi, {user.userName?.split(" ")[0]}
                </span>
                <ChevronDownIcon className="w-4 h-4 text-gray-600" />
              </Menu.Button>
              <Menu.Items className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-md py-2 z-50 border border-gray-200">
                <Menu.Item>
                  {({ active }) => (
                    <Link to="/user/profile" className={`block px-4 py-2 text-sm ${active ? "bg-blue-100 text-blue-900" : "text-gray-700"}`}>
                      Profile
                    </Link>
                  )}
                </Menu.Item>
                <Menu.Item>
                  {({ active }) => (
                    <Link to="/user/edit-profile" className={`block px-4 py-2 text-sm ${active ? "bg-blue-100 text-blue-900" : "text-gray-700"}`}>
                      Edit Profile
                    </Link>
                  )}
                </Menu.Item>
                <Menu.Item>
                  {({ active }) => (
                    <Link to="/user/change-password" className={`block px-4 py-2 text-sm ${active ? "bg-blue-100 text-blue-900" : "text-gray-700"}`}>
                      Change Password
                    </Link>
                  )}
                </Menu.Item>
                <Menu.Item>
                  {({ active }) => (
                    <button
                      onClick={handleLogout}
                      className={`w-full text-left px-4 py-2 text-sm ${
                        active ? "bg-red-100 text-red-700" : "text-red-600"
                      }`}
                    >
                      Logout
                    </button>
                  )}
                </Menu.Item>
              </Menu.Items>
            </Menu>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-1 rounded-full text-sm font-semibold border border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white transition"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-1 rounded-full text-sm font-semibold bg-blue-700 text-white hover:bg-blue-800 transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
