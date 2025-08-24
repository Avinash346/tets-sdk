import React from "react";
import Header from "./Header";
import Home from "./Home"
import Billing from "./Billing"

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const Body = () => {
  return (
    <div>
      <Router>
      <div className="flex flex-col ">
        <Header />
      </div>
      
     

     <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/billing" element={<Billing />} />
        
      </Routes>
</Router>
    </div>
  );
};

export default Body;
