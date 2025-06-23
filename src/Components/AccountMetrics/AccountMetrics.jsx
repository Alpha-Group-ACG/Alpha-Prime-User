import { useEffect, useState } from "react";
import { Flex, Modal, message } from "antd";
import { useNavigate, useLocation, Routes, Route, Navigate } from "react-router-dom";
import { CloseOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";

import "./AccountMetrics.scss";
import NormalButton from "../../ReusableComponents/Button/NormalButton/NormalButton";
import CustomTabs from "../../ReusableComponents/CustomTabs/CustomTabs";
import LoaderOverlay from "../../ReusableComponents/LoaderOverlay/LoaderOverlay";
import { ReactComponent as ShareIcon } from "../../Assets/Icons/ShareIcon.svg";
import { ReactComponent as CheckedIcon } from "../../Assets/Icons/CheckedIcon.svg";

import ProgramObjectives from "./ProgramObjectives/ProgramObjectives";
import AccountInfo from "./AccountInfo/AccountInfo";
import AdvancedInsights from "./AdvancedInsights/AdvancedInsights";

import {
  fetchAccountMetrics,
  selectAccountMetrics,
  selectAccountMetricsBusy,
} from "../../utils/redux/reducers/accountMetricsSlice";
import {
  fetchAccountAnalysis,
  selectAccountAnalysis,
  selectAccountAnalysisLoading,
} from "../../utils/redux/reducers/accountAnalysisSlice";
import TradingHistory from "../TradingHistory/TradingHistory";

const AccountMetrics = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const { idToken } = useSelector((state) => state.auth);
  const metrics = useSelector(selectAccountMetrics);
  const loading = useSelector(selectAccountMetricsBusy);
  const analysis = useSelector(selectAccountAnalysis);
  const loadingAnalysis = useSelector(selectAccountAnalysisLoading);

  const [accountMetrics, setAccountMetrics] = useState([]);
  const [accountInsights, setAccountInsights] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [linkGenerated, setLinkGenerated] = useState(false);
  const [generateClickedOnce, setGenerateClickedOnce] = useState(false);
  const [copied, setCopied] = useState(false);

  const tabMap = {
    "program-objectives": "Program Objectives",
    "advanced-insights": "Advanced Insights",
    "account-info": "Account Info",
    "trading-history": "Trading History",
  };

  const reverseTabMap = Object.entries(tabMap).reduce((acc, [path, label]) => {
    acc[label] = path;
    return acc;
  }, {});

  const currentPath = location.pathname.split("/").pop();
  const activeTab = tabMap[currentPath] || "Program Objectives";

  const tabItems = Object.values(tabMap).map((label) => ({
    label,
    key: label,
  }));

  useEffect(() => {
    if (idToken && !metrics) {
      dispatch(fetchAccountMetrics({ idToken, id: "292652" }));
      setAccountMetrics(metrics);
    }
    if (idToken && !analysis) {
      dispatch(fetchAccountAnalysis({ idToken, id: "292652" }));
      setAccountInsights(analysis?.account_data_insights);
    }
  }, [dispatch, idToken, metrics, analysis]);

  const handleTabChange = (key) => {
    const route = reverseTabMap[key];
    if (route) navigate(`/account-metrics/${route}`);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("https://www.figma.com/design");
      setCopied(true);
      message.success("Link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      message.error("Failed to copy.");
    }
  };

  const showModal = () => {
    setIsModalOpen(true);
    setLinkGenerated(false);
    setGenerateClickedOnce(false);
    setCopied(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <LoaderOverlay isLoading={loading || loadingAnalysis} />
      <Flex className="account-metrics" vertical>
        <Flex className="header-container">
          <CustomTabs
            items={tabItems}
            breakpoint={630}
            activeKey={activeTab}
            onChange={handleTabChange}
          />

          <NormalButton
            text="Share"
            prefixIcon={<ShareIcon />}
            width="119px"
            onClick={showModal}
          />

          <Modal
            open={isModalOpen}
            footer={null}
            className="share-modal"
            closable={false}
            onCancel={handleCancel}
            title={
              <Flex justify="space-between" align="center">
                <span>Share</span>
                <CloseOutlined
                  onClick={handleCancel}
                  style={{ fontSize: 18, cursor: "pointer", color: "#999" }}
                />
              </Flex>
            }
          >
            <p className="changeable-text">
              {!linkGenerated
                ? "Link not generated before. To share, generate link."
                : generateClickedOnce
                ? "Link is already generated. Click Copy Link and share."
                : "Link generated. Click Copy Link and share."}
            </p>

            {!generateClickedOnce && (
              <Flex className="general-button">
                <NormalButton
                  text="Generate"
                  width="120px"
                  onClick={() =>
                    !linkGenerated
                      ? setLinkGenerated(true)
                      : setGenerateClickedOnce(true)
                  }
                />
              </Flex>
            )}

            {linkGenerated && (
              <Flex className="generate-link-box">
                <p>https://www.figma.com/design</p>
                <NormalButton
                  text={copied ? "Copied" : "Copy"}
                  onClick={handleCopy}
                  suffixIcon={copied ? <CheckedIcon /> : null}
                />
              </Flex>
            )}
          </Modal>
        </Flex>

        <div className="tab-content">
          <Routes>
            <Route path="/" element={<Navigate to="program-objectives" replace />} />
            <Route
              path="program-objectives"
              element={
                <ProgramObjectives
                  accountMetrics={metrics || accountMetrics}
                  acmetrics={
                    metrics?.account_metrics ||
                    accountMetrics?.account_metrics
                  }
                />
              }
            />
            <Route
              path="advanced-insights"
              element={
                <AdvancedInsights
                  accountInsights={
                    analysis?.account_data_insights || accountInsights
                  }
                  acmetrics={
                    metrics?.account_metrics ||
                    accountMetrics?.account_metrics
                  }
                />
              }
            />
            <Route
              path="account-info"
              element={
                <AccountInfo accountMetrics={metrics || accountMetrics} />
              }
            />
            <Route
              path="trading-history"
              element={
                <TradingHistory accountMetrics={metrics || accountMetrics}/>
              }
            />
          </Routes>
        </div>
      </Flex>
    </>
  );
};

export default AccountMetrics;
