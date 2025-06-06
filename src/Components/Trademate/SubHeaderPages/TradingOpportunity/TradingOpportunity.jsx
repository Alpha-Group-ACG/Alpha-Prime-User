import { Flex } from "antd";
import React, { useState } from "react";
import "./TradingOpportunity.scss";
import SegmentedControl from "../../../../ReusableComponents/SegmentedControl/SegmentedControl";
import Forex from "../../../../Assets/Images/Forex.png";

const TradingOpportunity = () => {
  const [selectedSegment, setSelectedSegment] = useState("Forex");

  return (
    <Flex className="trading-opportunity" vertical>
      <Flex className="trading-opportunity-container">
        <SegmentedControl
          options={["Forex", "Commodities", "Indicates", "Settings"]}
          defaultValue="Forex"
        //   borderRadiusSM={6}
          breakpoint={488}
          newClassName="round"
          className="lsb-segmented"
          onChange={(val) => setSelectedSegment(val)}
        />
      </Flex>

      {/* Conditionally render content based on selected segment */}
      {selectedSegment === "Forex" && (
        <iframe
          title="Forex"
          name="Forex"
          // src=""
          width={"100%"}
          height={"100%"}
        ></iframe>
      )}
      {selectedSegment === "Commodities" && (
        <iframe
          title="Commodities"
          name="Commodities"
          //   src=""
          width={"100%"}
          height={"100%"}
        ></iframe>
      )}
      {selectedSegment === "Indicates" && (
        <iframe
          title="Indicates"
          name="Indicates"
          //   src=""
          width={"100%"}
          height={"100%"}
        ></iframe>
      )}
      {selectedSegment === "Settings" && (
        <iframe
          title="Settings"
          name="Settings"
          //   src=""
          width={"100%"}
          height={"100%"}
        ></iframe>
      )}
    </Flex>
  );
};

export default TradingOpportunity;
