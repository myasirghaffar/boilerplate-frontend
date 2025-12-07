import React from "react";
import { Link } from "react-router-dom";
import { FaDiscord, FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";
import { RiSendPlaneFill } from "react-icons/ri";
import { PiInstagramLogoFill } from "react-icons/pi";

const Footer = () => {
  return (
    <footer className="bg-[#060B27] border-t-[11px] border-[#343853] text-white relative overflow-hidden">
      <div className="relative z-10">
        {/* Top Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
            {/* Logo and Tagline */}
            <div className="flex-1">
              <h3 className="text-2xl font-outfit font-bold text-white mb-4">
                CyberAgency.
              </h3>
              <p className="text-white font-poppins text-sm max-w-lg leading-relaxed">
                Your trusted partner in cybersecurity solutions. We protect what matters most to your business with cutting-edge security services.
              </p>

              {/* Social Media Icons */}
              <div className="flex items-center space-x-6 mt-8">
                <Link
                  to="#"
                  className="text-white hover:text-[#14F195] transition-colors"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="w-6 h-6" />
                </Link>
                <Link
                  to="#"
                  className="text-white hover:text-[#14F195] transition-colors"
                  aria-label="Twitter"
                >
                  <FaTwitter className="w-6 h-6" />
                </Link>
                <Link
                  to="#"
                  className="text-white hover:text-[#14F195] transition-colors"
                  aria-label="GitHub"
                >
                  <FaGithub className="w-6 h-6" />
                </Link>
                <Link
                  to="#"
                  className="text-white hover:text-[#14F195] transition-colors"
                  aria-label="Discord"
                >
                  <FaDiscord className="w-6 h-6" />
                </Link>
              </div>
            </div>

            {/* Call to Action Button */}
            <div className="flex-shrink-0 flex md:self-end md:justify-end justify-center">
              <Link
                to="/contact"
                className="relative overflow-hidden rounded-full px-8 py-4 min-w-[180px] group"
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
                      CONTACT US
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div>
          <div className="max-w-7xl mx-auto px-4 border-t border-white/20 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Copyright */}
              <div className="text-white font-poppins font-medium text-sm">
                © 2025 CyberAgency. All rights reserved.
              </div>

              {/* Utility Links */}
              <div className="flex items-center justify-center gap-2 space-x-6 text-sm flex-wrap">
                <Link
                  to="/contact"
                  className="text-white hover:text-[#14F195] transition-colors font-poppins font-medium text-sm"
                >
                  Contact
                </Link>
                <Link
                  to="/about"
                  className="text-white hover:text-[#14F195] transition-colors font-poppins font-medium text-sm"
                >
                  About
                </Link>
                <Link
                  to="/services"
                  className="text-white hover:text-[#14F195] transition-colors font-poppins font-medium text-sm"
                >
                  Services
                </Link>
                <Link
                  to="/privacy"
                  className="text-white hover:text-[#14F195] transition-colors font-poppins font-medium text-sm"
                >
                  Privacy
                </Link>
                <Link
                  to="/terms"
                  className="text-white hover:text-[#14F195] transition-colors font-poppins font-medium text-sm"
                >
                  Terms
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

