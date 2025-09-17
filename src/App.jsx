// 📁 src/App.jsx
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Header from "./components/Header";
import Home from "./pages/Home";
import PharmacyPage from "./pages/PharmacyPage";
import WideRangePage from "./pages/pharmacy/WideRangePage";
import HomeDeliveryPage from "./pages/pharmacy/HomeDeliveryPage";
import SecurePaymentPage from "./pages/pharmacy/SecurePaymentPage";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import CreateUser from "./components/CreateUser";
import UserList from "./components/UserList";
import UserProfile from "./pages/UserProfile";
import EditProfile from "./pages/EditProfile";
import ChangePassword from "./pages/ChangePassword";
import UserContext from "./UserContext.jsx";

const AppWrapper = () => {
  const location = useLocation();
  const hideHeaderPaths = ["/login", "/signup"];
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    const stored = localStorage.getItem("user");
    setUser(stored ? JSON.parse(stored) : null);
  }, [location.pathname]);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      {!hideHeaderPaths.includes(location.pathname) && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pharmacy" element={<PharmacyPage />} />
        <Route path="/pharmacy/wide-range" element={<WideRangePage />} />
        <Route path="/pharmacy/home-delivery" element={<HomeDeliveryPage />} />
        <Route path="/pharmacy/secure-payment" element={<SecurePaymentPage />} />
        <Route path="/user/profile" element={<UserProfile />} />
        <Route path="/user/edit-profile" element={<EditProfile />} />
        <Route path="/user/change-password" element={<ChangePassword />} />
        <Route path="/users/new" element={<CreateUser />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </UserContext.Provider>
  );
};

const App = () => (
  <Router>
    <AppWrapper />
  </Router>
);

export default App;
