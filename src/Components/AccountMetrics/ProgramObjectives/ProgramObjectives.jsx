import { Flex } from "antd";
import React, { useEffect, useState } from "react";
import "./ProgramObjectives.scss";
import Calendar from "../../../ReusableComponents/Calendar/Calendar";
import TradingObjectiveChart from "../../../ReusableComponents/TradingObjectiveChart/TradingObjectiveChart";
import StatusButton from "../../../ReusableComponents/Button/StatusButton/StatusButton";
import BorderButton from "../../../ReusableComponents/Button/BorderButton/BorderButton";
import AccountProgress from "../../../ReusableComponents/AccountProgress/AccountProgress";
import ConsistencyScore from "../../../ReusableComponents/ConsistencyScore/ConsistencyScore";
import { ReactComponent as UpArrow } from "../../../Assets/Icons/UpArrow.svg";
import { ReactComponent as DownArrow } from "../../../Assets/Icons/DownArrow.svg";
import moment from "moment";
import CalendarComponent from "../../../ReusableComponents/Calendar/CalendarComponent/CalendarComponent";
import { FormatUSD } from "../../../utils/helpers/string";

const ProgramObjectives = ({ accountMetrics, balanceEquity }) => {
  const [showCalendar, setShowCalendar] = useState(true);
  const [selectedDateValue, setSelectedDateValue] = useState([]);
  const calculateData = accountMetrics?.account_metrics?.calculated_data;
  const objectiveData = accountMetrics?.account_metrics?.program_objectives;

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [selectedDateValue?.length]);

  console.log("objectiveData", objectiveData, calculateData);

  return (
    <Flex className="program-objectives">
      {!selectedDateValue?.length ? (
        <>
          <Flex className="first-container">
            <TradingObjectiveChart
              balanceEquity={balanceEquity}
              accountMetrics={accountMetrics}
            />
            <Flex className="data-boxes">
              <Flex className="date-box">
                <p className="data">Start Date</p>
                <p className="data-status">
                  {accountMetrics?.created_at
                    ? moment(accountMetrics?.created_at).format("D MMM, YYYY")
                    : "-"}
                </p>
              </Flex>
              <Flex className="date-box">
                <p className="data">Total Profit</p>
                <p
                  className={`data-status ${
                    (accountMetrics?.total_profit ?? 0) < 0
                      ? "red-txt"
                      : "green-txt"
                  }`}
                >
                  {FormatUSD(accountMetrics?.total_profit || 0)}
                </p>
              </Flex>
              <Flex className="date-box">
                <p className="data">Account Size</p>
                <p className="data-status">
                  {`${FormatUSD(accountMetrics?.initial_deposit || 0)}`}
                </p>
              </Flex>
              <Flex className="date-box">
                <p className="data">Login Id</p>
                <p className="data-status">
                  {accountMetrics?.login_id || "-"}{" "}
                </p>
              </Flex>
              <Flex className="date-box">
                <p className="data">Status</p>
                <StatusButton text={accountMetrics?.status || "N/A"} />
              </Flex>
            </Flex>
          </Flex>
          <Flex className="second-container">
            <Flex className="trading-objective">
              <Flex className="trading-objective-header">
                <p className="headline">Trading Objective</p>
                <Flex className="arrow-img"></Flex>
              </Flex>
              {/* <Flex className="objective-description">
                <Flex className="description">
                  <p>
                    Max Trading Days:&nbsp;
                    {objectiveData?.trading_days}
                  </p>
                  <p>
                    Results:&nbsp;
                    {objectiveData?.trading_days}
                  </p>
                </Flex>
                <StatusButton text={objectiveData?.trading_days_status} />
              </Flex> */}
              <Flex className="objective-description">
                <Flex className="description">
                  <p>
                    Max Loss Target:&nbsp;
                    {FormatUSD(objectiveData?.max_loss_target) ?? "-"}
                  </p>
                  <p>
                    Results:&nbsp;
                    {FormatUSD(objectiveData?.max_loss) ?? "-"}
                  </p>
                  <p>
                    Remaining:&nbsp;
                    {FormatUSD(objectiveData?.remaining_max_loss) ?? "-"}
                  </p>
                </Flex>
                <StatusButton text={objectiveData?.max_loss_status ?? "-"} />
              </Flex>
              <Flex className="objective-description">
                <Flex className="slider-box">
                  <Flex className="slider">
                    <Flex className="description">
                      <p>
                        Max Daily Loss Target:&nbsp;
                        {FormatUSD(objectiveData?.max_daily_loss_target) ?? "-"}
                      </p>
                      <p>
                        Results:&nbsp;
                        {FormatUSD(objectiveData?.max_daily_loss) ?? "-"}
                      </p>
                      <p>
                        Remaining:&nbsp;
                        {FormatUSD(objectiveData?.remaining_daily_max_loss) ??
                          "-"}
                      </p>
                    </Flex>
                    <StatusButton
                      text={objectiveData?.max_daily_loss_status ?? "-"}
                    />
                  </Flex>
                  <AccountProgress
                    current={objectiveData?.max_daily_loss || 0}
                    target={objectiveData?.max_daily_loss_target || 0}
                  />
                </Flex>
              </Flex>

              {/* <Flex className="objective-description">
                <Flex className="slider-box">
                  <Flex className="slider">
                    <Flex className="description">
                      <p>Consistency Score</p>
                      <p>
                        Results :&nbsp;
                        {calculateData?.consistency || 0}
                      </p>
                    </Flex>
                    <StatusButton text={objectiveData?.status || "N/A"} />
                  </Flex>
                  <ConsistencyScore score={calculateData?.consistency || 0} />
                </Flex>
              </Flex> */}
            </Flex>
            <Flex className="trading-data-container">
              <Flex className="large-data-container">
                <Flex className="inner-container">
                  {/* <Flex className="date-container">
                    <p>Equity</p>
                    <h3>
                      {accountMetrics?.account_balance_equity?.equity != null
                        ? `${FormatUSD(
                            accountMetrics?.account_balance_equity.equity
                          )}`
                        : "-"}
                    </h3>
                  </Flex> */}
                  <Flex className="date-container">
                    <p>Balance</p>
                    <h3>
                      {accountMetrics?.account_balance_equity?.balance != null
                        ? `${FormatUSD(
                            accountMetrics?.account_balance_equity.balance
                          )}`
                        : "-"}
                    </h3>
                  </Flex>
                  <Flex className="date-container">
                    <p>No. of trades</p>
                    <h3>{calculateData?.total_trades ?? "-"}</h3>
                  </Flex>
                  <Flex className="date-container">
                    <p>Lots</p>
                    <h3>{calculateData?.lots ?? "-"}</h3>
                  </Flex>
                </Flex>

                <Flex className="inner-container">
                  <Flex className="date-container">
                    <p>Win rate</p>
                    <h3>
                      {calculateData?.win_rate != null
                        ? `${calculateData.win_rate.toFixed(2)}%`
                        : "-"}
                    </h3>
                  </Flex>
                  <Flex className="date-container">
                    <p>Highest</p>
                    <h3>
                      {calculateData?.highest != null
                        ? FormatUSD(calculateData.highest)
                        : "-"}
                    </h3>
                  </Flex>
                  <Flex className="date-container">
                    <p>Average profit</p>
                    <h3 className="gold-color">
                      {calculateData?.average_profit != null
                        ? FormatUSD(calculateData.average_profit)
                        : "-"}
                    </h3>
                  </Flex>
                  <Flex className="date-container">
                    <p>Average loss</p>
                    <h3>
                      {calculateData?.average_loss != null
                        ? FormatUSD(calculateData.average_loss)
                        : "-"}
                    </h3>
                  </Flex>
                </Flex>

                <Flex className="inner-container">
                  <Flex className="date-container">
                    <p>Average RRR</p>
                    <h3>{calculateData?.average_rrr ?? "-"}</h3>
                  </Flex>
                  <Flex className="date-container">
                    <p>Expectancy</p>
                    <h3>
                      {calculateData?.expectancy_ratio != null
                        ? FormatUSD(calculateData.expectancy_ratio)
                        : "-"}
                    </h3>
                  </Flex>
                  <Flex className="date-container">
                    <p>Profit factor</p>
                    <h3>
                      {calculateData?.profit_factor != null
                        ? FormatUSD(calculateData.profit_factor)
                        : "-"}
                    </h3>
                  </Flex>
                  <Flex className="date-container">
                    <p>Interest</p>
                    <h3>N/A</h3>
                  </Flex>
                  {/* <Flex className="date-container">
                    <p>Rollover Equity</p>
                    <h3>N/A</h3>
                  </Flex> */}
                </Flex>

                <Flex className="inner-container">
                  <Flex className="date-container">
                    <p>Rollover Balance</p>
                    <h3>N/A</h3>
                  </Flex>
                  <Flex className="date-container">
                    <p>Breached at</p>
                    <h3>N/A</h3>
                  </Flex>
                  <Flex className="date-container">
                    <p>Breached balance</p>
                    <h3>N/A</h3>
                  </Flex>
                  {/* <Flex className="date-container">
                    <p>Breached equity</p>
                    <h3>N/A</h3>
                  </Flex> */}
                </Flex>
              </Flex>

              <Flex className="small-data-container">
                <Flex className="inner-data-container">
                  <p>Timezone:</p>
                  <p>GMT+0</p>
                </Flex>
                <Flex className="inner-data-container">
                  <p>Last Updated:</p>
                  <p className="gold-color">N/A</p>
                </Flex>
              </Flex>
            </Flex>
          </Flex>
          <Flex className="third-container">
            <div className="left-line"></div>
            <BorderButton
              text={showCalendar ? "Show Less" : "Show More"}
              onClick={() => setShowCalendar(!showCalendar)}
              controlHeight={30}
              RightIcon={showCalendar ? <UpArrow /> : <DownArrow />}
            />
            <div className="right-line"></div>
          </Flex>
        </>
      ) : (
        <CalendarComponent
          selectedDateValue={selectedDateValue}
          setSelectedDateValue={setSelectedDateValue}
        />
      )}

      {showCalendar && (
        <Calendar
          selectedDateValue={selectedDateValue}
          setSelectedDateValue={setSelectedDateValue}
          data={accountMetrics?.account_metrics}
        />
      )}
    </Flex>
  );
};

export default ProgramObjectives;
