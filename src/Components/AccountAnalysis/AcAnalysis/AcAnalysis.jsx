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
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("acAnalysisActiveTab") || "Long/Short Balance";
  });

  const renderTabContent = () => {
    if (!accountAnalysis || Object.keys(accountAnalysis).length === 0) {
      return <div className="fallback-msg">No analysis data available.</div>;
    }

    switch (activeTab) {
      case "Long/Short Balance":
        return (
          <LongShortBalance
            longShortBal={accountAnalysis?.long_short_comp || {}}
          />
        );
      case "Result by days":
        return <ResultByDays data={accountAnalysis?.day_wise_data || {}} />;
      case "Long / Short Comparison":
        return (
          <LongShortComparison
            longShortComp={accountAnalysis?.result_by_instruments || []}
          />
        );
      case "Trading days Analysis":
        return (
          <TradingDaysAnalysis
            tradingDayAnalysis={accountAnalysis?.trading_days_stats || {}}
          />
        );
      case "Results by Position size":
        return (
          <ResultsByPositionSize
            resultsPositionSize={
              accountAnalysis?.average_profit_loss_chart || {}
            }
          />
        );
      case "Results by Trade Duration":
        return (
          <ResultsByTradeDuration
            resultsTradeDuration={
              accountAnalysis?.result_by_trade_duration || {}
            }
          />
        );
      case "Results by Open Hour":
        return (
          <ResultsByOpenHour
            resultsOpenHour={accountAnalysis?.result_by_open_hour || {}}
          />
        );
      default:
        return null;
    }
  };

  console.log(accountAnalysis, "accountAnalysisaccountAnalysis");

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
          value={activeTab}
          onChange={(val) => {
            setActiveTab(val);
            localStorage.setItem("acAnalysisActiveTab", val);
          }}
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
