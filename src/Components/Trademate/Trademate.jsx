import React, { useState } from "react";
import "./Trademate.scss";
import { Flex } from "antd";
import SegmentedControl from "../../ReusableComponents/SegmentedControl/SegmentedControl";
import CustomTabs from "../../ReusableComponents/CustomTabs/CustomTabs";
import NormalButton from "../../ReusableComponents/Button/NormalButton/NormalButton";
import { ReactComponent as ShareIcon } from "../../Assets/Icons/ShareIcon.svg";
import MarketScreener from "./HeaderPages/MarketScreener/MarketScreener";
import EconomicCalender from "./HeaderPages/EconomicCalender/EconomicCalender";
import MarketNews from "./HeaderPages/MarketNews/MarketNews";
import MarketReport from "./HeaderPages/MarketReport/MarketReport";

const Trademate = () => {
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("trademateActiveTab") || "Market Screener";
  });

  const renderTabContent = () => {
    switch (activeTab) {
      case "Market Screener":
        return <MarketScreener />;
      case "Economic Calender":
        return <EconomicCalender />;
      case "Market News":
        return <MarketNews />;
      case "Market Report":
        return <MarketReport />;
      default:
        return null;
    }
  };

  const tabItems = [
    { label: "Market Screener", key: "Market Screener" },
    { label: "Economic Calender", key: "Economic Calender" },
    { label: "Market News", key: "Market News" },
    { label: "Market Report", key: "Market Report" },
  ];

  return (
    <Flex className="trademate">
      <Flex className="trademate-first-container">
        <CustomTabs
          items={tabItems}
          breakpoint={738}
          activeKey={activeTab}
          onChange={(key) => {
            setActiveTab(key);
            localStorage.setItem("trademateActiveTab", key);
          }}
        />
        <NormalButton text="Share" prefixIcon={<ShareIcon />} width="119px" />
      </Flex>
      <Flex className="tab-content">{renderTabContent()}</Flex>
    </Flex>
  );
};

export default Trademate;
