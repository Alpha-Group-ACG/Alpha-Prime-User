import React from "react";
import "./TradingViewChart.scss";
import { Flex } from "antd";

const TradingViewChart = () => {
  return (
    <Flex className="trading-viewchart-container">
      <Flex className="trading-chart">
        <iframe
          title="Trading Opportunities"
          name="Trading Opportunities"
          // className="trading-chart"
          src="https://charting-library.tradingview-widget.com/widget.js"
          width={"100%"}
          height={"100%"}
        ></iframe>
      </Flex>
    </Flex>
  );
};

export default TradingViewChart;
