import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { Context } from "../GlobalContext/MyContextProvider";

const Details = () => {
  const [details, setDetails] = useState(null);
  const { id } = useParams();
  const nav = useNavigate();
  const { addToCart } = useContext(Context);

  const fetchDetails = async () => {
    try {
      const { data } = await axios.get(`https://fakestoreapi.com/products/${id}`);
      setDetails(data);
    } catch (error) {
      console.log("Error fetching the product");
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [id]);

  if (!details)
    return (
      <SkeletonTheme baseColor="#e0e0e0" highlightColor="#f5f5f5">
        <div className="bg-gray-100 min-h-screen flex flex-col md:flex-row items-center justify-center p-6 gap-8">
          <div className="bg-white rounded-3xl shadow-lg p-6 flex justify-center items-center w-full md:w-1/2 max-w-lg">
            <Skeleton height={384} width="100%" />
          </div>
          <div className="bg-white rounded-3xl shadow-lg p-8 flex flex-col justify-between w-full md:w-1/2 max-w-lg gap-4">
            <Skeleton height={40} width="80%" />
            <Skeleton height={30} width="60%" />
            <Skeleton height={80} width="100%" />
            <Skeleton height={30} width="40%" />
            <Skeleton height={25} width="30%" />
            <Skeleton height={50} width="100%" />
          </div>
        </div>
      </SkeletonTheme>
    );

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col md:flex-row items-center justify-center p-6 gap-8">
      <div className="bg-white rounded-3xl shadow-lg p-6 flex justify-center items-center w-full md:w-1/2 max-w-lg">
        <img
          src={details.image}
          alt={details.title}
          className="max-h-96 w-full object-contain"
        />
      </div>

      <div className="bg-white rounded-3xl shadow-lg p-8 flex flex-col justify-between w-full md:w-1/2 max-w-lg">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">{details.title}</h1>
        <p className="text-gray-500 text-lg mb-2 capitalize">{details.category}</p>
        <p className="text-gray-700 mb-4">{details.description}</p>
        <p className="text-2xl font-bold text-green-600 mb-4">${details.price}</p>
        <p className="text-yellow-500 font-semibold mb-6 text-lg">⭐ {details.rating?.rate}</p>
        <button
          onClick={() => {
            addToCart(details);
            nav("/cart");
          }}
          className="bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-xl font-semibold transition-all duration-300 cursor-pointer"
        >
          ADD TO CART
        </button>
      </div>
    </div>
  );
};

export default Details;
