import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Register = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
  });

  const navi = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Step 1: Get all login users
      const { data: users } = await axios.get("http://localhost:5000/loginUsers");

      // Step 2: Check if user already exists
      const existing = users.find(
        (u) => u.email === form.email || u.phone === form.phone
      );

      if (existing) {
        toast.error("User already exists! Please login instead.");
        navi("/login");
        return;
      }

      // Step 3: Set all users loggedIn=false
      for (let u of users) {
        await axios.patch(`http://localhost:5000/loginUsers/${u.id}`, {
          loggedIn: false,
        });
      }

      // Step 4: Register new user
      await axios.post("http://localhost:5000/loginUsers", {
        ...form,
        loggedIn: true,
      });

      toast.success("Registration successful!");
      navi("/address");
    } catch (err) {
      console.error(err);
      toast.error("Error during registration");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-yellow-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-96"
      >
        <h2 className="text-2xl font-bold mb-5 text-center text-yellow-700">
          Register
        </h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          className="border w-full p-2 mb-3 rounded"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border w-full p-2 mb-3 rounded"
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          className="border w-full p-2 mb-3 rounded"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="border w-full p-2 mb-3 rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 rounded-xl mt-3"
        >
          Register
        </button>

        <p className="text-center mt-3 text-sm">
          Already have an account?{" "}
          <span
            onClick={() => navi("/login")}
            className="text-yellow-700 font-semibold cursor-pointer"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default Register;
