import React from "react";
import "./Trademate.scss";
import { Flex } from "antd";
import SegmentedControl from "../../ReusableComponents/SegmentedControl/SegmentedControl";
import CustomTabs from "../../ReusableComponents/CustomTabs/CustomTabs";
import NormalButton from "../../ReusableComponents/Button/NormalButton/NormalButton";
import { ReactComponent as ShareIcon } from "../../Assets/Icons/ShareIcon.svg";

const Trademate = () => {
  const tabItems = [
    { label: "Market Screener ", key: "Market Screener " },
    { label: "Economic Calender", key: "Economic Calender" },
    { label: "Market News", key: "Market News" },
    { label: "Market Report", key: "Market Report" },
  ];

  const SecondTabItems = [
    { label: "Trading Opportunity ", key: "Trading Opportunity " },
    { label: "Valatility Analysis", key: "Valatility Analysis" },
    { label: "Screener", key: "Screener" },
    { label: "Market Overview", key: "Market Overview" },
    { label: "Forex Matrix", key: "Forex Matrix" },
    { label: "Ticker Tape", key: "Ticker Tape" },
  ];

  return (
    <Flex className="trademate">
      <Flex className="trademate-first-container">
        <CustomTabs
          items={tabItems}
          breakpoint={630}
          // activeKey={activeTab}
          // onChange={(key) => setActiveTab(key)}
        />
        <NormalButton text="Share" prefixIcon={<ShareIcon />} width="119px" />
      </Flex>
      <Flex className="trademate-second-container">
        <CustomTabs
          items={SecondTabItems}
          breakpoint={630}
          // activeKey={activeTab}
          // onChange={(key) => setActiveTab(key)}
        />
      </Flex>
      <Flex className="trademate-third-container">
        <SegmentedControl
          options={["Forex", "Commodities" , "Indicates" , "Settings", ]}
          defaultValue="Profit"
          // innerWidth={200}
          // onChange={(val) => setSelectedSegment(val)}
          borderRadiusSM={6}
          newClassName="round"
          className="lsb-segmented"
        />
      </Flex>
    </Flex>
  );
};

export default Trademate;
