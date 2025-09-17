// src/pages/pharmacy/WideRangePage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import BackToHomeButton from "../../components/BackToHomeButton";

const WideRangePage = () => {
  const [medicines, setMedicines] = useState([]);

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const res = await axios.get("/api/medicines"); // Backend se data fetch
        setMedicines(res.data);
      } catch (error) {
        console.error("Error fetching medicines", error);
      }
    };

    fetchMedicines();
  }, []);

  return (
    <div className="min-h-screen pt-28 px-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-teal-800 mb-8">
        Wide Range of Medicines
      </h1>

      {/* Medicines list */}
      <ul className="space-y-4">
        {medicines.map((med) => (
          <li key={med.id} className="p-4 border rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold">{med.name}</h2>
            <p>{med.description}</p>
          </li>
        ))}
      </ul>

      <BackToHomeButton />
    </div>
  );
};

export default WideRangePage;
