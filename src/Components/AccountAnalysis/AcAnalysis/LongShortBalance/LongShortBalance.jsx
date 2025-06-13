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
import { getAccountAnalysis } from "../../../../utils/apis/accountAnalysis";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const LongShortBalance = () => {
  const { idToken } = useSelector((state) => state.auth);
  const [longShortComp, setLongShortComp] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAccountAnalysis = async () => {
    try {
      setIsLoading(true);
      const userData = await getAccountAnalysis(idToken, "292652");
      setLongShortComp(
        userData?.data?.data?.account_data_analysis?.long_short_comp
      );
    } catch (error) {
      console.error("Error fetching account analysis", error);
      setLongShortComp({ results: [], count: 0 });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAccountAnalysis();
  }, []);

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
      long: `${longShortComp?.number_of_long_trade ?? "-"}`,
      short: `${longShortComp?.number_of_Short_trade ?? "-"}`,
    },
    {
      label: "Results",
      icon: <ResultsIcon />,
      long: `$${longShortComp?.long_profit ?? "-"}`,
      short: `$${longShortComp?.short_profit ?? "-"}`,
    },
    {
      label: "Win Rate",
      icon: <TrophyIcon />,
      long: `${longShortComp?.long_win_rate?.toFixed(2) ?? "-"}%`,
      short: `${longShortComp?.short_win_rate?.toFixed(2) ?? "-"}%`,
    },
    {
      label: "Average Profit",
      icon: <ProfitIcon />,
      long: `$${longShortComp?.long_avg_profit ?? "-"}`,
      short: `$${longShortComp?.short_avg_profit ?? "-"}`,
    },
    {
      label: "RRR",
      icon: <RRRIcon />,
      long: `${longShortComp?.long_rrr ?? "-"}`,
      short: `${longShortComp?.short_rrr ?? "-"}`,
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
