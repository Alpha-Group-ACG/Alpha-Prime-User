import { Flex } from "antd";
import { useState, useMemo } from "react";
import "./TradingDaysAnalysis.scss";
import SegmentedControl from "../../../../ReusableComponents/SegmentedControl/SegmentedControl";
import CandleGraph from "../../../../ReusableComponents/Graph/CandleGraph/CandleGraph";

const TradingDaysAnalysis = ({ tradingDayAnalysis, longChart }) => {
  const [selectedSegment, setSelectedSegment] = useState("Win");

  const chartData = useMemo(() => {
    const weekdays = longChart?.weekday ?? [];
    const balances = longChart?.balance ?? [];

    const filteredData = balances.map((value, index) => {
      const isLoss = value <= 0; // Negative or 0 = Win
      const isWin = value > 0; // Positive = Loss

      if (
        (selectedSegment === "Win" && isWin) ||
        (selectedSegment === "Loss" && isLoss)
      ) {
        return { time: weekdays[index], amount: Number(value) };
      } else {
        return { time: weekdays[index], amount: 0 }; // Hide the other segment
      }
    });

    return {
      time: weekdays,
      data: filteredData,
    };
  }, [longChart, selectedSegment]);

  const tradingDataRows = [
    [
      {
        label: "Number of days",
        value: `${tradingDayAnalysis?.number_of_days ?? "-"}`,
      },
      {
        label: "Avg no. of trades",
        value: `${tradingDayAnalysis?.average_no_of_trades ?? "-"}`,
      },
    ],
    [
      {
        label: "Positive Days",
        value: `${tradingDayAnalysis?.positive_days ?? "-"}`,
      },
      {
        label: "Average Positive day",
        value: `${tradingDayAnalysis?.avg_positive_days ?? "-"}`,
      },
    ],
    [
      {
        label: "Negative Days",
        value: `${tradingDayAnalysis?.avg_negative_days ?? "-"}`,
      },
      {
        label: "Average Negative Days",
        value: `${tradingDayAnalysis?.avg_negative_days ?? "-"}`,
      },
    ],
  ];

  return (
    <Flex className="tradingdays-analysis-container">
      <Flex className="trading-days-data">
        <p className="td-header bb-generic">Trading days analysis</p>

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
              onChange={setSelectedSegment}
              newClassName="round"
              className="gs-segmented"
            />
          </Flex>
          <Flex className="trading-day-graph">
            <CandleGraph
              data={chartData}
              graphType="Long Balance"
              dataSymbol="amount"
            />
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default TradingDaysAnalysis;
