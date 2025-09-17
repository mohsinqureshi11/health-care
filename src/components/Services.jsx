// src/components/Services.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaPills, FaUserMd, FaHeart } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom'; // 👈 for navigation

const Services = () => {
  const navigate = useNavigate();

  const services = [
    {
      title: 'Online Pharmacy',
      description: 'Order your medicines easily through our online platform.',
      icon: <FaPills className="text-teal-600 text-3xl" />,
      link: '/pharmacy', // 👈 added link here
    },
    {
      title: 'Health Consultation',
      description: 'Get expert advice from our experienced pharmacists.',
      icon: <FaUserMd className="text-teal-600 text-3xl" />
    },
    {
      title: 'Wellness Products',
      description: 'Explore a variety of health and wellness items.',
      icon: <FaHeart className="text-teal-600 text-3xl" />
    }
  ];

  return (
    <section id="services" className="scroll-mt-20 bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-teal-700 mb-12">Our Services</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition cursor-pointer"
              onClick={() => {
                if (service.link) {
                  navigate(service.link);
                }
              }}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.3, duration: 0.6, type: "spring" }}
            >
              <div className="flex justify-center mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800">{service.title}</h3>
              <p className="text-gray-600 mt-2">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
  