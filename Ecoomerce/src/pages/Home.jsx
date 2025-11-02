import { IdCard } from 'lucide-react';
import React, { useContext, useEffect, useState } from 'react';
import DemoCarousel from '../Components/Coursel';
import { ToastContainer, toast } from 'react-toastify';
import axios from "axios";
import AOS from "@reimujs/aos";
import "@reimujs/aos/dist/aos.css";
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { Context } from '../GlobalContext/MyContextProvider';
import CountUp from "react-countup";
import { useNavigate } from 'react-router-dom';
import Footer from '../Components/Footer';

const Home = () => {
    let [cards, setCards] = useState([]);
    let [search, setSearch] = useState("");  

    let fetchcards = async () => {
        try {
            let { data } = await axios.get("https://fakestoreapi.com/products");    
            setCards(data);
        } catch (error) {
            toast.error("Failed to fetch products");
        }
    };

    useEffect(() => {
        fetchcards();
    }, []);

    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);

    const renderSkeletonCard = () => (
        <div className="bg-white rounded-2xl shadow-md overflow-hidden animate-pulse flex flex-col">
            <div className="h-64 flex items-center justify-center bg-gray-50 p-4">
                <Skeleton height="100%" width="100%" />
            </div>
            <div className="p-4 flex flex-col justify-between flex-grow text-center">
                <Skeleton height={20} width="80%" className="mb-2" />
                <Skeleton height={15} width="60%" className="mb-2" />
                <Skeleton height={20} width="40%" className="mb-4" />
                <Skeleton height={35} width="70%" className="mx-auto" />
            </div>
        </div>
    );

    let con = useContext(Context);
    let { cart, updateCart, navi } = con;
    let navigate = useNavigate();

    const filteredCards = cards.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <DemoCarousel />

            <div className="bg-gray-100 min-h-screen p-8 pb-24">
                <h1 className="text-3xl font-bold text-center mb-8">🛍️ Our Products</h1>

              
                <div className="flex justify-center mb-8">
                    <input
                        type="text"
                        placeholder="Search for products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full sm:w-1/2 md:w-1/3 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    />
                </div>

             {/* product cards */}
                <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {cards.length > 0 ? (
                        filteredCards.length > 0 ? (
                            filteredCards.map((e) => {
                                let { image, price, title, category, id } = e;
                                return (
                                    <div
                                        data-aos="flip-left"
                                        key={id}
                                        className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-transform transform hover:scale-105 flex flex-col"
                                    >
                                        <div className="h-64 flex items-center justify-center bg-gray-50 p-4">
                                            <img src={image} alt="no image" className="max-h-full max-w-full object-contain" />
                                        </div>
                                        <div className="p-4 flex flex-col justify-between flex-grow text-center">
                                            <h2 className="text-lg font-semibold text-gray-800 line-clamp-2 mb-2">{title}</h2>
                                            <p className="text-sm text-gray-500 mb-2 capitalize">{category}</p>
                                            <CountUp
                                                className="text-xl font-bold text-green-600 mb-4"
                                                prefix="$"
                                                start={0}
                                                end={price}
                                                duration={1}
                                                useEasing={true}
                                            />
                                            <button
                                                className="bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg font-semibold transition-all"
                                                onClick={() => navigate(`/details/${id}`)}
                                            >
                                                View Product
                                            </button>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <p className="text-center col-span-full text-gray-500 text-lg">No products found 🧐</p>
                        )
                    ) : (
                        <SkeletonTheme baseColor="#e0e0e0" highlightColor="#f5f5f5">
                            {Array.from({ length: 8 }).map((_, i) => (
                                <div key={i}>{renderSkeletonCard()}</div>
                            ))}
                        </SkeletonTheme>
                    )}
                </section>
            </div>

            <ToastContainer position="top-center" />
        </>
    );
};

export default Home;
