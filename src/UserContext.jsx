// 📁 src/UserContext.jsx
import React, { createContext, useState, useEffect } from "react";

// 👇 Context create karo
const UserContext = createContext(null);

// 👇 Provider component banayo
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    }
  }, [user]);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;
