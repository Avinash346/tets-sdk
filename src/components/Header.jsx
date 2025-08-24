import React from "react";
import img1 from "../assets/p-square-fill.svg";
import img2 from "../assets/layout.svg";
import img3 from "../assets/billing.png";
import { Link } from "react-router-dom";


const Header = () => {
  return (
    <>
      <div className="flex justify-between items-center rounded border-black-300 py-2 px-2 bg-white">
        
        <div className="flex items-center gap-2 ">
          <img src={img1} alt="" className="h-5 w-5" />
          <h1 className="font-bold text-xs sm:text-sm"><Link to="/">Parking Lot Admin</Link></h1>
        </div>

        
        <div className="flex items-center gap-4 ">
          <div className="flex items-center gap-1 border-2 border-transparent hover:border-b-gray-700 transition duration-300">
            <img src={img2} alt="" className="h-4 w-4" />
            <h1 className="font-bold text-xs sm:text-sm"><Link to="/">Layout</Link></h1>
          </div>

          <div className="flex items-center gap-1 border-2 border-transparent hover:border-b-gray-700 transition duration-300">
            <img src={img3} alt="" className="h-4 w-4" />
            <h1 className="font-bold text-xs sm:text-sm" ><Link to="/billing">Billing</Link></h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
