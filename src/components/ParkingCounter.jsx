import React, { useState, useEffect } from "react";

const ParkingCounter = () => {
  const [parkedCarsCount, setParkedCarsCount] = useState(0);

  const getParkingDataCount = () => {
    try {
      const allKeys = Object.keys(localStorage);
      let count = 0;

      for (let key of allKeys) {
        try {
          const item = localStorage.getItem(key);
          const parsedItem = JSON.parse(item);

          if (parsedItem && parsedItem.registration && parsedItem.parkinglot) {
            count++;
          }
        } catch {
          continue;
        }
      }

      return count;
    } catch {
      return 0;
    }
  };

  const updateCount = () => {
    setParkedCarsCount(getParkingDataCount());
  };

  useEffect(() => {
    updateCount();

    const handleStorageChange = () => {
      updateCount();
    };

    const handleParkingUpdate = () => {
      updateCount();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("parkingDataUpdated", handleParkingUpdate);

    const interval = setInterval(updateCount, 30000);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("parkingDataUpdated", handleParkingUpdate);
      clearInterval(interval);
    };
  }, []);

  return parkedCarsCount;
};

export default ParkingCounter;
