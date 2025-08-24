import React, { useState, useEffect } from "react";
import Form from "./Form";
import { Plus, CarFront } from "lucide-react";

const Parking = () => {
  const [slots, setSlots] = useState("");
  const [ids, setIds] = useState("");
  const [ParkingData, setParkingData] = useState([]);

  const handleformdata = (value) => {
    setSlots("true");
    setIds(value);
  };

  const rows = ["A", "B", "C", "D"];
  const gridData = [];
  let idCounter = 1;

  rows.forEach((row) => {
    for (let col = 1; col <= 6; col++) {
      gridData.push({
        id: idCounter,
        placeholder: `${row}${col}`,
        dateCreated: null,
        registrationNumber: null,
        symbol: null,
      });
      idCounter++;
    }
  });

  
  const loadParkingData = () => {
    const allData = Object.keys(localStorage)
      .map((key) => {
        try {
          const item = JSON.parse(localStorage.getItem(key));
          return {
            id: key,
            content: item,
          };
        } catch (error) {
          console.error(`Could not parse data for key "${key}":`, error);
          return null;
        }
      })
      .filter((item) => item !== null);
    setParkingData(allData);
  };

  useEffect(() => {
    loadParkingData(); 
  }, []);

//  console.log(ParkingData);

  return (
    <div className="flex justify-center items-center w-full">
      <div className=" grid grid-cols-12 ">
        {gridData.map((spot) => {
          return (
            <div
              key={spot.id}
              onClick={() => handleformdata(spot.id)}
              className={`w-16 h-14 border broder-gray-700 md:w-28 md:h-20  md:col-span-2 col-span-4  rounded-md p-1 m-1  ${
                ParkingData.find((p) => p.id === spot.id.toString())
                  ? "bg-black"
                  : "bg-gray-300"
              } `}
            >
              <div>
                <div
                  className={`text-center text-xs md:text-md ${
                    ParkingData.find((p) => p.id === spot.id.toString())
                      ? "text-white"
                      : "text-black"
                  }`}
                >
                  {spot.placeholder}
                </div>
                <div className="justify-self-center">
                  {ParkingData.find((p) => p.id === spot.id.toString()) ? (
                    <CarFront color="white" />
                  ) : (
                    <Plus />
                  )}
                </div>
                <div className="text-white text-[8px] md:text-sm justify-self-center">
                  {ParkingData.find((p) => p.id === spot.id.toString())?.content
                    .registration || null}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="justify-center items-center">
        {slots && (
          <Form
            id={ids}
            cancel={() => {
              setSlots(false);
              loadParkingData();
            }}
          />
        )}
      </div>
    </div>
  );
};

export default Parking;