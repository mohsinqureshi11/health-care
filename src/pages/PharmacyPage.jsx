// src/pages/PharmacyPage.jsx
import React from "react";
import { FaCapsules, FaTruck, FaCreditCard } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const services = [
  {
    icon: <FaCapsules className="text-teal-600 text-4xl" />,
    title: "Wide Range",
    description: "We provide a vast selection of medicines at affordable prices.",
    route: "/pharmacy/wide-range",
  },
  {
    icon: <FaTruck className="text-teal-600 text-4xl" />,
    title: "Home Delivery",
    description: "Fast, safe and contactless delivery at your doorstep.",
    route: "/pharmacy/home-delivery",
  },
  {
    icon: <FaCreditCard className="text-teal-600 text-4xl" />,
    title: "Secure Payment",
    description: "Easy and secure online payment options available.",
    route: "/pharmacy/secure-payment",
  },
];

const PharmacyPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white pt-28 px-6 max-w-6xl mx-auto">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-teal-800 mb-12">
        Online Pharmacy
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-gray-50 p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center cursor-pointer"
            onClick={() => navigate(service.route)}
          >
            <div className="mb-4">{service.icon}</div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              {service.title}
            </h2>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PharmacyPage;
