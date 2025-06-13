import { Flex } from "antd";
import "./TradingDaysAnalysis.scss";
import SegmentedControl from "../../../../ReusableComponents/SegmentedControl/SegmentedControl";
import CurveGraph from "../../../../ReusableComponents/Graph/CurveGraph/CurveGraph";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getAccountAnalysis } from "../../../../utils/apis/accountAnalysis";

const TradingDaysAnalysis = () => {
  const { idToken } = useSelector((state) => state.auth);
  const [tradingAnalysis, setTradingAnalysis] = useState({});
  const [tradingStats, setTradingStats] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const fetchAccountAnalysis = async () => {
    try {
      setIsLoading(true);
      const userData = await getAccountAnalysis(idToken, "292652");

      setTradingAnalysis(
        userData?.data?.data?.account_data_analysis?.trading_days_analysis
      );
      setTradingStats(
        userData?.data?.data?.account_data_analysis?.trading_days_stats
      );
      console.log("Account analysis data:", userData);
    } catch (error) {
      console.error("Error fetching Trading analysis and stats:", error);
      setTradingAnalysis({});
      setTradingStats({});
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAccountAnalysis();
  }, []);

  console.log(tradingStats, "tradingStatstradingStats");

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

  const tradingDataRows = [
    [
      {
        label: "Number of days",
        value: `${tradingStats?.number_of_days ?? "-"}`,
      },
      {
        label: "Avg no. of trades",
        value: `${tradingStats?.average_no_of_trades ?? "-"}`,
      },
    ],
    [
      {
        label: "Positive Days",
        value: `${tradingStats?.positive_days ?? "-"}`,
      },
      {
        label: "Average Positive day",
        value: `${tradingStats?.avg_positive_days ?? "-"}`,
      },
    ],
    [
      {
        label: "Negative Days",
        value: `${tradingStats?.avg_negative_days ?? "-"}`,
      },
      {
        label: "Average Negative Days",
        value: `${tradingStats?.avg_negative_days ?? "-"}`,
      },
    ],
  ];

  return (
    <Flex className="tradingdays-analysis-container">
      <Flex className="trading-days-data">
        <p className="td-header  bb-generic">Trading days analysis</p>

        <Flex className="td-data-main">
          {tradingDataRows.map((row, index) => (
            <Flex key={index} className="td-data-container bb-generic">
              {row.map((item, idx) => (
                <Flex key={idx} className="td-data-wrapper">
                  <p className="td-label">{item.label}</p>
                  <p className="td-value">{item.value}</p>
                </Flex>
              ))}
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
              // borderRadiusSM={6}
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
  );
};

export default TradingDaysAnalysis;
