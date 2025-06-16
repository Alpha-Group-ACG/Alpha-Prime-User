import React, { useState } from "react";
import LineChartWithLegend from "../../../ReusableComponents/LineChartWithLegend/LineChartWithLegend";
import SegmentedControl from "../../../ReusableComponents/SegmentedControl/SegmentedControl";
import AdvancedStatistics from "./AdvancedStatistics/AdvancedStatistics";
import TradesbyLots from "./TradesbyLots/TradesbyLots";
import "./AdvancedInsights.scss";
import { Flex } from "antd";

const AdvancedInsights = ({ accountInsights, acmetrics }) => {
  const [selectedSegment, setSelectedSegment] = useState("Advanced Statistics");

  return (
    <Flex className="advanced-insights">
      <Flex className="pages-segmenter">
        <SegmentedControl
          options={["Advanced Statistics", "Trades by Lots"]}
          defaultValue="Advanced Statistics"
          // innerWidth={200}
          onChange={(val) => setSelectedSegment(val)}
          // borderRadiusSM={6}
          newClassName="round"
          className="lsb-segmented"
        />
      </Flex>
      <Flex className="pages">
        {selectedSegment === "Advanced Statistics" && (
          <AdvancedStatistics
            accountInsights={accountInsights}
            acmetrics={acmetrics}
          />
        )}
        {selectedSegment === "Trades by Lots" && <TradesbyLots />}
      </Flex>
    </Flex>
  );
};

export default AdvancedInsights;
