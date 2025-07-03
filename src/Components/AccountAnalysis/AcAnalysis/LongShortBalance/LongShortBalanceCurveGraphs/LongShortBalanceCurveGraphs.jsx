import { Flex } from "antd";
import "./LongShortBalanceCurveGraphs.scss";
import SegmentedControl from "../../../../../ReusableComponents/SegmentedControl/SegmentedControl";
import CurveGraph from "../../../../../ReusableComponents/Graph/CurveGraph/CurveGraph";
import { useState } from "react";

const LongShortBalanceCurveGraph = ({ data }) => {
  const [longSelectedGraph, setLongSelectedGraph] = useState("balance");
  const [shortSelectedGraph, setShortSelectedGraph] = useState("balance");

  const longChartSeries = [
    {
      name: longSelectedGraph === "balance" ? "Balance" : "No. of Trades",
      data: Array.isArray(
        longSelectedGraph === "balance"
          ? data.Long_chart?.balance
          : data.Long_chart?.number_of_trades
      )
        ? longSelectedGraph === "balance"
          ? data.Long_chart.balance
          : data.Long_chart.number_of_trades
        : [],
    },
  ];
  

  const shortChartSeries = [
    {
      name: shortSelectedGraph === "balance" ? "Balance" : "No. of Trades",
      data: Array.isArray(
        shortSelectedGraph === "balance"
          ? data.short_chart?.balance
          : data.short_chart?.number_of_trades
      )
        ? shortSelectedGraph === "balance"
          ? data.short_chart.balance
          : data.short_chart.number_of_trades
        : [],
    },
  ];

  const longChartCategories = Array.isArray(data.Long_chart?.dates)
    ? data.Long_chart.dates
    : [];
  const shortChartCategories = Array.isArray(data.short_chart?.dates)
    ? data.short_chart.dates
    : [];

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
    <Flex className="gs-table-container">
      <Flex className="balance-table bb-generic">
        <Flex className="balance-header">
          <h1 className="gs-container-label">Long Balance</h1>
          <SegmentedControl
            options={["Balance", "No. of Trades"]}
            defaultValue="Balance"
            innerWidth="102"
            onChange={(value) => setLongSelectedGraph(value.toLowerCase())}
            borderRadiusSM={6}
            newClassName="round"
            className="gs-segmented"
          />
        </Flex>
        <CurveGraph
          series={longChartSeries}
          categories={longChartCategories}
          graphType="Income"
          barType="area"
        />
      </Flex>
      <Flex className="balance-table bb-generic">
        <Flex className="balance-header">
          <h1 className="gs-container-label">Short Balance</h1>
          <SegmentedControl
            options={["Balance", "No. of Trades"]}
            defaultValue="Balance"
            innerWidth="102"
            onChange={(value) => setShortSelectedGraph(value.toLowerCase())}
            borderRadiusSM={6}
            newClassName="round"
            className="gs-segmented"
          />
        </Flex>
        <CurveGraph
          series={shortChartSeries} // Fixed: Use shortChartSeries instead of shortSelectedGraph
          categories={shortChartCategories}
          graphType="Income"
          barType="area"
        />
      </Flex>
    </Flex>
  );
};

export default LongShortBalanceCurveGraph;
