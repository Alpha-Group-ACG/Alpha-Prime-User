import { Flex } from "antd";
import "./TradingDaysAnalysis.scss";
import SegmentedControl from "../../../../ReusableComponents/SegmentedControl/SegmentedControl";
import CurveGraph from "../../../../ReusableComponents/Graph/CurveGraph/CurveGraph";

const TradingDaysAnalysis = () => {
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

  return (
    <Flex className="tradingdays-analysis-container">
      <Flex className="trading-days-data">
        <p className="td-header  bb-generic">Trading days analysis</p>

        <Flex className="td-data-main">
          <Flex className="td-data-container  bb-generic">
            <Flex className="td-data-wrapper">
              <p className="td-label">Number of days</p>
              <p className="td-value">10</p>
            </Flex>
            <Flex className="td-data-wrapper">
              <p className="td-label">Number of days</p>
              <p className="td-value">10</p>
            </Flex>
          </Flex>
          <Flex className="td-data-container  bb-generic">
            <Flex className="td-data-wrapper">
              <p className="td-label">Number of days</p>
              <p className="td-value">10</p>
            </Flex>
            <Flex className="td-data-wrapper">
              <p className="td-label">Number of days</p>
              <p className="td-value">10</p>
            </Flex>
          </Flex>
          <Flex className="td-data-container  bb-generic">
            <Flex className="td-data-wrapper">
              <p className="td-label">Number of days</p>
              <p className="td-value">10</p>
            </Flex>
            <Flex className="td-data-wrapper">
              <p className="td-label">Number of days</p>
              <p className="td-value">10</p>
            </Flex>
          </Flex>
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
              borderRadiusSM={6}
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
