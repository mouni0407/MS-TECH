  import React, { useEffect, useState } from 'react'
  import { data, NavLink, useNavigate } from 'react-router-dom'
  import axios from "axios"
  import { toast, ToastContainer } from 'react-toastify'

  const Address = () => {
      let[state,setState]=useState([]) 
      let[display,setDisplay]=useState()
      let navigate=useNavigate()
      let fetchadress=async()=>{
          try{
              let {data}=await axios.get("http://localhost:5000/users")
              // console.log(data);

              
            setState(data)
            //  console.log(state);
            
          
          
            
            
              
              
          }
          catch(err){
            toast.error("Error loading ")
              
          }
      }
      useEffect(()=>{fetchadress()},[])
  const addressLink = "http://localhost:5000/users";
      let handleDelete=async(id)=>{
        try {
          await axios.delete(`${addressLink}/${id}`)
          setState(state.filter(addr => addr.id !== id));
        } catch (error) {
            
        }
      }

        
    


    return (
      <>
      <div className='w-[98%] bg-orange-400 flex text-white justify-around items-center rounded-[10px] p-[20px]  m-auto'>
          <NavLink to="/" className="text-white font-bold text-2xl ">Moon-Mart</NavLink>
          <p className='font-bold'>Address</p>
      </div><br />
      <ToastContainer/>
          
          <NavLink to="/addnewaddress">
      <div className='w-[70%] bg-blue-400  text-white text-center rounded-[10px] p-[20px]  m-auto' >+Add New Address</div>
        </NavLink>

        {
            state.map((ele,index)=>{
              let{name,email,mobile,area,pincode,id}=ele
              return<>
              <div>
                  <input type="radio" name="id" id="" value={id} onChange={()=>{setDisplay(id)}} />
                  <h3>{name}</h3>
                  <p>{email}</p>
                  <span>{mobile}</span> <br />
                  <span>{area}</span> &nbsp;
                  <span>{pincode}</span> <br />

                <div className="flex space-x-3 mt-2">
    <button onClick={() => navigate(`/editaddress/${id}`)} className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg shadow-md transition-all duration-300">
      Edit
    </button>
    <button onClick={()=>{handleDelete(id)}} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow-md transition-all duration-300">
      Delete
    </button>
      {display === id && (
                    <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg shadow-md transition-all duration-300" onClick={()=>{navigate(`/delivery/${id}`)}}>
                      Deliver Here
                    </button>
                  )}
    
  </div>

              </div>
              </>

            })
        }
      </>
    )
  }

  export default Address
