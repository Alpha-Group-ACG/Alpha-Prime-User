import { Flex } from "antd";
import React, { useState } from "react";
import "./Profile.scss";
import CustomTabs from "../../ReusableComponents/CustomTabs/CustomTabs";
import GeneralInformation from "./GeneralInformation/GeneralInformation";
import Verification from "./Verification/Verification";
import Achievements from "./Achievements/Achievements";

const Profile = () => {
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("profileActiveTab") || "General Information";
  });

  const tabItems = [
    { label: "General Information", key: "General Information" },
    { label: "Verification", key: "Verification" },
    { label: "Achievements", key: "Achievements" },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "General Information":
        return <GeneralInformation />;
      case "Verification":
        return <Verification />;
      case "Achievements":
        return <Achievements />;
      default:
        return <div>No content available</div>;
    }
  };

  return (
    <Flex className="Profile-main" vertical>
      <Flex className="tabs">
        <CustomTabs
          items={tabItems}
          breakpoint={450}
          activeKey={activeTab}
          onChange={(key) => {
            setActiveTab(key);
            localStorage.setItem("profileActiveTab", key);
          }}
        />
      </Flex>
      <div className="tab-content">{renderTabContent()}</div>
    </Flex>
  );
};

export default Profile;
