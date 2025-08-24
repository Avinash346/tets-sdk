import React, { useState, useEffect } from "react";

const SimpleProfitDisplay = ({ className = "" }) => {
  const [profit, setProfit] = useState(0);

  const getTotalProfitLast24Hours = () => {
    try {
      const profits = JSON.parse(localStorage.getItem("parkingProfits") || "[]");
      const twentyFourHoursAgo = new Date();
      twentyFourHoursAgo.setHours(twentyFourHoursAgo.getHours() - 24);

      const last24HoursProfits = profits.filter((p) => {
        const profitDate = new Date(p.timestamp);
        return profitDate >= twentyFourHoursAgo;
      });

      return last24HoursProfits.reduce((total, p) => total + p.amount, 0);
    } catch {
      return 0;
    }
  };

  const updateProfit = () => {
    setProfit(getTotalProfitLast24Hours());
  };

  useEffect(() => {
    updateProfit();

    const handleProfitUpdate = () => updateProfit();

    window.addEventListener("profitUpdated", handleProfitUpdate);
    window.addEventListener("storage", handleProfitUpdate);

    const interval = setInterval(updateProfit, 60000);

    return () => {
      window.removeEventListener("profitUpdated", handleProfitUpdate);
      window.removeEventListener("storage", handleProfitUpdate);
      clearInterval(interval);
    };
  }, []);

  return (
    <span className={`font-bold text-black ${className}`}>
      ${profit}
    </span>
  );
};

export default SimpleProfitDisplay;
