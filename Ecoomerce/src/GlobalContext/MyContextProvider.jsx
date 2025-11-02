import React, { createContext, useState ,} from "react";
import { toast ,ToastContainer} from "react-toastify";




export const Context = createContext();

const MyContextProvider = ({ children }) => {


    let[cart, setCart] = useState([]);
    let[navc,setNavc]=useState(0)

    let addToCart=(product)=>{
        setCart(current=>{
            let have=current.find((item)=>item.id===product.id);
            if(have){
           toast.info("The product has been already Added")
           

                return current
            }
            else{
                setNavc(navc+1)
                return [...current, { ...product, quantity: 1 }]; 
                
                  

            }
        })
        
      
        
      

    }
     const removeToCart = (id) => {
  setCart(current => current.filter(item => item.id !== id));
  setNavc(navc-1)
  toast.info("Removed successfully");
};

        
      

    
    let increaseQuantity = (productId) => {
    setCart(current =>
        current.map(item =>
            item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
        )
    );
};

let decreaseQuantity = (productId) => {
    setCart(current =>
        current.map(item =>
            item.id === productId
                ? { ...item, quantity: Math.max(1, item.quantity - 1) } // min 1
                : item
        )
    );
};

    
   
    
    
    let [userDisplay,setUserDispaly]=useState(false)

   
    let showUser=()=>{
        setUserDispaly(!userDisplay)
       
        
    }
   
    
  

    return (
        <Context.Provider value={{ cart ,userDisplay,showUser,addToCart ,increaseQuantity,decreaseQuantity,removeToCart,navc,setNavc}}>
            {children}
        </Context.Provider>
    );
}

export default MyContextProvider;
