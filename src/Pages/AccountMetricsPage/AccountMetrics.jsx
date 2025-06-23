import { useEffect, useState } from "react";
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
import { fetchAccountMetrics } from "../../utils/redux/reducers/accountMetricsSlice";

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
  const [activeTab, setActiveTab] = useState("program-objectives");

  const { idToken } = useSelector((state) => state.auth);
  const { activeMetricsId, isLoading, metrics } = useSelector(
    (state) => state.accountMetrics
  );

  // Set active tab based on current route
  useEffect(() => {
    const currentPath = location.pathname.split("/").pop();
    const selectedTab = tabItems.find((tab) => tab.path === currentPath);
    setActiveTab(selectedTab ? selectedTab.key : "program-objectives");
  }, [location]);

  // Fetch metrics when activeMetricsId changes
  useEffect(() => {
    setActiveTab((state) => {
      if (activeMetricsId && idToken) {
        dispatch(fetchAccountMetrics({ idToken, id: activeMetricsId }));
      }
      return null;
    });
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
    console.log("Share button clicked");
  };

  return (
    <Flex className="account-metrics" vertical>
      <LoaderOverlay isLoading={isLoading} />
      <Flex className="header-container" justify="space-between" align="center">
        <CustomTabs
          items={tabItems}
          activeKey={activeTab}
          onChange={handleTabChange}
          breakpoint={630}
        />
        <NormalButton
          text="Share"
          prefixIcon={<ShareIcon />}
          width="119px"
          onClick={handleShare}
        />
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
                acmetrics={metrics?.account_metrics}
              />
            }
          />
          <Route
            path="advanced-insights"
            element={
              <AdvancedInsights
                accountInsights={[]}
                acmetrics={metrics?.account_metrics}
              />
            }
          />
          <Route
            path="account-info"
            element={<AccountInfo accountMetrics={metrics} />}
          />
          <Route
            path="trading-history"
            element={<TradingHistory accountMetrics={metrics} />}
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
