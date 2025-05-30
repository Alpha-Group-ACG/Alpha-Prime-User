import { useState } from "react";
import { Flex } from "antd";
import NormalButton from "../../ReusableComponents/Button/NormalButton/NormalButton";
import CustomTabs from "../../ReusableComponents/CustomTabs/CustomTabs";
import { ReactComponent as ShareIcon } from "../../Assets/Icons/ShareIcon.svg";
import "./AccountMetrics.scss";
import ProgramObjectives from "./ProgramObjectives/ProgramObjectives";
import AccountInfo from "./AccountInfo/AccountInfo";
import AdvancedInsights from "./AdvancedInsights/AdvancedInsights";


const AccountMetrics = () => {
  const [activeTab, setActiveTab] = useState("Program Objectives");

  const tabItems = [
    { label: "Program Objectives", key: "Program Objectives" },
    { label: "Advanced Insights", key: "Advanced Insights" },
    { label: "Account Info", key: "Account Info" },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "Program Objectives":
        return <ProgramObjectives />;
      case "Advanced Insights":
        return <AdvancedInsights />;
      case "Account Info":
        return <AccountInfo />;
      default:
        return null;
    }
  };

  return (
    <Flex className="account-metrics" vertical >
      <Flex className="header-container">
        <CustomTabs
          items={tabItems}
          breakpoint={1050}
          activeKey={activeTab}
          onChange={(key) => setActiveTab(key)}
        />
        <NormalButton text="Share" prefixIcon={<ShareIcon />} width="119px" />
      </Flex>

      <Flex className="tab-content">{renderTabContent()}</Flex>
    </Flex>
  );
};

export default AccountMetrics;
