import React, { useContext } from "react";
import UserContext from "../UserContext.jsx";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

const UserProfile = () => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  if (!user) {
    navigate("/login");
    return null;
  }

  const profileImageUrl = user?.profileImage?.startsWith("http")
    ? user.profileImage
    : `http://localhost:8000/assets/profileImage/${user.profileImage}`;

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 pt-24">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full text-center">
        <div className="flex justify-center mb-4">
          {user.profileImage ? (
            <img
              src={profileImageUrl}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border"
            />
          ) : (
            <FaUserCircle className="text-6xl text-gray-400" />
          )}
        </div>
        <h2 className="text-xl font-bold mb-2">{user.userName}</h2>
        <p className="text-gray-600">{user.email}</p>
        <p className="text-gray-500 text-sm mt-1">Role: {user.userRole}</p>
      </div>
    </div>
  );
};

export default UserProfile;
