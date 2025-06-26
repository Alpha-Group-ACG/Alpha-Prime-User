import React, { useState } from "react";
import LineChartWithLegend from "../../../ReusableComponents/LineChartWithLegend/LineChartWithLegend";
import SegmentedControl from "../../../ReusableComponents/SegmentedControl/SegmentedControl";
import AdvancedStatistics from "./AdvancedStatistics/AdvancedStatistics";
import TradesbyLots from "./TradesbyLots/TradesbyLots";
import "./AdvancedInsights.scss";
import { Flex } from "antd";

const AdvancedInsights = ({ accountAnalysis, metrics }) => {
  const [selectedSegment, setSelectedSegment] = useState(() => {
    return localStorage.getItem("advancedInsightsTab") || "Advanced Statistics";
  });

  return (
    <Flex className="advanced-insights">
      <Flex className="pages-segmenter">
        <SegmentedControl
          options={["Advanced Statistics", "Trades by Lots"]}
          value={selectedSegment}
          onChange={(val) => {
            setSelectedSegment(val);
            localStorage.setItem("advancedInsightsTab", val);
          }}
          newClassName="round"
          className="lsb-segmented"
        />
      </Flex>
      <Flex className="pages">
        {selectedSegment === "Advanced Statistics" && (
          <AdvancedStatistics
            accountAnalysis={accountAnalysis}
            metrics={metrics}
          />
        )}
        {selectedSegment === "Trades by Lots" && (
          <TradesbyLots accountAnalysis={accountAnalysis} />
        )}
      </Flex>
    </Flex>
  );
};

export default AdvancedInsights;
