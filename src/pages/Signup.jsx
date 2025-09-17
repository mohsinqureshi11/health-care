  import React, { useState } from "react";
  import { Link } from "react-router-dom";
  // import { registerUser } from "../api/userApi";
  import { useNavigate } from "react-router-dom";
    import api from '../../src/api/userApi'

  const Signup = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
      userName: "",
      email: "",
      password: "",
      userRole: "", // 👈 Let user select role
    });
    const [alert, setAlert] = useState(null);

    const handleChange = (e) => {
      setFormData((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,
      }));
    };

    const handleSignup = async (e) => {
      e.preventDefault();

      const { userName, email, password, userRole } = formData;
      // console.log("form data is :- ", formData);

      if (!userName || !email || !password || !userRole) {
        setAlert({ type: "error", message: "Please fill in all fields." });
      } 
      else {
        try {
          setAlert(null);

             const response = await api.post("/users/userRegisterd", {
          userName,
          email,
          password,
          userRole,
        });

          // const result = await registerUser(formData); // API call
          // console.log("Registration Success:", result);

          setAlert({
            type: "success",
            message: response.message || "User registered successfully!",
          });

          setFormData({
            userName: "",
            email: "",
            password: "",
            userRole: "", // reset role after submit
          });
          // ✅ 👇 Redirect user to homepage after 1 second
          setTimeout(() => {
            navigate("/");
          }, 1000);
        } catch (error) {
          console.error("Registration Error:", error);
          setAlert({
            type: "error",
            message: error.message || "Something went wrong!",
          });
        }
      }
    };

    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-50 pt-16">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
          <h2 className="text-2xl font-bold text-blue-800 mb-6 text-center">
            Sign Up
          </h2>

          {/* Alert Message */}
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

          <form onSubmit={handleSignup}>
            <input
              type="text"
              name="userName"
              placeholder="Username"
              className="w-full mb-4 p-2 border rounded"
              value={formData.userName}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="w-full mb-4 p-2 border rounded"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full mb-4 p-2 border rounded"
              value={formData.password}
              onChange={handleChange}
              required
            />

            {/* Role Dropdown */}
            <select
              name="userRole"
              className="w-full mb-4 p-2 border rounded"
              value={formData.userRole}
              onChange={handleChange}
              required
            >
              <option value="">Select Role</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>

            <button
              type="submit"
              className="w-full bg-blue-700 text-white py-2 rounded hover:bg-blue-800 transition"
            >
              Sign Up
            </button>
          </form>

          {/* Navigation Links */}
          <div className="mt-4 text-center text-sm text-gray-700">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 font-semibold hover:underline"
            >
              Login
            </Link>
          </div>
          <div className="mt-2 text-center">
            <Link to="/" className="text-sm text-gray-500 hover:underline">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  };

  export default Signup;
