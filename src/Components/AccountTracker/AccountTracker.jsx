import React from "react";
import "./AccountTracker.scss";
import DonutChart from "../../ReusableComponents/DonutChart/DonutChart";
import { Flex, Spin } from "antd";
import SegmentedControl from "../../ReusableComponents/SegmentedControl/SegmentedControl";
import { ReactComponent as Volatility } from "../../Assets/Icons/Volatility.svg";
import { ReactComponent as Drawdown } from "../../Assets/Icons/Drawdown.svg";
import { ReactComponent as AbsoluteReturns } from "../../Assets/Icons/AbsoluteReturns.svg";
import { ReactComponent as BestDay } from "../../Assets/Icons/BestDay.svg";
import { ReactComponent as AnnualizedReturn } from "../../Assets/Icons/AnnualisedReturn.svg";
import { ReactComponent as BestMonth } from "../../Assets/Icons/BestMonth.svg";
import AccountTrackerTable from "./AccountTrackerTable/AccountTrackerTable";
import NormalButton from "../../ReusableComponents/Button/NormalButton/NormalButton";
import AccountTrackerChart from "./AccountTrackerChart/AccountTrackerChart";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { cleanObject, FormatUSD } from "../../utils/helpers/string";
import {
  getFundedAccountStats,
  getLotsPnL,
  getQualifiedAccountList,
  getPerformanceChart,
  getAccountStatistics,
} from "../../utils/apis/accountTracker";

const AccountTracker = () => {
  const [activeInstrumentTab, setActiveInstrumentTab] = useState(() => {});

  const { idToken } = useSelector((state) => state.auth);
  const [params, setParams] = useState({
    page: 1,
    page_size: 10,
    search: "",
  });
  const [PerformanceParams, setPerformanceParams] = useState({
    range: null,
    to: "",
    from: "",
  });

  const [fundedAccountStats, setFundedAccountStats] = useState(null);
  const [lotsPnL, setLotsPnL] = useState(null);
  const [qualifiedAccountList, setQualifiedAccountList] = useState(null);
  const [performanceChart, setPerformanceChart] = useState(null);
  const [accountStatistics, setAccountStatistics] = useState(null);

  const [loadingFunded, setLoadingFunded] = useState(false);
  const [loadingLots, setLoadingLots] = useState(false);
  const [loadingQualified, setLoadingQualified] = useState(false);
  const [loadingPerformance, setLoadingPerformance] = useState(false);
  const [loadingStatistics, setLoadingStatistics] = useState(false);

  const fetchFundedAccountStats = async () => {
    setLoadingFunded(true);
    try {
      const data = await getFundedAccountStats(idToken, cleanObject(params));
      setFundedAccountStats(data?.data);
    } catch (e) {
      setFundedAccountStats(null);
    } finally {
      setLoadingFunded(false);
    }
  };

  const fetchLotsPnL = async () => {
    setLoadingLots(true);
    try {
      const data = await getLotsPnL(idToken, cleanObject(params));
      setLotsPnL(data?.data);
    } catch (e) {
      setLotsPnL(null);
    } finally {
      setLoadingLots(false);
    }
  };

  const fetchQualifiedAccountList = async () => {
    setLoadingQualified(true);
    try {
      const data = await getQualifiedAccountList(idToken, cleanObject(params));
      setQualifiedAccountList(data?.data);
    } catch (e) {
      setQualifiedAccountList(null);
    } finally {
      setLoadingQualified(false);
    }
  };

  const fetchPerformanceChart = async () => {
    setLoadingPerformance(true);
    try {
      const data = await getPerformanceChart(
        idToken,
        cleanObject(PerformanceParams)
      );
      setPerformanceChart(data?.data);
    } catch (e) {
      setPerformanceChart(null);
    } finally {
      setLoadingPerformance(false);
    }
  };

  const fetchAccountStatistics = async () => {
    setLoadingStatistics(true);
    try {
      const data = await getAccountStatistics(idToken, cleanObject(params));
      setAccountStatistics(data?.data?.account_statistics);
    } catch (e) {
      setAccountStatistics(null);
    } finally {
      setLoadingStatistics(false);
    }
  };

  useEffect(() => {
    if (idToken) {
      fetchFundedAccountStats();
      fetchLotsPnL();
      fetchAccountStatistics();
    }
  }, [idToken]);
  useEffect(() => {
    fetchQualifiedAccountList();
  }, [params]);
  useEffect(() => {
    fetchPerformanceChart();
  }, [PerformanceParams]);
  console.log(accountStatistics, "account_statistics");

  const getTopInstruments = () => {
    if (!lotsPnL) return [];

    if (activeInstrumentTab === "Profit") {
      const totalPnl =
        lotsPnL.pnl.reduce((sum, item) => sum + Math.abs(item.pnl), 0) || 1;
      return lotsPnL.pnl
        .sort((a, b) => Math.abs(b.pnl) - Math.abs(a.pnl))
        .slice(0, 5)
        .map((item) => ({
          name: item.contractGroupId,
          value: item.pnl,
          percent: ((Math.abs(item.pnl) / totalPnl) * 100).toFixed(0),
        }));
    } else {
      // Default to "Lots"
      const totalLots =
        lotsPnL.lots.reduce((sum, item) => sum + item.lots, 0) || 1;
      return lotsPnL.lots
        .sort((a, b) => b.lots - a.lots)
        .slice(0, 5)
        .map((item) => ({
          name: item.contractGroupId,
          value: item.lots,
          percent: ((item.lots / totalLots) * 100).toFixed(0),
        }));
    }
  };

  return (
    <Flex className="account-tracker-main">
      <Flex className="account-tracker-charts">
        <Flex className="Performance-chart">
          <AccountTrackerChart
            performanceChart={performanceChart}
            performanceParams={PerformanceParams}
            setPerformanceParams={setPerformanceParams}
            loading={loadingPerformance}
          />
        </Flex>
        <DonutChart
          getTopInstruments={getTopInstruments}
          loading={loadingLots}
        />
      </Flex>
      <Spin size="large" spinning={loadingFunded || loadingStatistics}>
        <Flex className="account-tracker-data-container">
          <Flex className="main-container">
            <p>Current AUM</p>
            <h3>{FormatUSD(fundedAccountStats?.current_aum) ?? "-"}</h3>
          </Flex>
          <Flex className="main-container">
            <p>Net P&L</p>
            <h3
              style={{
                color:
                  fundedAccountStats?.total_net_pnl > 0
                    ? "#28c76f"
                    : fundedAccountStats?.total_net_pnl < 0
                    ? "#ea5455"
                    : "inherit",
              }}
            >
              {FormatUSD(fundedAccountStats?.total_net_pnl) ?? "-"}
            </h3>
          </Flex>
          <Flex className="main-container">
            <p className="dual-line-data">
              <span>Monthly Average</span> <span>Gain</span>
            </p>

            <h3
              style={{
                color:
                  fundedAccountStats?.monthly_average_gain > 0
                    ? "#28c76f"
                    : fundedAccountStats?.monthly_average_gain < 0
                    ? "#ea5455"
                    : "inherit",
              }}
            >
              {`${fundedAccountStats?.monthly_average_gain.toFixed(2)}%` ?? "-"}{" "}
            </h3>
          </Flex>
          <Flex className="main-container">
            <p className="dual-line-data">
              <span>Total No. Of</span> <span>accounts (Qualified)</span>
            </p>
            <h3>{fundedAccountStats?.no_qualified_accounts ?? "-"}</h3>
          </Flex>
          <Flex className="main-container">
            <p>Sharpe ratio</p>
            <h3>{fundedAccountStats?.sharpe_ratio ?? "-"}</h3>
          </Flex>
          <Flex className="main-container">
            <p>Duration</p>
            <h3>{fundedAccountStats?.duration ?? "-"}</h3>
          </Flex>
        </Flex>
        <Flex className="instrument-and-statistics">
          <Flex className="account-tracker-instruments">
            <Flex className="instruments-boxes-head-container">
              <p className="heading">Your Top 5 Instruments</p>
              <div className="segmented">
                <SegmentedControl
                  options={["Lots", "Profit"]}
                  value={activeInstrumentTab}
                  onChange={(val) => setActiveInstrumentTab(val)}
                  breakpoint={420}
                  newClassName="round"
                  className="ac-analysis-segmented bb-generic"
                />
              </div>
            </Flex>
            {getTopInstruments().map((item, idx) => (
              <Flex className="instruments-boxes" key={item.name}>
                <p>{item.name}</p>
                <h3
                  className={
                    activeInstrumentTab === "Profit"
                      ? item.value < 0
                        ? "red-txt"
                        : "green-txt"
                      : ""
                  }
                >
                  {activeInstrumentTab === "Profit"
                    ? `${item.value >= 0 ? "+" : ""}${FormatUSD(item.value)}`
                    : `${item.value}`}
                </h3>
              </Flex>
            ))}
          </Flex>
          <Flex className="advance-statistics">
            <Flex className="advance-statistics-header">
              <p>Advance Statistics</p>
            </Flex>
            <Flex className="advance-statistics-main-box">
              <Flex className="advance-statistics-box">
                <Flex className="image-box">
                  <Volatility />
                </Flex>
                <Flex className="inner-box">
                  <p>Volatility</p>
                  <h3>
                    {typeof accountStatistics?.volatility === "number"
                      ? accountStatistics?.volatility.toFixed(2)
                      : "--"}
                  </h3>
                </Flex>
              </Flex>
              <Flex className="advance-statistics-box">
                <Flex className="image-box">
                  <Drawdown />
                </Flex>
                <Flex className="inner-box">
                  <p className="dual-line-data">
                    <span>Max</span>
                    <span>Drawdown</span>
                  </p>
                  <h3>
                    {typeof accountStatistics?.max_drawdown === "number"
                      ? accountStatistics?.max_drawdown.toFixed(2)
                      : "--"}
                  </h3>
                </Flex>
              </Flex>
              <Flex className="advance-statistics-box">
                <Flex className="image-box">
                  <AbsoluteReturns />
                </Flex>
                <Flex className="inner-box">
                  <p className="dual-line-data">
                    <span>Absolute</span> <span>Returns</span>
                  </p>
                  <h3>
                    {typeof accountStatistics?.abs_return === "number"
                      ? accountStatistics?.abs_return.toFixed(2)
                      : "--"}
                  </h3>
                </Flex>
              </Flex>
              <Flex className="advance-statistics-box">
                <Flex className="image-box">
                  <BestDay />
                </Flex>
                <Flex className="inner-box">
                  <p>Best Day</p>
                  <h3>
                    {typeof accountStatistics?.best_day_pnl === "number"
                      ? accountStatistics?.best_day_pnl.toFixed(2)
                      : "--"}
                  </h3>
                </Flex>
              </Flex>
              <Flex className="advance-statistics-box">
                <Flex className="image-box">
                  <AnnualizedReturn />
                </Flex>
                <Flex className="inner-box">
                  <p className="dual-line-data">
                    <span>Annualised</span> <span>Returns</span>
                  </p>
                  <h3>{"--"}</h3>
                </Flex>
              </Flex>
              <Flex className="advance-statistics-box">
                <Flex className="image-box">
                  <BestMonth />
                </Flex>
                <Flex className="inner-box">
                  <p>Best Month</p>
                  <h3>
                    {typeof accountStatistics?.best_month_pnl === "number"
                      ? accountStatistics?.best_month_pnl.toFixed(2)
                      : "--"}
                  </h3>
                </Flex>
              </Flex>
            </Flex>
          </Flex>
        </Flex>
      </Spin>
      <Flex className="account-tracker-table">
        <Flex className="headline">
          <p>Account List</p>
        </Flex>
        <AccountTrackerTable
          accountList={qualifiedAccountList}
          setParams={setParams}
          params={params}
          isLoading={loadingQualified}
        />
      </Flex>
      {/* <Flex className="account-tracker-last-component">
        <Flex className="report-section">
          <p>Get Detailed Report</p>
          <h3>Loreum ipsum dolor set ipsum dolor set</h3>
        </Flex>
        <NormalButton text="Download Report" />
      </Flex> */}
    </Flex>
  );
};

export default AccountTracker;
