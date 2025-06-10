import "../AccountMetrics/AccountMetrics.scss";
import { Flex } from "antd";
import AccountTrackerChart from "../AccountTracker/AccountTrackerChart/AccountTrackerChart";
import AuthForm from "../AuthForm/AuthForm";

const TradingObjective = () => {
  return (
    <Flex className="account-metrics">
      <h1 className="alpha-prime-header">Trading OBjective</h1>
      <AccountTrackerChart />

      <AuthForm />
    </Flex>
  );
};

export default TradingObjective;
