import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaBars, FaTimes, FaSun, FaMoon } from "react-icons/fa";
import ThemeToggle from "./TheameToggle";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Toggle theme
  const toggleDarkMode = () => {
    const root = document.documentElement;
    if (!darkMode) {
      root.classList.add('dark');
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove('dark');
      localStorage.setItem("theme", "light");
    }
    setDarkMode(!darkMode);
  };

  // Load theme on first render
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Journal", path: "/journal" },
    { name: "Payment", path: "/payment" },
    { name: "Contact", path: "/contact" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120 } },
    hover: {
      scale: 1.15,
      color: "#1e88e5",
      textShadow: "0px 0px 8px rgba(66,165,245,0.6)",
      transition: { type: "spring", stiffness: 200 },
    },
  };

  return (
    <nav className="bg-[#0d1b2a] dark:bg-white shadow-lg fixed top-0 left-0 w-full z-50 backdrop-blur-md border-b border-[#e0e0e0]/60">
      <div className="flex justify-between items-center px-6 py-3 max-w-7xl mx-auto">
        {/* Logo */}
        <motion.h1
          className="text-2xl font-extrabold text-gray-100 dark:text-gray-900 flex items-center gap-2"
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <img
            src="https://res.cloudinary.com/dxasn1iad/image/upload/v1760630552/logo_cvndsy.jpg"
            alt="logo"
            className="w-24 h-16 object-contain drop-shadow-md hover:scale-110 transition-transform duration-300"
          />
        </motion.h1>

        {/* Desktop Menu */}
        <motion.div
          className="hidden md:flex space-x-8 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {menuItems.map((item, index) => (
            <motion.div key={index} variants={itemVariants} whileHover="hover">
              <Link
                to={item.path}
                className="relative text-gray-100 dark:text-gray-800 font-semibold tracking-wide group"
              >
                {item.name}
                <motion.span
                  className="absolute left-0 bottom-[-6px] h-[2px] bg-gradient-to-r from-[#42a5f5] to-[#66bb6a]"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            </motion.div>
          ))}

          {/* Theme Toggle Button */}
          <motion.button
            onClick={toggleDarkMode}
            className="text-white dark:text-gray-800 hover:text-yellow-300 transition-colors duration-300"
            whileHover={{ scale: 1.2 }}
            title="Toggle Theme"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </motion.button>
        </motion.div>

        {/* WhatsApp Button */}
        <motion.a
          href="https://wa.me/"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-gradient-to-r from-[#43a047] to-[#2e7d32] hover:from-[#388e3c] hover:to-[#1b5e20] text-white px-5 py-2.5 rounded-full shadow-md transition-all duration-300 hover:shadow-lg"
          whileHover={{ scale: 1.08 }}
        >
          <FaWhatsapp className="text-lg" />
          <span className="font-medium">WhatsApp</span>
        </motion.a>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-gray-200 dark:text-gray-800 text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 120 }}
          className="md:hidden bg-gradient-to-b from-[#f1f8e9] to-[#fffde7] shadow-md py-5 space-y-4 flex flex-col items-center rounded-b-2xl border-t border-[#cfd8dc]/40"
        >
          {menuItems.map((item, index) => (
            <motion.div key={index} whileHover={{ scale: 1.1 }}>
              <Link
                to={item.path}
                className="text-gray-800 font-semibold hover:text-[#43a047] transition-all duration-300"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            </motion.div>
          ))}

          {/* Theme toggle for mobile */}
          <motion.button
            onClick={() => {
              toggleDarkMode();
              setIsOpen(false);
            }}
            className="text-black dark:text-gray-800 hover:text-yellow-500 transition duration-300"
            whileHover={{ scale: 1.2 }}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </motion.button>

          <motion.a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-gradient-to-r from-[#43a047] to-[#2e7d32] hover:from-[#388e3c] hover:to-[#1b5e20] text-white px-5 py-2 rounded-full shadow-md transition-all duration-300 hover:shadow-lg"
            whileHover={{ scale: 1.05 }}
          >
            <FaWhatsapp />
            WhatsApp
          </motion.a>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
