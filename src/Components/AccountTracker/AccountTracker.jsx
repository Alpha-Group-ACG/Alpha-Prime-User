import React from "react";
import "./AccountTracker.scss";
import DonutChart from "../../ReusableComponents/DonutChart/DonutChart";
import { Flex } from "antd";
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

const AccountTracker = () => {
  return (
    <Flex className="account-tracker-main">
      <Flex className="account-tracker-charts">
        <Flex className="Performance-chart">
          <AccountTrackerChart/>
        </Flex>
        <DonutChart />
      </Flex>
      <Flex className="account-tracker-data-container">
        <Flex className="main-container">
          <p>Current AUM</p>
          <h3>$300,000</h3>
        </Flex>
        <Flex className="main-container">
          <p>Net P&L</p>
          <h3>+97.24%</h3>
        </Flex>
        <Flex className="main-container">
          <p className="dual-line-data">
            <span>Monthly Average</span> <span>Gain</span>
          </p>

          <h3>-78.14%</h3>
        </Flex>
        <Flex className="main-container">
          <p className="dual-line-data">
            <span>Total No. Of</span> <span>accounts (Qualified)</span>
          </p>
          <h3>7</h3>
        </Flex>
        <Flex className="main-container">
          <p>Sharpe ratio</p>
          <h3>1.5</h3>
        </Flex>
        <Flex className="main-container">
          <p>Duration</p>
          <h3>6 years</h3>
        </Flex>
      </Flex>
      <Flex className="instrument-and-statistics">
        <Flex className="account-tracker-instruments">
          <Flex className="instruments-boxes-head-container">
            <p className="heading">Your Top 5 Instruments</p>
            <div className="segmented">
              <SegmentedControl
                options={["Volume", "Profit"]}
                defaultValue="Volume"
                // onChange={(val) => setActiveTab(val)}
                breakpoint={420}
                newClassName="round"
                className="ac-analysis-segmented bb-generic"
              />
            </div>
          </Flex>
          <Flex className="instruments-boxes">
            <p>ES (s&p 500)</p>
            <h3>30%</h3>
          </Flex>
          <Flex className="instruments-boxes">
            <p>NQ (nasdaq)</p>
            <h3>20%</h3>
          </Flex>
          <Flex className="instruments-boxes">
            <p>GC (gold)</p>
            <h3>10%</h3>
          </Flex>
          <Flex className="instruments-boxes">
            <p>CL (oil)</p>
            <h3>20%</h3>
          </Flex>
          <Flex className="instruments-boxes">
            <p>6E (eurusd)</p>
            <h3>20%</h3>
          </Flex>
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
                <h3>00</h3>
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
                <h3>00</h3>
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
                <h3>00</h3>
              </Flex>
            </Flex>
            <Flex className="advance-statistics-box">
              <Flex className="image-box">
                <BestDay />
              </Flex>
              <Flex className="inner-box">
                <p>Best Day</p>
                <h3>00</h3>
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
                <h3>00</h3>
              </Flex>
            </Flex>
            <Flex className="advance-statistics-box">
              <Flex className="image-box">
                <BestDay />
              </Flex>
              <Flex className="inner-box">
                <p>Best Month</p>
                <h3>00</h3>
              </Flex>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
      <Flex className="account-tracker-table">
        <Flex className="headline">
          <p>Account List</p>
        </Flex>
        <AccountTrackerTable/>
      </Flex>
      <Flex className="account-tracker-last-component">
        <Flex className="report-section">
          <p>Get Detailed Report</p>
          <h3>Loreum ipsum dolor set ipsum dolor set</h3>
        </Flex>
        <NormalButton text="Download Report"/>
      </Flex>
    </Flex>
  );
};

export default AccountTracker;
