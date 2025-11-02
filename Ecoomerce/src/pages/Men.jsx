import React, { useEffect, useState,useContext } from 'react'
import { Context } from '../GlobalContext/MyContextProvider'
import CountUp from "react-countup";
import { useNavigate } from 'react-router-dom';


const Men = () => {
    const [cards, setCards] = useState([])
     let con=useContext(Context)
      let{cart,updateCart}=con
      let navigate=useNavigate()

    const fetchcards = async () => {
        try {
            const data = await fetch("https://fakestoreapi.com/products")
            const result = await data.json()
            setCards(result)
            console.log(result)
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {
        fetchcards()
    }, [])

    // Filter men's clothing products
    const mensProducts = cards.filter(product => product.category === "men's clothing")

    return (
        <div className="bg-gray-100 min-h-screen p-8 pb-24">
            <h1 className="text-3xl font-bold text-center mb-8">🛍️ Men's Clothing</h1><br />

            {/* cards */}
            <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {mensProducts.length > 0 ? (
                    mensProducts.map(({id, image, title, price, category}) => (
                        <div data-aos="flip-right" key={id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-transform transform hover:scale-105 flex flex-col">
                          
                            <div className="h-64 flex items-center justify-center bg-gray-50 p-4">
                                <img src={image} alt={title} className="max-h-full max-w-full object-contain" />
                            </div>

                           
                            <div className="p-4 flex flex-col justify-between flex-grow text-center">
                                <h2 className="text-lg font-semibold text-gray-800 line-clamp-2 mb-2">{title}</h2>
                                <p className="text-sm text-gray-500 mb-2 capitalize">{category}</p>
                               <CountUp className="text-xl font-bold text-green-600 mb-4"   prefix="$"   start={0}  end={price}  duration={1} useEasing={true}/>

                          
                                <button className="bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg font-semibold transition-all "onClick={()=>navigate(`/details/${id}`)} >
                                     view Product
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-gray-500 text-lg col-span-full">loading...</p>
                )}
            </section>
        </div>
    )
}

export default Men
