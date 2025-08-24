import React from "react";
import Parking from "./Parking";

const Main = () => {
  return (
    <div className="  grid grid-cols-12 h-8/11  ">
      <div className="col-span-12 w-full md:w-11/12 bg-white justify-self-center ">
        <div className="m-4 flex justify-end">
          <div className="mx-2">
            <span className=" inline-block w-2 h-2 mx-2 bg-gray-300"></span>
            <span>Avilable</span>
          </div>
          <div className="mx-2">
            <span className=" inline-block w-2 h-2 mx-2 bg-black"></span>
            <span>Occupied</span>
          </div>
        </div>

        <Parking />
      </div>
    </div>
  );
};

export default Main;
