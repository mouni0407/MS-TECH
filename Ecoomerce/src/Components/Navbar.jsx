import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaRegUserCircle } from "react-icons/fa";
import { useContext, useState, useEffect } from "react";
import { Context } from "../GlobalContext/MyContextProvider";
import axios from "axios";
import { toast } from "react-toastify";

const Navbar = () => {
  const location = useLocation();
  const { navc } = useContext(Context);
  const [loggedUser, setLoggedUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  let dir=useNavigate()

  const fetchUser = async () => {
    try {
      const res = await axios.get("http://localhost:5000/loginUsers");
      const user = res.data.find((u) => u.loggedIn === true);
      setLoggedUser(user || null);
    } catch (err) {
      console.error("Error fetching user:", err);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [location.pathname]);

  const handleLogout = async () => {
    try {
      const res = await axios.get("http://localhost:5000/loginUsers");
      const users = res.data;
      for (let u of users) {
        await axios.patch(`http://localhost:5000/loginUsers/${u.id}`, {
          loggedIn: false,
        });
        
      }
      toast.info("Logged out successfully!");
      setLoggedUser(null);
      setShowDropdown(false);
      dir("/")
    } catch (err) {
      console.error("Error logging out:", err);
      toast.error("Logout failed!");
    }
  };

  if (["/register", "/login"].includes(location.pathname)) {
    return null;
  }

  return (
    <nav className="bg-gradient-to-r from-yellow-700 to-yellow-900 shadow-md h-[75px] flex items-center px-6 justify-between sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <img
          src="https://cdn-icons-png.flaticon.com/512/891/891407.png"
          alt="Logo"
          className="h-12 w-12 object-contain rounded-full border-2 border-white bg-white p-1"
        />
        <NavLink to="/">
          <span className="text-white font-bold text-2xl tracking-wide">
            SHOPPING
          </span>
        </NavLink>
      </div>

      <div className="flex gap-12 items-center font-semibold text-white">
        {["men", "women", "kids", "access"].map((path, idx) => (
          <NavLink
            key={idx}
            to={`/${path}`}
            className={({ isActive }) =>
              isActive
                ? "text-yellow-900 bg-white px-3 py-1 rounded-lg shadow-md"
                : "hover:text-gray-300 transition-colors duration-200"
            }
          >
            {path === "men"
              ? "Men"
              : path === "women"
              ? "Women"
              : path === "kids"
              ? "Jewelery"
              : "Electronics"}
          </NavLink>
        ))}
      </div>

      <div className="flex items-center gap-6 relative">
        <NavLink to="/cart">
          <div className="relative">
            <div className="w-14 h-14 flex items-center justify-center bg-white rounded-full shadow-lg hover:scale-105 transition-transform cursor-pointer">
              <FaShoppingCart className="w-7 h-7 text-yellow-700" />
            </div>
            {navc > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-md ring-2 ring-white">
                {navc}
              </span>
            )}
          </div>
        </NavLink>

        <div
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center justify-center border-2 border-gray-300 rounded-full h-12 w-12 bg-gray-100 cursor-pointer hover:shadow-lg transition-all"
        >
          <FaRegUserCircle className="text-yellow-700 text-3xl" />
        </div>

        {showDropdown && (
          <div className="absolute right-0 top-16 bg-white shadow-2xl rounded-2xl w-72 p-6 border border-gray-200 transition-all duration-300">
            {loggedUser ? (
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-white text-4xl font-bold mb-4 shadow-lg">
                  {loggedUser.username?.charAt(0).toUpperCase()}
                </div>

                <p className="text-gray-900 font-bold text-lg mb-1">
                  {loggedUser.username}
                </p>
                <p className="text-gray-600 text-sm">{loggedUser.email}</p>
                <p className="text-gray-600 text-sm mb-4">
                  {loggedUser.phone}
                </p>

                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-full w-full transition-all duration-300 font-semibold shadow-md"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center mb-3 shadow-md">
                  <FaRegUserCircle className="text-gray-600 text-4xl" />
                </div>
                <p className="text-gray-700 text-sm mb-3">Not logged in yet</p>
                <NavLink
                  to="/register"
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-full w-full text-center font-semibold transition-all duration-300"
                >
                  Register / Login
                </NavLink>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
