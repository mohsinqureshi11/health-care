// src/pages/pharmacy/HomeDeliveryPage.jsx
import React from "react";
import BackToHomeButton from "../../components/BackToHomeButton";

const HomeDeliveryPage = () => {
  return (
    <div className="min-h-screen pt-28 px-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-teal-800 mb-8">Home Delivery</h1>
      <p className="text-gray-700 mb-4">
        We offer fast and safe home delivery for all your medicines. Track your
        order and get live updates. (Backend integration coming soon)
      </p>

      <BackToHomeButton />
    </div>
  );
};

export default HomeDeliveryPage;
