// src/components/Hero.jsx
import React from 'react';
import { motion } from 'framer-motion';
import pharmacistImage from '../assets/pharmacist.jpg'; // Replace with your image path

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 bg-gradient-to-br from-blue-100 via-white to-teal-50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center justify-between">

        {/* Left Content */}
        <motion.div
          className="md:w-1/2 text-center md:text-left mt-10 md:mt-0"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          <motion.h1
            className="text-5xl md:text-6xl font-extrabold leading-tight text-blue-900 tracking-tight"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.9 }}
          >
            Caring for <br />
            <span className="text-teal-600">Your Health</span>
          </motion.h1>

          <motion.p
            className="mt-6 text-lg md:text-xl text-gray-700 max-w-md mx-auto md:mx-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.9 }}
          >
            Discover quality medicines, personal care, and pet products — all at one place. Trusted by hundreds in Barwani.
          </motion.p>

          <motion.div
            className="mt-8 flex justify-center md:justify-start space-x-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <button className="px-6 py-3 bg-blue-900 text-white rounded-full text-lg font-semibold hover:bg-blue-800 transition">
              Shop Now
            </button>
            <button className="px-6 py-3 border-2 border-blue-900 text-blue-900 rounded-full text-lg font-semibold hover:bg-blue-900 hover:text-white transition">
              Learn More
            </button>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          className="md:w-1/2 flex justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <img
            src={pharmacistImage}
            alt="Pharmacist"
            className="w-full max-w-xs md:max-w-sm h-auto object-contain" // ⬅️ smaller, simpler image
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
