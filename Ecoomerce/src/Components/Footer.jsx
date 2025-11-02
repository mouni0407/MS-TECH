import React from 'react';
import { useLocation } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  const location = useLocation();

  if (location.pathname ===  "/address" && "/cart" ) {
    return " ";
  }
  else{

  return (
    <footer className="bg-gradient-to-r from-yellow-700 to-yellow-900 text-white w-[100%] bottom-0 fixed  ">
     

      <div className=" text-center text-sm text-gray-200 p-0">
        &copy; {new Date().getFullYear()} YourBrand. All rights reserved.
        <div className="mt-2 space-x-4">
          <a href="/terms" className="hover:underline">Terms of Service</a>
          <span className="mx-1">|</span>
          <a href="/privacy" className="hover:underline">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
};

export default Footer;
