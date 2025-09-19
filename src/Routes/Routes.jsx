import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import PageLayout from "../PageLayout/PageLayout";
import AccountAnalysis from "../Pages/AccountAnalysisPage/AccountAnalysisPage";
import TradingViewChart from "../Pages/TradingViewChartPage/TradingViewChartPage";
import Journaling from "../Pages/JournalingPage/JournalingPage";
// import TradingObjective from "../Pages/TradingObjectivePage/TradingObjectivePage";
import PayoutRequest from "../Pages/PayoutRequestPage/PayoutRequestPage";
import Trademate from "../Pages/TradematePage/TradematePage";
import AccountTracker from "../Pages/AccountTrackerPage/AccountTrackerPage";
import TradingHistory from "../Pages/TradinghistoryPage/TradingHistoryPage";
import NewPayout from "../Components/PayoutRequest/NewPayout/NewPayout";
import PublicRoutes from "./PublicRoutes";
import Signin from "../Components/Signin/Signin";
import PrivateRoutes from "./PrivateRoutes";
import ProfilePage from "../Pages/ProfilePage/ProfilePage";
import AccountList from "../Pages/AccountList/AccountList";
import AccountMetrics from "../Pages/AccountMetricsPage/AccountMetrics";
import AccountMetricsPublicPage from "../Pages/AccountMetricsPage/AccountMetricsPublicPage";
import TradingPlotChart from "../Components/TradingHistory/TradingPlotingChart/TradingChart";

const AppRoutes = () => {
  const token = localStorage.getItem("token");
  console.log("Token in UnknownRouteRedirect:", token);
  return (
    <div className="router_Main" style={{ padding: "0px" }}>
      <Routes>
        <Route
          path="/public-account-stats/:login_id/*"
          element={<AccountMetricsPublicPage />}
        />
        <Route element={<PublicRoutes />}>
          <Route path="/signin" element={<Signin />} />
        </Route>
        {/* Private Routes */}
        <Route element={<PrivateRoutes />}>
          <Route
            path="/"
            element={
              <PageLayout headerName="Account List">
                <AccountList />
              </PageLayout>
            }
          />
          <Route
            path="/account-metrics/*"
            element={
              <PageLayout headerName="Account Metrics">
                <AccountMetrics />
              </PageLayout>
            }
          />
          <Route
            path="/account-analysis/*"
            element={
              <PageLayout headerName="Account Analysis">
                <AccountAnalysis />
              </PageLayout>
            }
          />
          {/* <Route
            path="/trading-view-chart"
            element={
              <PageLayout headerName="Trading View Chart">
                <TradingViewChart />
              </PageLayout>
            }
          /> */}
          <Route
            path="/journaling"
            element={
              <PageLayout headerName="Journaling">
                <Journaling />
              </PageLayout>
            }
          />
          {/* <Route
            path="/trading-objective"
            element={
              <PageLayout headerName="Trading Objective">
                <TradingObjective />
              </PageLayout>
            }
          /> */}
          {/* <Route
            path="/trading-history"
            element={
              <PageLayout headerName="Trading History">
                <TradingHistory />
              </PageLayout>
            }
          /> */}
          <Route
            path="/payout-request"
            element={
              <PageLayout headerName="Payout Request">
                <PayoutRequest />
              </PageLayout>
            }
          />
          <Route
            path="/payout-request/new-payout"
            element={
              <PageLayout headerName="Payout Request">
                <NewPayout />
              </PageLayout>
            }
          />
          <Route
            path="/trademate/*"
            element={
              <PageLayout headerName="Trademate">
                <Trademate />
              </PageLayout>
            }
          />
          <Route
            path="/account-tracker"
            element={
              <PageLayout headerName="Account Tracker">
                <AccountTracker />
              </PageLayout>
            }
          />
          <Route path="/trading-details" element={<TradingPlotChart />} />
          <Route
            path="/profile/*"
            element={
              <PageLayout headerName="Profile">
                <ProfilePage />
              </PageLayout>
            }
          />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

export default AppRoutes;
