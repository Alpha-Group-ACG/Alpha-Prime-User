import { useEffect, useState } from "react";
import { Flex, Modal, message } from "antd";
import NormalButton from "../../ReusableComponents/Button/NormalButton/NormalButton";
import CustomTabs from "../../ReusableComponents/CustomTabs/CustomTabs";
import { ReactComponent as ShareIcon } from "../../Assets/Icons/ShareIcon.svg";
import "./AccountMetrics.scss";
import ProgramObjectives from "./ProgramObjectives/ProgramObjectives";
import AccountInfo from "./AccountInfo/AccountInfo";
import AdvancedInsights from "./AdvancedInsights/AdvancedInsights";
import { CloseOutlined } from "@ant-design/icons";
import { ReactComponent as CheckedIcon } from "../../Assets/Icons/CheckedIcon.svg";
import { getAccountMetrics } from "../../utils/apis/metrics";
import { useSelector } from "react-redux";
import LoaderOverlay from "../../ReusableComponents/LoaderOverlay/LoaderOverlay";
import { getAccountAnalysis } from "../../utils/apis/accountAnalysis";

const AccountMetrics = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [linkGenerated, setLinkGenerated] = useState(false);
  const [generateClickedOnce, setGenerateClickedOnce] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showCalendar, setShowCalendar] = useState(true);
  const { idToken } = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(false);

  const [accountMetrics, setAccountMetrics] = useState([]);
  const [accountInsights, setAccountInsights] = useState([]);

  const [activeTab, setActiveTab] = useState(() => {
    return (
      localStorage.getItem("accountMetricsActiveTab") || "Program Objectives"
    );
  });

  const fetchAccountMetrics = async () => {
    try {
      setIsLoading(true);
      const userData = await getAccountMetrics(idToken, "292652");
      setAccountMetrics(userData?.data?.data);
    } catch (error) {
      console.error("Error fetching account metrics", error);
      setAccountMetrics({ results: [], count: 0 });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAccountMetrics();
  }, []);

  const fetchAccountInsights = async () => {
    try {
      setIsLoading(true);
      const userData = await getAccountAnalysis(idToken, "292652");
      // Validate API response

      setAccountInsights(userData?.data?.data?.account_data_insights);
      console.log(
        "Account Insights data: Account Insights data:",
        userData?.data?.data?.account_data_insights
      );
    } catch (error) {
      console.error("Error Fetching Account Insights:", error);
      setAccountInsights({ results: [], count: 0 });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAccountInsights();
  }, []);

  const handleGenerate = () => {
    if (!linkGenerated) {
      setLinkGenerated(true);
    } else {
      setGenerateClickedOnce(true);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("https://www.figma.com/design");
      setCopied(true);
      message.success("Link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000); // 2 seconds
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

  const tabItems = [
    { label: "Program Objectives", key: "Program Objectives" },
    { label: "Advanced Insights", key: "Advanced Insights" },
    { label: "Account Info", key: "Account Info" },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "Program Objectives":
        return (
          <ProgramObjectives
            accountMetrics={accountMetrics}
            acmetrics={accountMetrics?.account_metrics}
          />
        );
      case "Advanced Insights":
        return (
          <AdvancedInsights
            accountInsights={accountInsights}
            acmetrics={accountMetrics?.account_metrics}
          />
        );
      case "Account Info":
        return <AccountInfo accountMetrics={accountMetrics} />;
      default:
        return null;
    }
  };
  return (
    <>
      <LoaderOverlay isLoading={isLoading} />
      <Flex className="account-metrics" vertical>
        <Flex className="header-container">
          <CustomTabs
            items={tabItems}
            breakpoint={630}
            activeKey={activeTab}
            onChange={(key) => {
              setActiveTab(key);
              localStorage.setItem("accountMetricsActiveTab", key);
            }}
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
                  onClick={() => {
                    if (!linkGenerated) {
                      setLinkGenerated(true);
                    } else {
                      setGenerateClickedOnce(true);
                    }
                  }}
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

        <Flex className="tab-content">{renderTabContent()}</Flex>
      </Flex>
    </>
  );
};

export default AccountMetrics;
