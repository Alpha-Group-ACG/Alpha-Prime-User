import { Flex } from "antd";
import "./AcAnalysis.scss";
import { useState } from "react";
import SegmentedControl from "../../../ReusableComponents/SegmentedControl/SegmentedControl";
import CurveGraph from "../../../ReusableComponents/Graph/CurveGraph/CurveGraph";
import LongShortBalance from "./LongShortBalance/LongShortBalance";
import ResultByDays from "./ResultByDays/ResultByDays";
import LongShortComparison from "./LongShortComparison/LongShortComparison";
import TradingDaysAnalysis from "./TradingDaysAnalysis/TradingDaysAnalysis";
import ResultsByPositionSize from "./ResultsByPositionSize/ResultsByPositionSize";
import ResultsByTradeDuration from "./ResultsByTradeDuration/ResultsByTradeDuration";
import ResultsByOpenHour from "./ResultsByOpenHour/ResultsByOpenHour";

const AcAnalysis = () => {
  const [activeTab, setActiveTab] = useState("Long/Short Balance");
  const renderTabContent = () => {
    switch (activeTab) {
      case "Long/Short Balance":
        return <LongShortBalance />;
      case "Result by days":
        return <ResultByDays />;
      case "Long / Short Comparison":
        return <LongShortComparison />;
      case "Trading days Analysis":
        return <TradingDaysAnalysis />;
      case "Results by Position size":
        return <ResultsByPositionSize />;
      case "Results by Trade Duration":
        return <ResultsByTradeDuration />;
      case "Results by Open Hour":
        return <ResultsByOpenHour />;
      default:
        return null;
    }
  };

  return (
    <Flex className="ac-analysis-container">
      <Flex className="ac-analysis-segmented bb-generic">
        <SegmentedControl
          options={[
            "Long/Short Balance",
            "Result by days",
            "Long / Short Comparison",
            "Trading days Analysis",
            "Results by Position size",
            "Results by Trade Duration",
            "Results by Open Hour",
          ]}
          defaultValue="Long/Short Balance"
          // innerWidth="1000px"
          onChange={(val) => setActiveTab(val)}
          // innerWidth="1362px"
          breakpoint={1362}
          // borderRadiusSM={6}
          newClassName="round"
          className="ac-analysis-segmented bb-generic"
        />
      </Flex>

      <Flex className="analysis-tab-content">{renderTabContent()}</Flex>
    </Flex>
  );
};

export default AcAnalysis;
