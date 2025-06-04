import { Flex } from "antd";
import React, { useState } from "react";
import "./TradingOpportunity.scss";
import SegmentedControl from "../../../../ReusableComponents/SegmentedControl/SegmentedControl";

const TradingOpportunity = () => {
  const [selectedSegment, setSelectedSegment] = useState("Forex");

  return (
    <Flex className="trading-opportunity" vertical>
      <Flex className="trading-opportunity-container">
        <SegmentedControl
          options={["Forex", "Commodities", "Indicates", "Settings"]}
          defaultValue="Forex"
          borderRadiusSM={6}
          breakpoint={488}
          newClassName="round"
          className="lsb-segmented"
          onChange={(val) => setSelectedSegment(val)}
        />
      </Flex>

      {/* Conditionally render content based on selected segment */}
      {selectedSegment === "Forex" && <p>Forex content goes here</p>}
      {selectedSegment === "Commodities" && <p>Commodities content goes here</p>}
      {selectedSegment === "Indicates" && <p>Indicates content goes here</p>}
      {selectedSegment === "Settings" && <p>Settings content goes here</p>}
    </Flex>
  );
};

export default TradingOpportunity;
