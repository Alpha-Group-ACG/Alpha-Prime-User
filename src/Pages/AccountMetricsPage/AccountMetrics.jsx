import React, { useEffect, useState } from "react";
import { Flex } from "antd";
import {
  useNavigate,
  useLocation,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import "./AccountMetrics.scss";
import NormalButton from "../../ReusableComponents/Button/NormalButton/NormalButton";
import CustomTabs from "../../ReusableComponents/CustomTabs/CustomTabs";
import { ReactComponent as ShareIcon } from "../../Assets/Icons/ShareIcon.svg";

import ProgramObjectives from "../../Components/AccountMetrics/ProgramObjectives/ProgramObjectives";
import AccountInfo from "../../Components/AccountMetrics/AccountInfo/AccountInfo";
import AdvancedInsights from "../../Components/AccountMetrics/AdvancedInsights/AdvancedInsights";
import TradingHistory from "../../Components/TradingHistory/TradingHistory";
import LoaderOverlay from "../../ReusableComponents/LoaderOverlay/LoaderOverlay";
import { fetchAccountMetrics, setActiveMetricsId } from "../../utils/redux/reducers/accountMetricsSlice";
import ShareModal from "../../Components/AccountMetrics/ShareModal/ShareModal";
import Dropdown from "../../ReusableComponents/Dropdown/Dropdown/Dropdown";

const tabItems = [
  {
    key: "program-objectives",
    label: "Program Objectives",
    path: "program-objectives",
  },
  {
    key: "advanced-insights",
    label: "Advanced Insights",
    path: "advanced-insights",
  },
  { key: "account-info", label: "Account Info", path: "account-info" },
  { key: "trading-history", label: "Trading History", path: "trading-history" },
];

const AccountMetrics = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  // Initialize activeTab based on current path
  const getInitialTab = () => {
    const currentPath = location.pathname.split("/").pop();
    const selectedTab = tabItems.find((tab) => tab.path === currentPath);
    return selectedTab ? selectedTab.key : "program-objectives";
  };

  const [activeTab, setActiveTab] = useState(getInitialTab);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { idToken } = useSelector((state) => state.auth);
  const {
    activeMetricsId,
    loginIds,
    isLoading,
    data: { metrics, balanceEquity, accountAnalysis },
  } = useSelector((state) => state.accountMetrics);

  // Update activeTab when location changes
  useEffect(() => {
    const currentPath = location.pathname.split("/").pop();
    const selectedTab = tabItems.find((tab) => tab.path === currentPath);
    if (selectedTab && selectedTab.key !== activeTab) {
      setActiveTab(selectedTab.key);
    }
  }, [location, activeTab]);

  // Fetch metrics when activeMetricsId changes
  useEffect(() => {
    if (activeMetricsId && idToken) {
      dispatch(fetchAccountMetrics({ idToken, id: activeMetricsId }));
    }
  }, [activeMetricsId, idToken, dispatch]);

  // Handle tab change
  const handleTabChange = (key) => {
    const selectedTab = tabItems.find((tab) => tab.key === key);
    if (selectedTab) {
      setActiveTab(key);
      navigate(`/account-metrics/${selectedTab.path}`);
    }
  };

  // Handle share button click
  const handleShare = () => {
    setIsModalOpen(true);
  };

  // Get valid options for dropdown
  const dropdownOptions = React.useMemo(() => {
    if (!loginIds || !Array.isArray(loginIds)) return [];

    return loginIds
      .filter(item => item && typeof item === 'object')
      .map((item, index) => {
        try {
          const label = item.label || item.name || item.loginId || item.id || `Account ${index + 1}`;
          const value = item.value || item.id || item.loginId || `account_${index}`;

          return {
            label: String(label),
            value: value
          };
        } catch (error) {
          console.error('Error processing loginId item:', item, error);
          return null;
        }
      })
      .filter(option => option && option.label && option.value);
  }, [loginIds]);

  // Ensure activeMetricsId is valid
  const validActiveMetricsId = React.useMemo(() => {
    if (!activeMetricsId || !dropdownOptions.length) return undefined;
    const optionExists = dropdownOptions.some(option => option.value === activeMetricsId);
    return optionExists ? activeMetricsId : undefined;
  }, [activeMetricsId, dropdownOptions]);

  return (
    <Flex className="account-metrics" vertical>
      <LoaderOverlay isLoading={isLoading} />
      <Flex className="header-container" justify="space-between" align="center">
        <CustomTabs
          items={tabItems}
          activeKey={activeTab}
          onChange={handleTabChange}
          breakpoint={825}
        />
        <div className="drop-share-container">
          <Dropdown
            value={validActiveMetricsId}
            placeholder={loginIds?.length > 0 ? "Select Account" : "Loading..."}
            options={dropdownOptions}
            onChange={(val) => {
              if (val) {
                dispatch(setActiveMetricsId(val));
              }
            }}
            height={44}
            width={200}
            labelFontSize={14}
            className="dropdown-traderview"
            disabled={!loginIds || loginIds.length === 0}
          />
          <NormalButton
            text="Share"
            prefixIcon={<ShareIcon />}
            width="119px"
            onClick={handleShare}
          />
        </div>
        <ShareModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
      </Flex>

      <div className="tab-content">
        <Routes>
          <Route
            path="/"
            element={<Navigate to="program-objectives" replace />}
          />
          <Route
            path="program-objectives"
            element={
              <ProgramObjectives
                accountMetrics={metrics}
                balanceEquity={balanceEquity}
              />
            }
          />
          <Route
            path="advanced-insights"
            element={
              <AdvancedInsights
                accountAnalysis={accountAnalysis}
                metrics={metrics}
              />
            }
          />
          <Route
            path="account-info"
            element={<AccountInfo accountMetrics={metrics} />}
          />
          <Route
            path="trading-history"
            element={
              <TradingHistory
                trading_history={metrics?.account_metrics?.trade_history}
              />
            }
          />
          <Route
            path="*"
            element={<Navigate to="program-objectives" replace />}
          />
        </Routes>
      </div>
    </Flex>
  );
};

export default AccountMetrics;
