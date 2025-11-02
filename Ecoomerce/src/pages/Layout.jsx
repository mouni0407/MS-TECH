import React, { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Outlet } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Layout = () => {
  const [loggedUser, setLoggedUser] = useState(null);

  const fetchUser = async () => {
    try {
      const res = await axios.get("http://localhost:5000/loginUsers");
      const user = res.data.find((u) => u.loggedIn === true);
      setLoggedUser(user || null);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const handleLogout = async () => {
    try {
      const res = await axios.get("http://localhost:5000/loginUsers");
      const users = res.data;

      for (let u of users) {
        await axios.patch(`http://localhost:5000/loginUsers/${u.id}`, {
          loggedIn: false,
        });
      }

      setLoggedUser(null);
      toast.info("Logged out successfully!");
    } catch (err) {
      console.error("Error logging out:", err);
      toast.error("Logout failed!");
    }
  };

  return (
    <>
      <Navbar loggedUser={loggedUser} onLogout={handleLogout} />
      <ToastContainer />
      <Outlet />
      <Footer />
    </>
  );
};

export default Layout;
