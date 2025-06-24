import React from "react";
import "./TradingHistory.scss";
import TradingHistoryTable from "./TradingHistoryTable/TradingHistoryTable";
import { Flex } from "antd";

const TradingHistory = ({ trading_history }) => {
  return (
    <Flex className="trading-history-container">
      <TradingHistoryTable trading_history={trading_history} />
    </Flex>
  );
};

export default TradingHistory;
