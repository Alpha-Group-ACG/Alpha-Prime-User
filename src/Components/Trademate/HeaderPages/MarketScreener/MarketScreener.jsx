import { Flex } from "antd";
import React from "react";
import "./MarketScreener.scss";
import CustomTabs from "../../../../ReusableComponents/CustomTabs/CustomTabs";
import TradingOpportunity from "../../SubHeaderPages/TradingOpportunity/TradingOpportunity";
import ValatilityAnalysis from "../../SubHeaderPages/ValatilityAnalysis/ValatilityAnalysis";
import Screener from "../../SubHeaderPages/Screener/Screener";
import ForexMatrix from "../../SubHeaderPages/ForexMatrix/ForexMatrix";
import TickerTape from "../../SubHeaderPages/TickerTape/TickerTape";
import MarketOverview from "../../SubHeaderPages/MarketOverview/MarketOverview";
import { useNavigate, useLocation, Routes, Route, Navigate } from "react-router-dom";

const MarketScreener = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const tabMap = {
    "trading-opportunity": "Trading Opportunity",
    "valatility-analysis": "Valatility Analysis",
    "screener": "Screener",
    "market-overview": "Market Overview",
    "forex-matrix": "Forex Matrix",
    "ticker-tape": "Ticker Tape",
  };

  const reverseTabMap = Object.entries(tabMap).reduce((acc, [path, label]) => {
    acc[label] = path;
    return acc;
  }, {});

  const currentPath = location.pathname.split("/").pop();
  const activeTab = tabMap[currentPath] || "Trading Opportunity";

  const SecondTabItems = [
    { label: "Trading Opportunity", key: "Trading Opportunity" },
    { label: "Valatility Analysis", key: "Valatility Analysis" },
    { label: "Screener", key: "Screener" },
    { label: "Market Overview", key: "Market Overview" },
    { label: "Forex Matrix", key: "Forex Matrix" },
    { label: "Ticker Tape", key: "Ticker Tape" },
  ];

  const handleTabChange = (key) => {
    const route = reverseTabMap[key];
    if (route) navigate(`/trademate/market-screener/${route}`);
  };

  return (
    <Flex className="market-screener" vertical>
      <Flex className="screener-first-container">
        <CustomTabs
          items={SecondTabItems}
          breakpoint={888}
          activeKey={activeTab}
          onChange={handleTabChange}
        />
      </Flex>

      <div className="tab-content">
        <Routes>
          <Route path="/" element={<Navigate to="trading-opportunity" replace />} />
          <Route path="trading-opportunity" element={<TradingOpportunity />} />
          <Route path="valatility-analysis" element={<ValatilityAnalysis />} />
          <Route path="screener" element={<Screener />} />
          <Route path="market-overview" element={<MarketOverview />} />
          <Route path="forex-matrix" element={<ForexMatrix />} />
          <Route path="ticker-tape" element={<TickerTape />} />
        </Routes>
      </div>
    </Flex>
  );
};

export default MarketScreener;
