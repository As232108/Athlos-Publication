import { motion } from "framer-motion";
import React from "react";

export default function Footer() {
  return (
    <div className=" ">
      <motion.footer
        className="bg-gradient-to-r from-[#e0f7fa] via-[#f1f8e9] to-[#fff8e1] shadow-lgtext-white py-2 px-4 flex flex-col sm:flex-row justify-between items-center mt-20 shadow-lg"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <motion.div
          className="text-m font-extrabold px-3 py-2 tracking-wide  
          :scale-110 transition-transform duration-300 cursor-pointer"
          whileHover={{ rotate: 2 }}
        >
          🌐 Multidisciplinary
        </motion.div>

        <motion.div
          className="text-m font-extrabold px-3 py-2 tracking-wide hover:text-blue-300 transition-all duration-300 cursor-pointer"
          whileHover={{ scale: 1.1 }}
        >
          🚀 Website

        </motion.div>
      </motion.footer>

      <div className="flex justify-between items-center px-10 py-4  shadow-md rounded-lg">
        {/* Left Text */}
        <div>
          <h1 className="text-xl font-extrabold text-blue-800 tracking-wide hover:text-green-700 hover:scale-105 transition-all duration-300 cursor-pointer">
            1. Global Journal of Sport Science, Physical Education, Yoga, Physical And Life Sciences
          </h1>
        </div>

        {/* Right Text */}
        <div>
          <h1 className="text-xl font-extrabold text-blue-800 hover:text-green-600 hover:scale-110 transition-all duration-300 cursor-pointer">
            Upcoming Link
          </h1>
        </div>
      </div>

      

    </div>
  );
}
