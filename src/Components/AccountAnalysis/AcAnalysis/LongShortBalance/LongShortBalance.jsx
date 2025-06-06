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

const LongShortBalance = () => {
  const dummySeries = [
    {
      name: "Long Balance",
      data: [
        0, // 0
        -600, // sharp dip
        -400,
        -100,
        200,
        500,
        700,
        600, // small dip
        800,
        1000,
        1100,
        1200, // peak
      ],
    },
  ];

  const dummyCategories = [
    "0",
    "3",
    "6",
    "9",
    "12",
    "15",
    "18",
    "21",
    "24",
    "27",
    "30",
    "33",
  ];

  const stats = [
    {
      label: "No. of Traders",
      icon: <TradersIcon />,
      long: "24",
      short: "08",
    },
    {
      label: "Results",
      icon: <ResultsIcon />,
      long: "$784.32",
      short: "$223.52",
    },
    {
      label: "Win Rate",
      icon: <TrophyIcon />,
      long: "50.00%",
      short: "75.00%",
    },
    {
      label: "Average Profit",
      icon: <ProfitIcon />,
      long: "$64.23",
      short: "$64.23",
    },
    {
      label: "RRR",
      icon: <RRRIcon />,
      long: "1.97",
      short: "0.79",
    },
  ];

  return (
    <Flex className="longshortbalance-container">
      <Flex className="tradingdays-analysis-container">
        <Flex className="trading-days-data">
          <p className="td-header  bb-generic">Long/Short Comparison</p>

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
                // innerWidth="91"
                // onChange={handleSegmentChange}
                // borderRadiusSM={}
                newClassName="round"
                className="gs-segmented"
              />
            </Flex>
            <Flex className="trading-day-graph">
              <CurveGraph
                series={dummySeries}
                categories={dummyCategories}
                graphType="Balance"
                barType="area"
              />
            </Flex>
          </Flex>
        </Flex>
      </Flex>

      <LongShortBalanceCurveGraph />
    </Flex>
  );
};

export default LongShortBalance;
