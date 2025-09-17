// src/components/BackToHomeButton.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { FaHome } from "react-icons/fa";

const BackToHomeButton = () => {
  const navigate = useNavigate();

  return (
    <div className="mt-10 flex justify-center">
      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 bg-teal-700 hover:bg-teal-800 text-white px-6 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105"
      >
        <FaHome />
        Back to Home
      </button>
    </div>
  );
};

export default BackToHomeButton;
