import React, { useEffect, useState } from "react";
import "./AccountAnalysis.scss";
import { Flex } from "antd";
import CustomTabs from "../../ReusableComponents/CustomTabs/CustomTabs";
import GeneralStatistics from "./GeneralStatistics/GeneralStatistics";
import AcAnalysis from "./AcAnalysis/AcAnalysis";
import { getAccountAnalysis } from "../../utils/apis/accountAnalysis";
import { useDispatch, useSelector } from "react-redux";
import { getAccountMetrics } from "../../utils/apis/metrics";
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
  const [activeTab, setActiveTab] = useState(() => {
    return (
      localStorage.getItem("accountAnalysisActiveTab") || "General Statistics"
    );
  });
  const tabItems = [
    { label: "General Statistics", key: "General Statistics" },
    { label: "Account Analysis", key: "Account Analysis" },
  ];

  const { idToken } = useSelector((state) => state.auth);
  // const [accountAnalysis, setAccountAnalysis] = useState({
  //     data: [],
  //     chart_data: {
  //         duration: [],
  //         average_profit_loss: [],
  //     },
  // });
  const [isLoading, setIsLoading] = useState(false);

  //   const [accountMetrics, setAccountMetrics] = useState([]);

  const dispatch = useDispatch();
  const metrics = useSelector(selectAccountMetrics);
  const accountMetrics = metrics;

  const analysis = useSelector(selectAccountAnalysis);
  const loadingAnalysis = useSelector(selectAccountAnalysisLoading);
  const accountAnalysis = analysis?.account_data_analysis;

  useEffect(() => {
    if (idToken && !metrics) {
      dispatch(fetchAccountMetrics({ idToken, id: "292652" }));
    }
  }, [dispatch, idToken, metrics]);

  useEffect(() => {
    if (idToken && !analysis) {
      dispatch(fetchAccountAnalysis({ idToken, id: "292652" }));
      // setAccountAnalysis(analysis?.account_data_analysis);
    }
  }, [dispatch, idToken, analysis]);

  // const fetchAccountMetrics = async () => {
  //     try {
  //         setIsLoading(true);
  //         const userData = await getAccountMetrics(idToken, "292652");
  //         setAccountMetrics(userData?.data?.data);
  //     } catch (error) {
  //         console.error("Error fetching account metrics", error);
  //         setAccountMetrics({ results: [], count: 0 });
  //     } finally {
  //         setIsLoading(false);
  //     }
  // };

  // useEffect(() => {
  //     fetchAccountMetrics();
  // }, []);

  // const fetchAccountAnalysis = async () => {
  //     try {
  //         setIsLoading(true);
  //         const userData = await getAccountAnalysis(idToken, "292652");
  //         // Validate API response

  //         setAccountAnalysis(userData?.data?.data?.account_data_analysis);
  //         console.log(
  //             "Account analysis data: Account analysis data:",
  //             userData?.data?.data?.account_data_analysis
  //         );
  //     } catch (error) {
  //         console.error("Error fetching Open Hour:", error);
  //         setAccountAnalysis({ results: [], count: 0 });
  //     } finally {
  //         setIsLoading(false);
  //     }
  // };

  // useEffect(() => {
  //     fetchAccountAnalysis();
  // }, []);

  console.log(accountMetrics, "accountmetricsaccountmetrics");

  const renderTabContent = () => {
    switch (activeTab) {
      case "General Statistics":
        return (
          <GeneralStatistics
            accountAnalysis={analysis?.account_data_analysis || accountAnalysis}
            accountMetrics={accountMetrics?.account_metrics?.program_objectives}
          />
        );
      case "Account Analysis":
        return (
          <AcAnalysis
            accountAnalysis={analysis?.account_data_analysis || accountAnalysis}
          />
        );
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
          onChange={(key) => {
            setActiveTab(key);
            localStorage.setItem("accountAnalysisActiveTab", key);
          }}
        />
      </Flex>

      <Flex className="analysis-tab-content">{renderTabContent()}</Flex>
    </Flex>
  );
};

export default AccountAnalysis;
