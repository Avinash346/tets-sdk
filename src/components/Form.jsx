import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

const Form = ({ cancel, id }) => {
  const [parkingData, setParkingData] = useState([]);

  // Format date to show only essential parts
  const formatDisplayDate = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  };

  const handlesubmit = (e) => {
    e.preventDefault();
    const parkinglot = document.querySelector(".parkinglot").value;
    const registration = document.querySelector(".registration").value;
    const entryDate = new Date().toISOString();
    
    console.log(parkinglot, registration);
    
    const data = {
      id,
      parkinglot,
      registration,
      entryDate,
    };
    
    const jsondata = JSON.stringify(data);
    
    if (data.id) {
      localStorage.setItem(data.id.toString(), jsondata);
      
      // Trigger update event so other components know about the change
      window.dispatchEvent(new CustomEvent("parkingDataUpdated", {
        detail: { action: "added", id: data.id, data: data }
      }));
    }
    
    console.log(JSON.parse(jsondata));
    cancel();
  };

  return (
    <div className="fixed bg-white/30 inset-0 flex justify-center items-center p-2">
      <form
        onSubmit={handlesubmit}
        className="w-11/12 h-auto max-h-[90vh] sm:w-4/12 bg-white border-2 border-gray-300 rounded-lg overflow-y-auto"
      >
        <div className="flex justify-between p-2 mt-4">
          <h1 className="font-bold text-lg sm:text-xl">Add Car Registration</h1>
          <p onClick={cancel} className="cursor-pointer">
            <X />
          </p>
        </div>

        <div className="w-full h-2 my-4 bg-gray-300 rounded-full md:h-1"></div>

        <div className="p-2 flex flex-col">
          <div className="flex flex-col m-3">
            <p className="text-sm sm:text-lg font-medium mx-5 sm:mx-11 m-2">
              Parking Lot
            </p>
            <input
              type="text"
              className="w-4/5 h-10 sm:h-12 border-gray-300 bg-gray-200 rounded-md p-2 mx-auto parkinglot text-sm sm:text-base"
              required
            />
          </div>
          <div className="flex flex-col m-3">
            <p className="text-sm sm:text-lg font-medium mx-5 sm:mx-11">
              Car Registration Number
            </p>
            <input
              type="text"
              placeholder="Enter Registration Number"
              className="w-4/5 h-10 sm:h-12 bg-gray-300 rounded-md p-2 mx-auto registration text-sm sm:text-base"
              required
            />
          </div>
        </div>

        <div className="text-sm sm:text-lg font-medium mx-10 sm:mx-16">
          Entry Time: {formatDisplayDate()}
        </div>

        <div className="w-full h-2 my-4 bg-gray-300 rounded-full md:h-1"></div>

        <div className="flex flex-row justify-end md:mt-8 p-2">
          <button
            type="button"
            onClick={cancel}
            className="w-16 sm:w-24 h-8 sm:h-10 text-xs sm:text-base border border-gray-300 rounded-lg mx-1 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="w-20 sm:w-30 h-8 sm:h-10 text-xs sm:text-base px-2 sm:px-4 border rounded-lg bg-black text-white border-black mx-2 sm:mx-6 hover:bg-gray-800 transition-colors"
          >
            Assign Car
          </button>
        </div>
      </form>
    </div>
  );
};

export default Form;
