import { Flex } from "antd";
import NormalButton from "../../ReusableComponents/Button/NormalButton/NormalButton";
import CustomTabs from "../../ReusableComponents/CustomTabs/CustomTabs";
import {ReactComponent as ShareIcon} from "../../Assets/Icons/ShareIcon.svg";
import "./AccountMetrics.scss";
import Calendar from "../../ReusableComponents/Calendar/Calendar";
import TradingObjectiveChart from "../../ReusableComponents/TradingObjectiveChart/TradingObjectiveChart";

const AccountMetrics = () => {
  const tabItems = [
    { label: "Program Objectives", key: "Program Objectives" },
    { label: "Advanced Insights", key: "Advanced Insights" },
    { label: "Account Info", key: "Account Info" },
  ];

  return (
    <Flex className="account-metrics">
      <Flex className="first-container">
        <CustomTabs
          items={tabItems}
          breakpoint={1050}
          // activeKey={activeTab}
          // onChange={(key) => setActiveTab(key)}
        />
        <NormalButton text="Share" prefixIcon={<ShareIcon/>} width="119px" />
      </Flex>

      <Flex className="second-container">
        <TradingObjectiveChart/>
      </Flex>
      <Flex className="third-container"></Flex>
      <Calendar/>
    </Flex>
  );
};

export default AccountMetrics;
