import { Flex } from "antd";
import React, { useState } from "react";
import "./MarketScreener.scss";
import CustomTabs from "../../../../ReusableComponents/CustomTabs/CustomTabs";
import SegmentedControl from "../../../../ReusableComponents/SegmentedControl/SegmentedControl";
import TradingOpportunity from "../../SubHeaderPages/TradingOpportunity/TradingOpportunity";
import ValatilityAnalysis from "../../SubHeaderPages/ValatilityAnalysis/ValatilityAnalysis";
import Screener from "../../SubHeaderPages/Screener/Screener";
import ForexMatrix from "../../SubHeaderPages/ForexMatrix/ForexMatrix";
import TickerTape from "../../SubHeaderPages/TickerTape/TickerTape";
import MarketOverview from "../../SubHeaderPages/MarketOverview/MarketOverview";

const MarketScreener = () => {
  const [activeTab, setActiveTab] = useState(() => {
    return (
      localStorage.getItem("marketScreenerActiveTab") || "Trading Opportunity"
    );
  });

  const renderTabContent = () => {
    switch (activeTab) {
      case "Trading Opportunity":
        return <TradingOpportunity />;
      case "Valatility Analysis":
        return <ValatilityAnalysis />;
      case "Screener":
        return <Screener />;
      case "Market Overview":
        return <MarketOverview />;
      case "Forex Matrix":
        return <ForexMatrix />;
      case "Ticker Tape":
        return <TickerTape />;
      default:
        return null;
    }
  };

  const SecondTabItems = [
    { label: "Trading Opportunity", key: "Trading Opportunity" },
    { label: "Valatility Analysis", key: "Valatility Analysis" },
    { label: "Screener", key: "Screener" },
    { label: "Market Overview", key: "Market Overview" },
    { label: "Forex Matrix", key: "Forex Matrix" },
    { label: "Ticker Tape", key: "Ticker Tape" },
  ];

  return (
    <Flex className="market-screener">
      <Flex className="screener-first-container">
        <CustomTabs
          items={SecondTabItems}
          breakpoint={888}
          activeKey={activeTab}
          onChange={(key) => {
            setActiveTab(key);
            localStorage.setItem("marketScreenerActiveTab", key);
          }}
        />
      </Flex>
      <Flex className="tab-content">{renderTabContent()}</Flex>
    </Flex>
  );
};

export default MarketScreener;
