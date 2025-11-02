import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navi = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data: users } = await axios.get("http://localhost:5000/loginUsers");

      const user = users.find(
        (u) => u.email === form.email && u.password === form.password
      );

      if (!user) {
        toast.error("Invalid email or password!");
        return;
      }

      // Log out everyone 
      for (let u of users) {
        await axios.patch(`http://localhost:5000/loginUsers/${u.id}`, {
          loggedIn: false,
        });
      }

      // Set logged in
      await axios.patch(`http://localhost:5000/loginUsers/${user.id}`, {
        loggedIn: true,
      });

      toast.success("Login successful!");
      navi("/address");
    } catch (err) {
      console.error(err);
      toast.error("Error during login");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-yellow-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-96"
      >
        <h2 className="text-2xl font-bold mb-5 text-center text-yellow-700">
          Login
        </h2>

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
          Login
        </button>

        <p className="text-center mt-3 text-sm">
          Don't have an account?{" "}
          <span
            onClick={() => navi("/register")}
            className="text-yellow-700 font-semibold cursor-pointer"
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
