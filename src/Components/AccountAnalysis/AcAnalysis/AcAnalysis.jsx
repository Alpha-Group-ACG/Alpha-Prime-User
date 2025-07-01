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

// Tab configuration for maintainability
const TAB_CONFIG = [
  { label: "Long/Short Balance", value: 1, key: "longShortBalance" },
  { label: "Result by days", value: 2, key: "resultByDays" },
  { label: "Long / Short Comparison", value: 3, key: "longShortComparison" },
  { label: "Trading days Analysis", value: 4, key: "tradingDaysAnalysis" },
  { label: "Results by Position size", value: 5, key: "resultsByPositionSize" },
  {
    label: "Results by Trade Duration",
    value: 6,
    key: "resultsByTradeDuration",
  },
  { label: "Results by Open Hour", value: 7, key: "resultsByOpenHour" },
];

const AcAnalysis = ({ accountAnalysis }) => {
  const [activeTab, setActiveTab] = useState(TAB_CONFIG[0].value);

  const renderTabContent = () => {
    if (!accountAnalysis || Object.keys(accountAnalysis).length === 0) {
      return <div className="fallback-msg">No analysis data available.</div>;
    }

    switch (activeTab) {
      case 1:
        return (
          <LongShortBalance
            longShortBal={accountAnalysis?.long_short_comp || {}}
          />
        );
      case 2:
        return <ResultByDays data={accountAnalysis?.day_wise_data || {}} />;
      case 3:
        return (
          <LongShortComparison
            longShortComp={accountAnalysis?.result_by_instruments || []}
          />
        );
      case 4:
        return (
          <TradingDaysAnalysis
            tradingDayAnalysis={accountAnalysis?.trading_days_stats || {}}
            longChart={accountAnalysis?.Long_chart || {}}
          />
        );
      case 5:
        return (
          <ResultsByPositionSize
            resultsPositionSize={
              accountAnalysis?.average_profit_loss_chart || {}
            }
          />
        );
      case 6:
        return (
          <ResultsByTradeDuration
            resultsTradeDuration={
              accountAnalysis?.result_by_trade_duration || {}
            }
          />
        );
      case 7:
        return (
          <ResultsByOpenHour
            resultsOpenHour={accountAnalysis?.result_by_open_hour || {}}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Flex className="ac-analysis-container">
      <Flex className="ac-analysis-segmented bb-generic">
        <SegmentedControl
          options={TAB_CONFIG.map(({ label, value }) => ({ label, value }))}
          value={activeTab}
          onChange={setActiveTab}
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
