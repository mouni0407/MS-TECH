import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Addnewadress = () => {
  let navigate=useNavigate()
let[state,setsate]=useState({
    name:"",
    email:"",
    mobile:"",
    area:"",
    pincode:""
})    

    let handlechange=(e)=>{
       let{name,value}=e.target
       setsate({...state,[name]:value})
     
       

    }
    let handlesubmit=(e)=>{
        e.preventDefault() 
        
      let addaddress=async()=>{
        try {
           let x=await axios.post("http://localhost:5000/users",state) 
           console.log(x);
           
           alert("Added succesfully")
        } catch (error) {
            console.log(error);
            
        }
      }
      addaddress();
      navigate("/address")
    }
   
  return <>
       
       <form onSubmit={handlesubmit}
  action=""
  className="w-[80%] md:w-[60%] lg:w-[40%] bg-white shadow-lg rounded-2xl p-6 flex flex-col gap-4 m-auto mt-6 border border-gray-200"
>
  <input
    onChange={handlechange}
    value={state.name}
    type="text"
    name="name"
    id=""
    placeholder="Enter Your Name"
    className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition duration-300"
  />

  <input
    onChange={handlechange}
    value={state.email}
    type="email"
    name="email"
    id=""
    placeholder="Enter Your Email"
    className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition duration-300"
  />

  <input
    onChange={handlechange}
    value={state.mobile}
    type="tel"
    name="mobile"
    id=""
    placeholder="Enter Your Mobile Number"
    className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition duration-300"
  />

  <input
    onChange={handlechange}
    value={state.area}
    type="text"
    name="area"
    id=""
    placeholder="Enter Your Area"
    className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition duration-300"
  />

  <input
    onChange={handlechange}
    value={state.pincode}
    type="number"
    name="pincode"
    id=""
    placeholder="Enter Your Pincode"
    className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition duration-300"
  />

  <button
    type="submit"
    className="mt-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg shadow-md transition-all duration-300"
  >
    Submit
  </button>
</form>

  </>
}

export default Addnewadress
