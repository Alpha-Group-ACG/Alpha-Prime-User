import React, { useState } from "react";
import "./AccountAnalysis.scss";
import { Flex } from "antd";
import CustomTabs from "../../ReusableComponents/CustomTabs/CustomTabs";

const AccountAnalysis = () => {
  const [activeTab, setActiveTab] = useState();
  const tabItems = [
    { label: "Program Objectives", key: "Program Objectives" },
    { label: "Advanced Insights", key: "Advanced Insights" },
    { label: "Account Info", key: "Account Info" },
  ];
  return (
    <Flex className="account-analysis-container">
      <CustomTabs
        items={tabItems}
        breakpoint={1050}
        activeKey={activeTab}
        onChange={(key) => setActiveTab(key)}
      />
    </Flex>
  );
};

export default AccountAnalysis;
