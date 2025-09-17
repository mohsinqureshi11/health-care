import React from 'react';
import { FaCalendarAlt, FaPills, FaHeart, FaUserTie } from 'react-icons/fa';
import { motion } from 'framer-motion';
import pharmacistImage from '../assets/pharmacist-about.png'; // Use your own path

const highlights = [
  {
    icon: <FaCalendarAlt className="text-green-600 text-xl" />,
    title: 'Experience',
    description: '4+ Years in Business',
  },
  {
    icon: <FaPills className="text-green-600 text-xl" />,
    title: 'Quality',
    description: 'Trusted Health Products',
  },
  {
    icon: <FaHeart className="text-green-600 text-xl" />,
    title: 'Service',
    description: 'Care & Supportive Staff',
  },
];

const About = () => {
  return (
    <section id="about" className="py-16 bg-white scroll-mt-20">
      <motion.div
        className="py-12 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Left Content */}
        <div>
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            About Us
          </motion.h2>

          <motion.p
            className="text-gray-700 mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Healthcare pharmacy, A dedicated counter in Pharmacy to serve the patients with Quality Medicines at Affordable prices.
          </motion.p>

          <motion.p
            className="text-gray-700 mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Healthcare pharmacy caring for your Health and Serve you with Wide Range of Medicinal products.
            We Care for your Health with Our Service at Doorsteps, Emergency availablity.
            We are Serving our customers since 2024 and are Abide to serve you till Long.
          </motion.p>

          <motion.p
            className="text-gray-700 mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Why Choose Us? We Provide Emergency availablity, Support 24*7 call service to Needy patients, Doorsteps service to local Customers, Genuine and Quality products.
            Also we serve With Pet Foods for Cats And Dogs.
          </motion.p>

          {/* Highlights */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            {highlights.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <div>{item.icon}</div>
                <div>
                  <h4 className="font-semibold text-gray-800">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Owner Section */}
          <motion.div
            className="mt-10 p-4 border-l-4 border-teal-500 bg-teal-50 rounded shadow-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3">
              <FaUserTie className="text-teal-700 text-2xl" />
              <div>
                <h3 className="text-lg font-semibold text-teal-800">Meet the Owner</h3>
                <p className="text-sm text-teal-700">
                  <strong>Faiz Khan</strong> — The visionary behind Health Care Pharmacy, dedicated to quality, compassion, and community wellness.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Image */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <img
            src={pharmacistImage}
            alt="About us illustration"
            className="max-w-xs md:max-w-sm"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
