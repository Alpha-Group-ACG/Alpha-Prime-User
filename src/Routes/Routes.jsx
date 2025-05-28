import React from 'react'
import { Routes, Route } from 'react-router-dom'
import PageLayout from '../PageLayout/PageLayout'
import AccountMetrics from '../Pages/AccountMetricsPage/AccountMetrics'
import AccountAnalysis from '../Pages/AccountAnalysisPage/AccountAnalysis'
import TradingViewChart from '../Pages/TradingViewChartPage/TradingViewChart'
import Journaling from '../Pages/JournalingPage/Journaling'
import TradingObjective from '../Pages/TradingObjectivePage/TradingObjective'
import PayoutRequest from '../Pages/PayoutRequestPage/PayoutRequest'
import Trademate from '../Pages/TradematePage/Trademate'
import AccountTracker from '../Pages/AccountTrackerPage/AccountTracker'
import TradingHistory from '../Pages/TradinghistoryPage/TradingHistory'

const AppRoutes = () => {
  return (
    <div className="router_Main" style={{ padding: "0px" }}>
      <Routes>
        <Route
          path="/"
          element={
            <PageLayout headerName="Account Metrics">
              <AccountMetrics />
            </PageLayout>
          }
        />
        <Route
          path="/account-metrics"
          element={
            <PageLayout headerName="Account Metrics">
              <AccountMetrics />
            </PageLayout>
          }
        />
        <Route
          path="/account-analysis"
          element={
            <PageLayout headerName="Account Analysis">
              <AccountAnalysis />
            </PageLayout>
          }
        />
        <Route
          path="/trading-view-chart"
          element={
            <PageLayout headerName="Trading View Chart">
              <TradingViewChart />
            </PageLayout>
          }
        />
        <Route
          path="/journaling"
          element={
            <PageLayout headerName="Journaling">
              <Journaling />
            </PageLayout>
          }
        />
        <Route
          path="/trading-objective"
          element={
            <PageLayout headerName="Trading Objective">
              <TradingObjective />
            </PageLayout>
          }
        />
        <Route
          path="/trading-history"
          element={
            <PageLayout headerName="Trading History">
              <TradingHistory />
            </PageLayout>
          }
        />
        <Route
          path="/payout-request"
          element={
            <PageLayout headerName="Payout Request">
              <PayoutRequest />
            </PageLayout>
          }
        />
        <Route
          path="/trademate"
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
      </Routes>
    </div>
  )
}

export default AppRoutes
