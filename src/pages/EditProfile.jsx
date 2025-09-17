// ✅ FINAL WORKING CODE - EditProfile.jsx
import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/userApi";
import UserContext from "../UserContext";

const EditProfile = () => {
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);

  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    userRole: "",
    profileImage: "",
  });

  const [newImage, setNewImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get("/users/getUserDetails");

        if (response.data.status) {
          const { userName, email, userRole, profileImage } = response.data.data;
          setFormData({ userName, email, userRole, profileImage });

          if (profileImage) {
            setPreviewImage(
              profileImage.startsWith("http")
                ? profileImage
      : `http://localhost:8000/assets/profileImage/${profileImage}`
            );
          }
        } else {
          setAlert({ type: "error", message: response.data.message });
        }
      } catch (error) {
        setAlert({ type: "error", message: "Something went wrong!" });
      }
    };

    fetchUser();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, userName: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setNewImage(file);
    setPreviewImage(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = new FormData();
    payload.append("userName", formData.userName);
    if (newImage) {
      payload.append("profileImage", newImage);
    }

    try {
      const response = await api.put("/users/editProfile", payload);
      if (response.data.status) {
        setAlert({ type: "success", message: response.data.message });

        setUser(response.data.data);
        localStorage.setItem("user", JSON.stringify(response.data.data));

        setTimeout(() => {
          navigate("/user/profile");
        }, 1500);
      } else {
        setAlert({ type: "error", message: response.data.message });
      }
    } catch (error) {
      setAlert({ type: "error", message: "Profile update failed!" });
    }
  };

  return (
    <div className="min-h-screen pt-24 px-4 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold text-center text-blue-800 mb-6">Edit Profile</h1>

      <div className="flex justify-center mb-6">
        <div className="relative w-28 h-28">
          <img
            src={
              previewImage
                ? previewImage
                : "https://via.placeholder.com/150x150?text=No+Image"
            }
            alt="Profile Preview"
            className="w-full h-full rounded-full object-cover border-4 border-blue-500 shadow"
          />
        </div>
      </div>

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

      <form onSubmit={handleSubmit} className="bg-white shadow-md p-6 rounded space-y-4">
        <input
          type="text"
          placeholder="Enter your name"
          value={formData.userName}
          onChange={handleChange}
          className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          type="email"
          placeholder="Your email"
          value={formData.email}
          readOnly
          className="w-full p-2 border rounded bg-gray-100 text-gray-600 cursor-not-allowed"
        />
        <input
          type="text"
          placeholder="Your role"
          value={formData.userRole}
          readOnly
          className="w-full p-2 border rounded bg-gray-100 text-gray-600 cursor-not-allowed"
        />

        <div className="w-full">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Upload New Profile Image
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4
            file:rounded-full file:border-0
            file:text-sm file:font-semibold
            file:bg-blue-50 file:text-blue-700
            hover:file:bg-blue-100"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-700 text-white py-2 rounded hover:bg-blue-800 transition font-semibold text-lg"
        >
          Update Profile
        </button>
      </form>
    </div>
  );
};

export default EditProfile;
