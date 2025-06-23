import React, { useEffect } from "react";
import "./AccountAnalysis.scss";
import { Flex } from "antd";
import { useNavigate, useLocation, Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import CustomTabs from "../../ReusableComponents/CustomTabs/CustomTabs";
import GeneralStatistics from "./GeneralStatistics/GeneralStatistics";
import AcAnalysis from "./AcAnalysis/AcAnalysis";

import {
  fetchAccountMetrics,
  selectAccountMetrics,
} from "../../utils/redux/reducers/accountMetricsSlice";
import {
  fetchAccountAnalysis,
  selectAccountAnalysis,
  selectAccountAnalysisLoading,
} from "../../utils/redux/reducers/accountAnalysisSlice";

const AccountAnalysis = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const { idToken } = useSelector((state) => state.auth);
  const metrics = useSelector(selectAccountMetrics);
  const analysis = useSelector(selectAccountAnalysis);
  const loadingAnalysis = useSelector(selectAccountAnalysisLoading);

  const accountMetrics = metrics?.account_metrics;
  const accountAnalysis = analysis?.account_data_analysis;

  const tabMap = {
    general: "General Statistics",
    analysis: "Account Analysis",
  };

  const reverseTabMap = Object.entries(tabMap).reduce((acc, [path, label]) => {
    acc[label] = path;
    return acc;
  }, {});

  const currentPath = location.pathname.split("/").pop();
  const activeTab = tabMap[currentPath] || "General Statistics";

  const tabItems = Object.values(tabMap).map((label) => ({
    label,
    key: label,
  }));

  useEffect(() => {
    if (idToken && !metrics) {
      dispatch(fetchAccountMetrics({ idToken, id: "292652" }));
    }
    if (idToken && !analysis) {
      dispatch(fetchAccountAnalysis({ idToken, id: "292652" }));
    }
  }, [dispatch, idToken, metrics, analysis]);

  const handleTabChange = (key) => {
    const route = reverseTabMap[key];
    if (route) {
      navigate(`/account-analysis/${route}`);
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
                accountAnalysis={accountAnalysis}
                accountMetrics={accountMetrics?.program_objectives}
              />
            }
          />
          <Route
            path="analysis"
            element={
              <AcAnalysis accountAnalysis={accountAnalysis} />
            }
          />
        </Routes>
      </Flex>
    </Flex>
  );
};

export default AccountAnalysis;
