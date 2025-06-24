import React, { useEffect, useState } from "react";
import "./AccountAnalysis.scss";
import { Flex } from "antd";
import {
  useNavigate,
  useLocation,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import CustomTabs from "../../ReusableComponents/CustomTabs/CustomTabs";
import GeneralStatistics from "./GeneralStatistics/GeneralStatistics";
import AcAnalysis from "./AcAnalysis/AcAnalysis";
import { useSelector } from "react-redux";

const AccountAnalysis = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    isLoading,
    data: { metrics, accountAnalysis },
  } = useSelector((state) => state.accountMetrics);

  const accountMetrics = metrics?.account_metrics;

  const tabItems = [
    { key: "general", path: "general", label: "General Statistics" },
    { key: "analysis", path: "analysis", label: "Account Analysis" },
  ];

  const getTabKeyFromPath = (pathname) => {
    const lastSegment = pathname.split("/").pop();
    const found = tabItems.find((tab) => tab.path === lastSegment);
    return found ? found.key : "general";
  };

  const [activeTab, setActiveTab] = useState(
    getTabKeyFromPath(location.pathname)
  );

  // Sync tab with location
  useEffect(() => {
    const newActiveKey = getTabKeyFromPath(location.pathname);
    if (newActiveKey !== activeTab) {
      setActiveTab(newActiveKey);
    }
  }, [location.pathname]);

  const handleTabChange = (key) => {
    const selected = tabItems.find((tab) => tab.key === key);
    if (selected) {
      setActiveTab(key);
      navigate(`/account-analysis/${selected.path}`);
    }
  };

  return (
    <Flex className="account-analysis-container">
      <Flex className="account-analysis-tabs bb-generic">
        <CustomTabs
          items={tabItems}
          breakpoint={1050}
          activeKey={activeTab}
          onChange={handleTabChange}
        />
      </Flex>

      <Flex className="analysis-tab-content">
        <Routes>
          <Route path="/" element={<Navigate to="general" replace />} />
          <Route
            path="general"
            element={
              <GeneralStatistics
                accountAnalysis={accountAnalysis?.account_data_analysis}
                accountMetrics={accountMetrics?.program_objectives}
              />
            }
          />
          <Route
            path="analysis" 
            element={
              <AcAnalysis
                accountAnalysis={accountAnalysis?.account_data_analysis}
              />
            }
          />
        </Routes>
      </Flex>
    </Flex>
  );
};

export default AccountAnalysis;
