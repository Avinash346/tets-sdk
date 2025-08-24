import React, { useEffect, useState } from "react";
import { Rows4, Printer, CarFront } from "lucide-react";

const searchParkingByRegistration = (registrationQuery) => {
  if (!registrationQuery) {
    return null;
  }

  const cleanQuery = registrationQuery.trim();

  try {
    const allKeys = Object.keys(localStorage);

    for (let key of allKeys) {
      try {
        const item = localStorage.getItem(key);
        const parsedItem = JSON.parse(item);

        if (parsedItem && parsedItem.registration) {
          const registrationInStorage = parsedItem.registration.trim();
          if (registrationInStorage === cleanQuery) {
            return parsedItem;
          }
        }
      } catch {
        continue;
      }
    }

    return null;
  } catch {
    return null;
  }
};

// Add profit tracking function
const addProfitToStorage = (amount) => {
  try {
    const profits = JSON.parse(localStorage.getItem("parkingProfits") || "[]");
    
    profits.push({
      amount: amount,
      timestamp: new Date().toISOString()
    });
    
    localStorage.setItem("parkingProfits", JSON.stringify(profits));
    
    // Trigger profit update event
    window.dispatchEvent(new CustomEvent("profitUpdated"));
  } catch (error) {
    console.error("Error adding profit to storage:", error);
  }
};

const Billing = () => {
  const [carReg, setCarReg] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [exitTime, setExitTime] = useState("");

  const handleInputChange = (e) => {
    setCarReg(e.target.value);
  };

  const handelbilling = (e) => {
    e.preventDefault();
    const data = searchParkingByRegistration(carReg);

    if (data) {
      setSearchResult(data);
      setExitTime(new Date().toLocaleString());
      setCarReg("");
    } else {
      setSearchResult(null);
      alert("Car not found!");
      setCarReg("");
    }
  };

  const calculateDuration = (entryDate) => {
    if (!entryDate) return "N/A";

    try {
      const entry = new Date(entryDate);
      const exit = new Date();
      const durationMs = exit.getTime() - entry.getTime();

      const hours = Math.floor(durationMs / (1000 * 60 * 60));
      const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));

      return `${hours}h ${minutes}m`;
    } catch {
      return "N/A";
    }
  };

  const handlePrintReceipt = () => {
    if (!searchResult) {
      alert("No receipt to print! Please search for a car first.");
      return;
    }

    const printWindow = window.open("", "_blank");
    const receiptHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Parking Receipt</title>
        <style>
          body { 
            font-family: Arial, sans-serif; 
            padding: 20px; 
            max-width: 400px; 
            margin: 0 auto;
          }
          .header { 
            text-align: center; 
            border-bottom: 2px solid #000; 
            padding-bottom: 10px; 
            margin-bottom: 20px;
          }
          .row { 
            display: flex; 
            justify-content: space-between; 
            padding: 5px 0; 
            border-bottom: 1px solid #ccc;
          }
          .total { 
            font-weight: bold; 
            font-size: 18px; 
            margin-top: 10px;
            border-top: 2px solid #000;
            padding-top: 10px;
          }
          .divider { 
            border-top: 2px solid #000; 
            margin: 15px 0; 
          }
          @media print {
            body { margin: 0; padding: 10px; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h2>PARKING RECEIPT</h2>
          <p>Thank you for parking with us!</p>
        </div>
        
        <div class="row">
          <span>Registration Number:</span>
          <span><strong>${searchResult.registration}</strong></span>
        </div>
        
        <div class="row">
          <span>Parking Slot:</span>
          <span><strong>${searchResult.parkinglot}</strong></span>
        </div>
        
        <div class="row">
          <span>Entry Time:</span>
          <span>${new Date(searchResult.entryDate).toLocaleString()}</span>
        </div>
        
        <div class="row">
          <span>Exit Time:</span>
          <span>${exitTime}</span>
        </div>
        
        <div class="row">
          <span>Duration:</span>
          <span><strong>${calculateDuration(searchResult.entryDate)}</strong></span>
        </div>
        
        <div class="divider"></div>
        
        <div class="row">
          <span>Initial 30 seconds:</span>
          <span>$5</span>
        </div>
        
        <div class="row">
          <span>Additional intervals (${getAdditionalIntervals(searchResult.entryDate)} × 10 sec):</span>
          <span>${getAdditionalFee(searchResult.entryDate)}</span>
        </div>
        
        <div class="row total">
          <span>TOTAL AMOUNT:</span>
          <span>${calculateFee(searchResult.entryDate)}</span>
        </div>
        
        <div style="text-align: center; margin-top: 20px; font-size: 12px;">
          <p>Receipt generated on: ${new Date().toLocaleString()}</p>
          <p>Have a great day!</p>
        </div>
      </body>
      </html>
    `;

    printWindow.document.write(receiptHTML);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };

  const handleCloseParking = () => {
    if (!searchResult) {
      alert("No parking to close! Please search for a car first.");
      return;
    }

    const totalAmount = calculateFee(searchResult.entryDate);
    
    const confirmClose = window.confirm(
      `Are you sure you want to close parking for:\n\nRegistration: ${searchResult.registration}\nSlot: ${searchResult.parkinglot}\nTotal Amount: $${totalAmount}\n\nThis will remove the car from the parking lot.`
    );

    if (confirmClose) {
      try {
        localStorage.removeItem(searchResult.id.toString());

        // Add profit to storage before clearing the search result
        addProfitToStorage(totalAmount);

        const slotNumber = searchResult.parkinglot;
        const registrationNumber = searchResult.registration;

        setSearchResult(null);
        setCarReg("");
        setExitTime("");

        alert(`Parking closed successfully!\n\nSlot ${slotNumber} is now available.\nTotal charged: $${totalAmount}`);

        window.dispatchEvent(new CustomEvent("parkingDataUpdated", { 
          detail: { action: "removed", id: searchResult.id, slot: slotNumber } 
        }));
      } catch (error) {
        console.error("Error closing parking:", error);
        alert("Error closing parking. Please try again.");
      }
    }
  };

  const calculateFee = (entryDate) => {
    if (!entryDate) return 0;
    
    try {
      const entry = new Date(entryDate);
      const exit = new Date();
      const durationMs = exit.getTime() - entry.getTime();
      const totalSeconds = Math.floor(durationMs / 1000);
      
      if (totalSeconds <= 0) return 5;
      
      if (totalSeconds <= 30) {
        return 5;
      } else {
        const additionalSeconds = totalSeconds - 30;
        const additional10SecondIntervals = Math.ceil(additionalSeconds / 10);
        return 5 + (additional10SecondIntervals * 1);
      }
    } catch {
      return 0;
    }
  };

  const getAdditionalFee = (entryDate) => {
    if (!entryDate) return 0;
    
    try {
      const entry = new Date(entryDate);
      const exit = new Date();
      const durationMs = exit.getTime() - entry.getTime();
      const totalSeconds = Math.floor(durationMs / 1000);
      
      if (totalSeconds <= 30) return 0;
      
      const additionalSeconds = totalSeconds - 30;
      const additional10SecondIntervals = Math.ceil(additionalSeconds / 10);
      return additional10SecondIntervals * 1;
    } catch {
      return 0;
    }
  };

  const getAdditionalIntervals = (entryDate) => {
    if (!entryDate) return 0;
    
    try {
      const entry = new Date(entryDate);
      const exit = new Date();
      const durationMs = exit.getTime() - entry.getTime();
      const totalSeconds = Math.floor(durationMs / 1000);
      
      if (totalSeconds <= 30) return 0;
      
      const additionalSeconds = totalSeconds - 30;
      return Math.ceil(additionalSeconds / 10);
    } catch {
      return 0;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sm:pt-20 pb-8 px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto">
          <div className="w-full lg:w-1/2">
            <div className="border rounded-md border-gray-400 p-4 md:p-6 bg-white shadow-sm h-full flex flex-col">
              <form onSubmit={handelbilling} className="flex-1 flex flex-col">
                <div className="space-y-4 flex-1">
                  <h1 className="text-lg md:text-xl font-bold">Generate Receipt</h1>
                  <div className="flex-1 flex flex-col justify-center">
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm md:text-base mb-2">Car Registration Number</p>
                        <input
                          className="w-full p-3 border border-gray-300 rounded-md text-sm md:text-base focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          type="text"
                          placeholder="Enter Registration Number"
                          value={carReg}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <button 
                        type="submit"
                        className="w-full flex items-center justify-center bg-black text-white p-3 rounded-md hover:bg-gray-800 transition-colors"
                      >
                        <Rows4 className="w-4 h-4 mr-2" />
                        Generate Receipt
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="border rounded-md border-gray-400 p-4 md:p-6 bg-white shadow-sm h-full flex flex-col">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-4">
                <h1 className="text-lg md:text-xl font-bold text-center sm:text-left">
                  Receipt Preview
                </h1>
                <div className="flex gap-2 justify-center sm:justify-end">
                  <button 
                    type="button"
                    onClick={handlePrintReceipt}
                    disabled={!searchResult}
                    className={`flex items-center px-4 py-2 border border-gray-400 rounded text-sm whitespace-nowrap transition-colors ${
                      searchResult 
                        ? "hover:bg-gray-50 text-black" 
                        : "text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    <Printer className="w-4 h-4 mr-1 flex-shrink-0" />
                    Print
                  </button>
                  <button 
                    type="button"
                    onClick={handleCloseParking}
                    disabled={!searchResult}
                    className={`flex items-center px-4 py-2 rounded text-sm whitespace-nowrap transition-colors ${
                      searchResult 
                        ? "bg-black text-white hover:bg-gray-800" 
                        : "bg-gray-400 text-gray-600 cursor-not-allowed"
                    }`}
                  >
                    <CarFront className="w-4 h-4 mr-1 flex-shrink-0" />
                    Close Parking
                  </button>
                </div>
              </div>

              <div className="border border-gray-500 rounded bg-gray-200 p-4 flex-1 flex flex-col">
                <h1 className="text-center text-lg md:text-xl font-bold mb-4">
                  Parking Receipt
                </h1>
                <div className="space-y-3 flex-1">
                  <div className="flex justify-between items-center py-2">
                    <p className="text-sm md:text-base font-medium">Registration Number</p>
                    <p className="text-sm md:text-base">{searchResult?.registration || "---"}</p>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <p className="text-sm md:text-base font-medium">Parking Slot</p>
                    <p className="text-sm md:text-base">{searchResult?.parkinglot || "---"}</p>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <p className="text-sm md:text-base font-medium">Entry Time</p>
                    <p className="text-sm md:text-base">
                      {searchResult?.entryDate ? new Date(searchResult.entryDate).toLocaleString() : "---"}
                    </p>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <p className="text-sm md:text-base font-medium">Exit Time</p>
                    <p className="text-sm md:text-base">{exitTime || "---"}</p>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <p className="text-sm md:text-base font-medium">Duration</p>
                    <p className="text-sm md:text-base font-semibold">
                      {searchResult ? calculateDuration(searchResult.entryDate) : "---"}
                    </p>
                  </div>
                </div>
                <div className="mt-auto">
                  <hr className="w-full mx-auto border-t-2 border-gray-300 my-4" />
                  <div className="space-y-2">
                    <div className="flex justify-between items-center py-1">
                      <p className="text-sm md:text-base">Initial 30 seconds</p>
                      <p className="text-sm md:text-base">$5</p>
                    </div>
                    <div className="flex justify-between items-center py-1">
                      <p className="text-sm md:text-base">
                        Additional intervals ({searchResult ? getAdditionalIntervals(searchResult.entryDate) : 0} × 10 sec)
                      </p>
                      <p className="text-sm md:text-base">
                        ${searchResult ? getAdditionalFee(searchResult.entryDate) : 0}
                      </p>
                    </div>
                  </div>
                  <hr className="w-full mx-auto border-t-2 border-gray-300 my-4" />
                  <div className="flex justify-between items-center py-2">
                    <p className="text-base md:text-lg font-bold">Total Amount</p>
                    <p className="text-base md:text-lg font-bold text-black">
                      ${searchResult ? calculateFee(searchResult.entryDate) : 0}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Billing;
