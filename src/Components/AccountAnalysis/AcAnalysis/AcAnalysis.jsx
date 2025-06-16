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

const AcAnalysis = ({ accountAnalysis }) => {
  const [activeTab, setActiveTab] = useState("Long/Short Balance");
  const renderTabContent = () => {
    switch (activeTab) {
      case "Long/Short Balance":
        return <LongShortBalance accountAnalysis={accountAnalysis} />;
      case "Result by days":
        return <ResultByDays accountAnalysis={accountAnalysis} />;
      case "Long / Short Comparison":
        return <LongShortComparison accountAnalysis={accountAnalysis} />;
      case "Trading days Analysis":
        return <TradingDaysAnalysis accountAnalysis={accountAnalysis} />;
      case "Results by Position size":
        return <ResultsByPositionSize accountAnalysis={accountAnalysis} />;
      case "Results by Trade Duration":
        return <ResultsByTradeDuration accountAnalysis={accountAnalysis} />;
      case "Results by Open Hour":
        return <ResultsByOpenHour accountAnalysis={accountAnalysis} />;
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
          onChange={(val) => setActiveTab(val)}
          breakpoint={1362}
          newClassName="round"
          className="ac-analysis-segmented bb-generic"
        />
      </Flex>

      <Flex className="analysis-tab-content">{renderTabContent()}</Flex>
    </Flex>
  );
};

export default AcAnalysis;
