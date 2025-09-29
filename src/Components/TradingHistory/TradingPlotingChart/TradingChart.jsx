import { useState } from "react";
import CandleStickChart from "./CandleStickChart.jsx";
import TradeDetailsCard from "./TradeDetailsCard.jsx";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

// Utility to get start and end of day for a given date string (now for open and close times)
const getDayRange = (openTime, closeTime) => {
  if (!openTime && !closeTime) return { start: undefined, end: undefined };
  // Prefer openTime, fallback to closeTime
  const dateString = openTime || closeTime;
  const datePart = dateString.split("T")[0];
  return {
    start: `${datePart}T00:00:00`,
    end: `${datePart}T23:59:59`,
  };
};

const TradingPlotChart = () => {
  useLocation();

  let tradeData = useSelector((state) => state.accountMetrics?.tradingDetails);
  console.log(tradeData, "tradeDatatradeData");

  // Extract required fields for CandleStickChart
  const symbol = tradeData?.symbol;
  const openTrade = tradeData?.open_time;
  const closeTrade = tradeData?.close_time;

  const { start: startDate, end: endDate } = getDayRange(openTrade, closeTrade);
  // You can adjust timeFrame and color as needed
  const color = (tradeData?.pnl || 0) > 0 ? "#26a69a" : "#ef5350";

  const [theme, setTheme] = useState("dark"); // 'light' or 'dark'

  // Function to toggle theme
  const handleThemeToggle = () => setTheme(theme === "dark" ? "light" : "dark");
  const [maeMfedetails, setMaeMfedetails] = useState();

  return (
    <div className={`view-trade-container ${theme}-mode`}>
      <CandleStickChart
        symbol={symbol}
        startDate={startDate}
        endDate={endDate}
        color={color}
        tradeData={tradeData}
        theme={theme}
        handleThemeToggle={handleThemeToggle}
        setMaeMfedetails={setMaeMfedetails}
      />
      {/* Optionally, show trade details below the chart */}
      <TradeDetailsCard trade={tradeData} maeMfedetails={maeMfedetails} />
    </div>
  );
};

export default TradingPlotChart;
