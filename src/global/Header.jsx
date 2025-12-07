import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="relative z-50 mb-[-7.5rem]">
      {/* Navigation Bar Container */}
      <div className="relative flex justify-center py-6">
        {/* Frosted Glass Navigation Bar */}
        <div
          className="backdrop-blur-md rounded-full px-8 py-2 max-w-6xl w-full"
          style={{
            border: "1px solid #FFFFFF36",
            boxShadow:
              "0px 4px 4px 0px #FFFFFF26 inset, 0px 0px 16px 0px #FFFFFF0D inset",
            background: "#FFFFFF1A",
          }}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="text-xl font-outfit font-bold text-white hover:opacity-80 transition-opacity">
                CyberAgency.
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8 pl-32">
              <Link
                to="/"
                className={`font-poppins font-medium text-lg hover:scale-105 transition-transform ${
                  isActive("/")
                    ? "bg-gradient-to-r from-[#9945FF] to-[#14F195] bg-clip-text text-transparent"
                    : "text-white/80 font-medium hover:text-white transition-colors"
                }`}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={`font-poppins font-medium hover:scale-105 transition-transform ${
                  isActive("/about")
                    ? "bg-gradient-to-r from-[#9945FF] to-[#14F195] bg-clip-text text-transparent font-semibold text-lg"
                    : "text-white/80 hover:text-white transition-colors"
                }`}
              >
                About
              </Link>
              <Link
                to="/services"
                className={`font-poppins font-medium hover:scale-105 transition-transform ${
                  isActive("/services")
                    ? "bg-gradient-to-r from-[#9945FF] to-[#14F195] bg-clip-text text-transparent font-semibold text-lg"
                    : "text-white/80 hover:text-white transition-colors"
                }`}
              >
                Services
              </Link>
              <Link
                to="/contact"
                className={`font-poppins font-medium hover:scale-105 transition-transform ${
                  isActive("/contact")
                    ? "bg-gradient-to-r from-[#9945FF] to-[#14F195] bg-clip-text text-transparent font-semibold text-lg"
                    : "text-white/80 hover:text-white transition-colors"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Action Buttons */}
            <div className="hidden lg:flex items-center space-x-5">
              {/* CTA Button */}
              <Link
                to="/contact"
                className="relative overflow-hidden rounded-full px-8 py-3 min-w-[160px] group"
              >
                {/* Gradient Border */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#9945FF] to-[#14F195] p-[1px]">
                  {/* Inner Background */}
                  <div
                    className="w-full h-full px-6 py-3 rounded-full flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(90deg, rgb(87, 63, 116) 0%, rgb(43, 119, 87) 100%)",
                    }}
                  >
                    {/* Text Section */}
                    <span
                      className="text-sm font-bold tracking-wide text-white text-center"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      GET STARTED
                    </span>
                  </div>
                </div>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={toggleMenu} className="lg:hidden text-white p-2">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-4 right-4 mt-2 bg-[#1A1A2E]/95 backdrop-blur-sm border border-white/10 rounded-2xl">
            <div className="px-6 py-6 space-y-4">
              <Link
                to="/"
                className={`block font-poppins py-2 ${
                  isActive("/")
                    ? "bg-gradient-to-r from-[#9945FF] to-[#14F195] bg-clip-text text-transparent font-semibold text-lg"
                    : "text-white/80 font-medium hover:text-white"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={`block font-poppins py-2 ${
                  isActive("/about")
                    ? "bg-gradient-to-r from-[#9945FF] to-[#14F195] bg-clip-text text-transparent font-semibold text-lg"
                    : "text-white/80 font-medium hover:text-white"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                to="/services"
                className={`block font-poppins py-2 ${
                  isActive("/services")
                    ? "bg-gradient-to-r from-[#9945FF] to-[#14F195] bg-clip-text text-transparent font-semibold text-lg"
                    : "text-white/80 font-medium hover:text-white"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </Link>
              <Link
                to="/contact"
                className={`block font-poppins py-2 ${
                  isActive("/contact")
                    ? "bg-gradient-to-r from-[#9945FF] to-[#14F195] bg-clip-text text-transparent font-semibold text-lg"
                    : "text-white/80 font-medium hover:text-white"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <div className="pt-4">
                <Link
                  to="/contact"
                  className="block bg-gradient-to-r from-[#9945FF] to-[#14F195] text-white px-6 py-3 rounded-full font-outfit font-semibold text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  GET STARTED
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

