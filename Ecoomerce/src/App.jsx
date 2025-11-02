// import React from 'react'
import Navbar from './Components/Navbar'
import { BrowserRouter, createBrowserRouter, Route, RouterProvider, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Men from './pages/Men'
import Women from './pages/Women'
// import Accesseceroies from './Components/Electronics'
import Jewelery from './pages/Jewelery'
import Electronics from './pages/Electronics'
import Cart from './pages/Cart'
import Address from './pages/Address'
import Addnewadress from './Components/curd/Addnewadress'
import Layout from './pages/Layout'
import EditAdress from './Components/curd/EditAdress'
import Details from './pages/Details'
import Delivery from './pages/Delivery'
import Confirmation from './pages/Confirmation'

import Register from './pages/Register'
import Login from './pages/Login'








// import React, { createContext, useState } from 'react';

let router=createBrowserRouter([
  {
    path:"/",
    element:<Layout/>,
    children:[ {
  path:'men',
  element:<Men/>
},
{
  path:"/",
  element:<Home/>
},
{
  path:'women',
  element:<Women/>
},
{
  path:'/kids',
  element:<Jewelery/>
},
{
  path:'/access',
  element:<Electronics/>
},
{
  path:'/cart/',
  element:<Cart/>
},
{
  path:'/address',
  element:<Address/>
},
{
  path:'/addnewaddress',
  element:<Addnewadress/>
},
{
path:'/editaddress/:id',
element:<EditAdress/> 
},
{
path:'/details/:id',
element:<Details/> 
},
{
path:'/delivery/:id',
element:<Delivery/>
},
{
path:'/confrim',
element:<Confirmation/>
},

  { path: "register", element: <Register /> },  
   {path:"login",element:<Login/>}   
]
  }
 



])





const App = () => {
  return <>
    <RouterProvider router={router}/>
    
  </>
}

export default App
