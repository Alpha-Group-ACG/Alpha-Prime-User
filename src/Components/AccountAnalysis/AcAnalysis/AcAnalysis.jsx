import { Flex } from "antd";
import "./AcAnalysis.scss";
import { useState } from "react";
import SegmentedControl from "../../../ReusableComponents/SegmentedControl/SegmentedControl";
import CurveGraph from "../../../ReusableComponents/Graph/CurveGraph/CurveGraph";

const dummySeries = [
  {
    name: "Balance Curve",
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
    name: "Average profit / Average loss",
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

const AcAnalysis = () => {
  const [selectedSegment, setSelectedSegment] = useState("Long/Short Balance");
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
          onChange={(val) => setSelectedSegment(val)}
          borderRadiusSM={6}
          newClassName="round"
          className="ac-analysis-segmented bb-generic"
        />
      </Flex>

      <Flex className="gs-table-container">
        <Flex className="balance-table bb-generic">
          <Flex className="balance-header">
            <h1 className="gs-container-label">Long Balance</h1>
            <SegmentedControl
              options={["Balance", "No. of Trades"]}
              defaultValue="Balance"
              innerWidth="91"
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
              innerWidth="91"
              // onChange={handleSegmentChange}
              borderRadiusSM={6}
              newClassName="round"
              className="gs-segmented"
            />
          </Flex>
          <CurveGraph
            series={dummySeries2}
            categories={dummyCategories2}
            graphType="Win/Loss"
            barType="area"
          />
        </Flex>
      </Flex>
    </Flex>
  );
};

export default AcAnalysis;
