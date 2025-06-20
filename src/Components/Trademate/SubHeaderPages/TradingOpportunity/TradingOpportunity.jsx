import { Flex } from "antd";
import React, { useState } from "react";
import "./TradingOpportunity.scss";
import SegmentedControl from "../../../../ReusableComponents/SegmentedControl/SegmentedControl";
import Forex from "../../../../Assets/Images/Forex.png";

const TradingOpportunity = () => {
  const [selectedSegment, setSelectedSegment] = useState(() => {
    return localStorage.getItem("tradingOpportunityTab") || "Forex";
  });

  return (
    <Flex className="trading-opportunity" vertical>
      <Flex className="trading-opportunity-container">
        <SegmentedControl
          options={["Forex", "Commodities", "Indicates", "Settings"]}
          value={selectedSegment}
          onChange={(val) => {
            setSelectedSegment(val);
            localStorage.setItem("tradingOpportunityTab", val);
          }}
          breakpoint={488}
          newClassName="round"
          className="lsb-segmented"
        />
      </Flex>

      {/* Conditionally render content based on selected segment */}
      {selectedSegment === "Forex" && (
        <iframe
          title="Forex"
          name="Forex"
          width={"100%"}
          height={"100%"}
        ></iframe>
      )}
      {selectedSegment === "Commodities" && (
        <iframe
          title="Commodities"
          name="Commodities"
          width={"100%"}
          height={"100%"}
        ></iframe>
      )}
      {selectedSegment === "Indicates" && (
        <iframe
          title="Indicates"
          name="Indicates"
          width={"100%"}
          height={"100%"}
        ></iframe>
      )}
      {selectedSegment === "Settings" && (
        <iframe
          title="Settings"
          name="Settings"
          width={"100%"}
          height={"100%"}
        ></iframe>
      )}
    </Flex>
  );
};

export default TradingOpportunity;
