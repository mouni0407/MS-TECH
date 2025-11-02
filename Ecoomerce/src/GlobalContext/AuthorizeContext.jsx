import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  useEffect(() => {
    if (token) {
      axios
        .get("https://api.escuelajs.co/api/v1/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => setUser(res.data))
        .catch(() => logout());
    }
  }, [token]);

 
  const login = async (email, password) => {
    try {
      const res = await axios.post("https://api.escuelajs.co/api/v1/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.access_token);
      setToken(res.data.access_token);

      const profile = await axios.get("https://api.escuelajs.co/api/v1/auth/profile", {
        headers: { Authorization: `Bearer ${res.data.access_token}` },
      });
      setUser(profile.data);
      return true;
    } catch (err) {
      alert("Invalid credentials!");
      return false;
    }
  };

 
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
