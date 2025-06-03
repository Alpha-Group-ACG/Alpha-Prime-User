import React, { useState } from "react";
import "./AccountAnalysis.scss";
import { Flex } from "antd";
import CustomTabs from "../../ReusableComponents/CustomTabs/CustomTabs";
import GeneralStatistics from "./GeneralStatistics/GeneralStatistics";
import AcAnalysis from "./AcAnalysis/AcAnalysis";

const AccountAnalysis = () => {
  const [activeTab, setActiveTab] = useState("General Statistics");
  const tabItems = [
    { label: "General Statistics", key: "General Statistics" },
    { label: "Account Analysis", key: "Account Analysis" },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "General Statistics":
        return <GeneralStatistics />;
      case "Account Analysis":
        return <AcAnalysis />;
      default:
        return null;
    }
  };

  return (
    <Flex className="account-analysis-container">
      <Flex className="account-analysis-tabs bb-generic">
        <CustomTabs
          items={tabItems}
          breakpoint={1050}
          activeKey={activeTab}
          onChange={(key) => setActiveTab(key)}
        />
      </Flex>

      <Flex className="analysis-tab-content">{renderTabContent()}</Flex>
    </Flex>
  );
};

export default AccountAnalysis;
