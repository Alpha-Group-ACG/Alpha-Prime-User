import React from "react";
import "./TradingHistory.scss";
import TradingHistoryTable from "./TradingHistoryTable/TradingHistoryTable";
import { Flex } from "antd";

const TradingHistory = () => {
  return (
    <Flex className="trading-history-container">
      <TradingHistoryTable />
    </Flex>
  );
};

export default TradingHistory;
