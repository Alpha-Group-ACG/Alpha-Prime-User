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
          className="trading-chart"
          src="https://component.autochartist.com/to/?broker_id=826&token=69e1c0ff09f3435c9d6978f7fef094ba&expire=1795989600&user=Alpha-Capital-Group&locale=en_GB&layout=horizontal&account_type=LIVE&trade_now=y&style=ds#/results"
          width={"100%"}
          height={"100%"}
        ></iframe>
      </Flex>
    </Flex>
  );
};

export default TradingViewChart;
