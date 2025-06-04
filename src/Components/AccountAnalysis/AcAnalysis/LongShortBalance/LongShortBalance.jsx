import { Flex } from "antd";
import "./LongShortBalance.scss";
import CurveGraph from "../../../../ReusableComponents/Graph/CurveGraph/CurveGraph";
import SegmentedControl from "../../../../ReusableComponents/SegmentedControl/SegmentedControl";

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

  const dummySeries2 = [
    {
      name: "Short Balance",
      data: [
        300, // Day 0
        400, // Small rise
        350, // Small dip
        370, // Slight recover
        390, // Flat-ish
        420,
        450,
        800, // Sharp rise around mid
        850,
        860,
        855, // Flat top
        850,
      ],
    },
  ];

  const dummyCategories2 = [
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
    <Flex className="longshortbalance-container">
      <Flex className="gs-table-container">
        <Flex className="balance-table bb-generic">
          <Flex className="balance-header">
            <h1 className="gs-container-label">Long Balance</h1>
            <SegmentedControl
              options={["Balance", "No. of Trades"]}
              defaultValue="Balance"
              // innerWidth="91"
              // onChange={handleSegmentChange}
              borderRadiusSM={6}
              newClassName="round"
              className="gs-segmented"
            />
          </Flex>
          <CurveGraph
            series={dummySeries}
            categories={dummyCategories}
            graphType="Balance"
            barType="area"
          />
        </Flex>
        <Flex className="balance-table bb-generic">
          <Flex className="balance-header">
            <h1 className="gs-container-label">Short Balance</h1>
            <SegmentedControl
              options={["Balance", "No. of Trades"]}
              defaultValue="Balance"
              // innerWidth="91"
              // onChange={handleSegmentChange}
              borderRadiusSM={6}
              newClassName="round"
              className="gs-segmented"
            />
          </Flex>
          <CurveGraph
            series={dummySeries2}
            categories={dummyCategories2}
            graphType="Balance"
            barType="area"
          />
        </Flex>
      </Flex>
    </Flex>
  );
};

export default LongShortBalance;
