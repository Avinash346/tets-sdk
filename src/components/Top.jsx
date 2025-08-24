import React from "react";
import img1 from "../assets/car.svg";
import img2 from "../assets/correct.png";
import img3 from "../assets/square.svg";
import img4 from "../assets/doller.png";
import SimpleProfitDisplay from "./SimpleProfitDisplay";
import ParkingCounter from "./ParkingCounter";

// flex flex-wrap justify-between
const Top = () => {
  const parkedCars = ParkingCounter();
  const availableSpaces = 24 - parkedCars;
  return (
    <div>
      <div className=" grid  md:grid-cols-2 lg:grid-cols-4 gap-2 p-2 m-4 h-auto">
        <div className="rounded-md bg-white  h-16 grid grid-cols-12">
          <div className="col-span-1 my-auto mx-auto">
            <img src={img1} alt="" className="h-8 my-auto" />
          </div>
          <div className="px-2 mx-2 my-auto">
            <div className="text-md whitespace-nowrap">Total Slots</div>
            <div className="font-bold">24</div>
          </div>
        </div>

        <div className=" rounded-md bg-white h-16 grid grid-cols-12 ">
          <div className="col-span-1 my-auto mx-auto">
            <img src={img2} alt="" className="h-8 my-auto" />
          </div>
          <div className="px-2 mx-2 my-auto col-span-11">
            <p className="text-md"> Occupied </p>
            <p className="font-bold">{parkedCars}</p>
          </div>
        </div>

        <div className="  rounded-md  bg-white h-16 grid grid-cols-12">
          <div className="col-span-1 my-auto">
            <img src={img3} alt="" className="h-4 my-auto mx-auto" />
          </div>
          <div className="px-2 mx-2 my-auto col-span-11 ">
            <p className="text-md"> Avilable</p>
            <p className="font-bold">{availableSpaces}</p>
          </div>
        </div>

        <div className=" rounded-md  bg-white h-16 grid grid-cols-12">
          <div className="col-span-1 my-auto">
            <img src={img4} alt="" className="h-4 mx-auto" />
          </div>
          <div className="px-2 mx-2 my-auto col-span-11">
            <p className="text-md "> Today's Revenue</p>
            <p className="font-bold">{<SimpleProfitDisplay />}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Top;
