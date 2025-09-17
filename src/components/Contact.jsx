import React from 'react';
import { motion } from 'framer-motion';
import {
  FaPhone,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaInstagram,
} from 'react-icons/fa';

const Contact = () => {
  return (
    <motion.footer
      id="contact"
      className="bg-teal-900 text-white py-12 scroll-mt-20"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.8, ease: 'easeOut' }}
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {/* Contact Title */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Health Care Pharmacy</h2>
          <p className="text-sm text-gray-200">
            Providing quality medicines and pet products at your doorstep with care and commitment.
          </p>
        </div>

        {/* Contact Details */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white mb-2">Contact Information</h3>

          <div className="flex items-start gap-3">
            <FaPhone className="text-green-300 mt-1" />
            <span>+91 8839844961</span>
          </div>

          <div className="flex items-start gap-3">
            <FaWhatsapp className="text-green-400 mt-1" />
            <a
              href="https://wa.me/918839844961"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              +91 8839844961
            </a>
          </div>

          <div className="flex items-start gap-3">
            <FaEnvelope className="text-blue-300 mt-1" />
            <a
              href="mailto:fazullahk2@gmail.com"
              className="hover:underline"
            >
              fazullahk2@gmail.com
            </a>
          </div>

          <div className="flex items-start gap-3">
            <FaInstagram className="text-pink-400 mt-1" />
            <a
              href="https://www.instagram.com/f_4faiz_20?igsh=dXdhM2tvcDRwMjlt"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              @f_4faiz_20
            </a>
          </div>
        </div>

        {/* Address and Hours */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white mb-2">Visit Us</h3>
          <div className="flex items-start gap-3">
            <FaMapMarkerAlt className="text-red-300 mt-1" />
            <span>
              Healthcare Pharmacy, Zone no. 1,<br />
              Devi Singh Marg, Near Dr. Tapan Patel Clinic,<br />
              Barwani, M.P. – 451551
            </span>
          </div>
          <div className="flex items-start gap-3">
            <FaClock className="text-yellow-300 mt-1" />
            <span>Working Hours: 8 A.M. to 10 P.M.</span>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-12 border-t border-teal-700 pt-6 text-center text-sm text-teal-200 space-y-1">
        <div>
          &copy; {new Date().getFullYear()} Health Care Pharmacy. All rights reserved.
        </div>
        <div className="text-teal-300 font-semibold">
          Developed by Mohsin Qureshi
        </div>
      </div>
    </motion.footer>
  );
};

export default Contact;
