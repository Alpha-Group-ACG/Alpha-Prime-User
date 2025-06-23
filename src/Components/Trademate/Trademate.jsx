import React from "react";
import "./Trademate.scss";
import { Flex } from "antd";
import { useLocation, useNavigate, Routes, Route, Navigate } from "react-router-dom";
import CustomTabs from "../../ReusableComponents/CustomTabs/CustomTabs";
import NormalButton from "../../ReusableComponents/Button/NormalButton/NormalButton";
import { ReactComponent as ShareIcon } from "../../Assets/Icons/ShareIcon.svg";
import MarketScreener from "./HeaderPages/MarketScreener/MarketScreener";
import EconomicCalender from "./HeaderPages/EconomicCalender/EconomicCalender";
import MarketNews from "./HeaderPages/MarketNews/MarketNews";
import MarketReport from "./HeaderPages/MarketReport/MarketReport";
import TradingViewChart from "../TradingViewChart/TradingViewChart";

const Trademate = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const tabPathMap = {
    "market-screener": "Market Screener",
    "economic-calendar": "Economic Calender",
    "market-news": "Market News",
    "market-report": "Market Report",
    "trading-view-chart": "Trading View Chart",
  };

  const pathSegment = location.pathname.replace(/\/$/, "").split("/").pop();
  const activeTab = tabPathMap[pathSegment] || "Market Screener";

  const handleTabChange = (key) => {
    const routeMap = {
      "Market Screener": "market-screener",
      "Economic Calender": "economic-calendar",
      "Market News": "market-news",
      "Market Report": "market-report",
      "Trading View Chart": "trading-view-chart",
    };
    navigate(`/trademate/${routeMap[key]}`);
  };

  const tabItems = [
    { label: "Market Screener", key: "Market Screener" },
    { label: "Economic Calender", key: "Economic Calender" },
    { label: "Market News", key: "Market News" },
    { label: "Market Report", key: "Market Report" },
    { label: "Trading View Chart", key: "Trading View Chart" },
  ];

  return (
    <Flex className="trademate" vertical>
      <Flex className="trademate-first-container">
        <CustomTabs
          items={tabItems}
          breakpoint={738}
          activeKey={activeTab}
          onChange={handleTabChange}
        />
        <NormalButton text="Share" prefixIcon={<ShareIcon />} width="119px" />
      </Flex>

      <div className="tab-content">
        <Routes>
          <Route path="/" element={<Navigate to="market-screener" replace />} />
          <Route path="market-screener/*" element={<MarketScreener />} />
          <Route path="economic-calendar" element={<EconomicCalender />} />
          <Route path="market-news" element={<MarketNews />} />
          <Route path="market-report" element={<MarketReport />} />
          <Route path="trading-view-chart" element={<TradingViewChart />} />
          <Route path="*" element={<Navigate to="market-screener" replace />} />
        </Routes>
      </div>
    </Flex>
  );
};

export default Trademate;
