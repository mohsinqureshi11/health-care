import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/userApi"; // ✅ Axios instance

const ChangePassword = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [alert, setAlert] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.oldPassword || !formData.newPassword || !formData.confirmPassword) {
      return setAlert({ type: "error", message: "All fields are required." });
    }

    if (formData.newPassword !== formData.confirmPassword) {
      return setAlert({ type: "error", message: "New passwords do not match." });
    }

    try {
      const response = await api.put("/users/changePassword", {
        oldPassword: formData.oldPassword,
        newPassword: formData.newPassword,
      });

      if (response.data.status) {
        setAlert({ type: "success", message: response.data.message });
        setTimeout(() => navigate("/user/profile"), 1500);
      } else {
        setAlert({ type: "error", message: response.data.message });
      }
    } catch (error) {
      console.error("Change password error:", error);
      setAlert({
        type: "error",
        message: error.response?.data?.message || "Something went wrong!",
      });
    }
  };

  return (
    <div className="min-h-screen pt-24 px-4 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold text-center text-blue-800 mb-6">Change Password</h1>

      {alert && (
        <div
          className={`mb-4 p-3 rounded text-sm ${
            alert.type === "error"
              ? "bg-red-100 text-red-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {alert.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white shadow-md p-6 rounded">
        <input
          type="password"
          placeholder="Old Password"
          className="w-full mb-4 p-2 border rounded"
          value={formData.oldPassword}
          onChange={(e) => setFormData({ ...formData, oldPassword: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="New Password"
          className="w-full mb-4 p-2 border rounded"
          value={formData.newPassword}
          onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full mb-4 p-2 border rounded"
          value={formData.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-700 text-white py-2 rounded hover:bg-blue-800 transition"
        >
          Change Password
        </button>
      </form>
    </div>
  );
};

export default ChangePassword;
