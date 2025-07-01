import { Flex } from "antd";
import "./LongShortBalance.scss";
import CurveGraph from "../../../../ReusableComponents/Graph/CurveGraph/CurveGraph";
import SegmentedControl from "../../../../ReusableComponents/SegmentedControl/SegmentedControl";
import LongShortBalanceCurveGraph from "./LongShortBalanceCurveGraphs/LongShortBalanceCurveGraphs";
import { ReactComponent as TradersIcon } from "../../../../Assets/Icons/noOfTrades.svg";
import { ReactComponent as ResultsIcon } from "../../../../Assets/Icons/results.svg";
import { ReactComponent as TrophyIcon } from "../../../../Assets/Icons/winrate.svg";
import { ReactComponent as ProfitIcon } from "../../../../Assets/Icons/averageprofit.svg";
import { ReactComponent as RRRIcon } from "../../../../Assets/Icons/rrr.svg";
import { useState } from "react";

const LongShortBalance = ({ longShortBal = {} }) => {
  const [viewMode, setViewMode] = useState("Win");

  const stats = [
    {
      label: "No. of Traders",
      icon: <TradersIcon />,
      long: `${longShortBal?.number_of_long_trade ?? "-"}`,
      short: `${longShortBal?.number_of_Short_trade ?? "-"}`,
    },
    {
      label: "Results",
      icon: <ResultsIcon />,
      long: `$${longShortBal?.long_profit ?? "-"}`,
      short: `$${longShortBal?.short_profit ?? "-"}`,
    },
    {
      label: "Win Rate",
      icon: <TrophyIcon />,
      long: `${longShortBal?.long_win_rate?.toFixed(2) ?? "-"}` + "%",
      short: `${longShortBal?.short_win_rate?.toFixed(2) ?? "-"}` + "%",
    },
    {
      label: "Average Profit",
      icon: <ProfitIcon />,
      long: `$${longShortBal?.long_avg_profit ?? "-"}`,
      short: `$${longShortBal?.short_avg_profit ?? "-"}`,
    },
    {
      label: "RRR",
      icon: <RRRIcon />,
      long: `${longShortBal?.long_rrr ?? "-"}`,
      short: `${longShortBal?.short_rrr ?? "-"}`,
    },
  ];

  const winChart = longShortBal?.win_chart || {};
  const lossChart = longShortBal?.loss_chart || {};

  const getChartData = () => {
    const chart = viewMode === "Win" ? winChart : lossChart;
    return [
      {
        name: "Long",
        data: Object.values(chart?.long || {}),
      },
      {
        name: "Short",
        data: Object.values(chart?.short || {}),
      },
    ];
  };
  

  const getCategories = () => {
    const chart = viewMode === "Win" ? winChart : lossChart;
    return Object.keys(chart?.long || {});
  };

  return (
    <Flex className="longshortbalance-container">
      <Flex className="tradingdays-analysis-container">
        <Flex className="trading-days-data">
          <p className="td-header bb-generic">Long/Short Comparison</p>

          <Flex className="summary-stats-container">
            <Flex className="summary-stats-header bb-generic">
              <span></span>
              <span className="long">Long</span>
              <span className="short">Short</span>
            </Flex>

            {stats.map((stat, index) => (
              <Flex className="summary-stats-row bb-generic" key={index}>
                <Flex className="stat-label">
                  <span className="icon">{stat.icon}</span>
                  <span className="text">{stat.label}</span>
                </Flex>
                <div className="stat-value long">{stat.long}</div>
                <div className="stat-value short">{stat.short}</div>
              </Flex>
            ))}
          </Flex>
        </Flex>

        <Flex className="trading-analysis-graph">
          <Flex className="balance-table bb-generic">
            <Flex className="balance-header">
              <h1 className="gs-container-label">Long Balance</h1>
              <SegmentedControl
                options={["Win", "Loss"]}
                defaultValue="Win"
                onChange={setViewMode}
                newClassName="round"
                className="gs-segmented"
              />
            </Flex>

            <Flex className="trading-day-graph">
              <CurveGraph
                series={getChartData()}
                categories={getCategories()}
                graphType="Balance"
                barType="area"
              />
            </Flex>
          </Flex>
        </Flex>
      </Flex>

      <LongShortBalanceCurveGraph data={longShortBal} />
    </Flex>
  );
};

export default LongShortBalance;
