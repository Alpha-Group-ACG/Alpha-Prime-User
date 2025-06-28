import { Flex } from "antd";
import { useEffect, useState } from "react";
import {
    Navigate,
    Route,
    Routes,
    useLocation,
    useNavigate,
    useParams,
} from "react-router-dom";

import CustomTabs from "../../ReusableComponents/CustomTabs/CustomTabs";
import "./AccountMetrics.scss";

import AccountInfo from "../../Components/AccountMetrics/AccountInfo/AccountInfo";
import AdvancedInsights from "../../Components/AccountMetrics/AdvancedInsights/AdvancedInsights";
import ProgramObjectives from "../../Components/AccountMetrics/ProgramObjectives/ProgramObjectives";
import TradingHistory from "../../Components/TradingHistory/TradingHistory";
import LoaderOverlay from "../../ReusableComponents/LoaderOverlay/LoaderOverlay";
import { getAccountAnalysis, getAccountMetrics, getBalanceEquity } from "../../utils/apis/metrics";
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

const AccountMetricsPublicPage = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Initialize activeTab based on current path
    const getInitialTab = () => {
        const currentPath = location.pathname.split("/").pop();
        const selectedTab = tabItems.find((tab) => tab.path === currentPath);
        return selectedTab ? selectedTab.key : "program-objectives";
    };
    const [isLoading, setIsLoading] = useState(false)
    const [activeTab, setActiveTab] = useState(getInitialTab);
    const { login_id } = useParams()
    const [ErrorMessage, setErrorMessage] = useState(null)


    const [publicData, setPublicData] = useState({ metrics: null, balanceEquity: null, accountAnalysis: null });

    const fetchPublicMetrics = async () => {
        try {
            setIsLoading(true)
            const [metrics, balanceEquity, accountAnalysis] = await Promise.all([
                getAccountMetrics(null, login_id),
                getBalanceEquity(null, login_id),
                getAccountAnalysis(null, login_id),
            ]);
            setPublicData({ metrics: metrics.data, balanceEquity: balanceEquity.data, accountAnalysis: accountAnalysis.data });

        } catch (error) {
            setErrorMessage(error?.response?.data?.detail || error?.response?.data?.error)
            console.log(error, "Account is not public")
            // Optionally handle error
        } finally {
            setIsLoading(false)
        }
    };

    useEffect(() => {
        if (login_id) {
            fetchPublicMetrics();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [login_id]);

    // Update activeTab when location changes
    useEffect(() => {
        const currentPath = location.pathname.split("/").pop();
        const selectedTab = tabItems.find((tab) => tab.path === currentPath);
        if (selectedTab && selectedTab.key !== activeTab) {
            setActiveTab(selectedTab.key);
        }
    }, [location, activeTab]);



    // Handle tab change
    const handleTabChange = (key) => {
        const selectedTab = tabItems.find((tab) => tab.key === key);
        if (selectedTab) {
            setActiveTab(key);
            navigate(`/public-account-stats/${login_id}/${selectedTab.path}`);
        }
    };


    useEffect(() => {
        if (ErrorMessage) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [ErrorMessage]);
    return (
        <Flex className="account-metrics publicMetrics-page" vertical>
            {ErrorMessage&&<p className="publicShare">{ErrorMessage}</p>}
            <LoaderOverlay isLoading={isLoading} />
            <Flex className="header-container" justify="space-between" align="center">
                <CustomTabs
                    items={tabItems}
                    activeKey={activeTab}
                    onChange={handleTabChange}
                    breakpoint={825}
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
                                accountMetrics={publicData.metrics}
                                balanceEquity={publicData.balanceEquity}
                            />
                        }
                    />
                    <Route
                        path="advanced-insights"
                        element={
                            <AdvancedInsights
                                accountAnalysis={publicData.accountAnalysis}
                                metrics={publicData.metrics}
                            />
                        }
                    />
                    <Route
                        path="account-info"
                        element={<AccountInfo accountMetrics={publicData.metrics} />}
                    />
                    <Route
                        path="trading-history"
                        element={
                            <TradingHistory
                                trading_history={publicData.metrics?.account_metrics?.trade_history}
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

export default AccountMetricsPublicPage;
