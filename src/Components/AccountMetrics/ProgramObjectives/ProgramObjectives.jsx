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
import { getAccountMetrics } from "../../../utils/apis/metrics";
import { useSelector } from "react-redux";

const ProgramObjectives = () => {
  const [showCalendar, setShowCalendar] = useState(true);
  const { idToken } = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(false);

  const [calculatedData, setCalculatedData] = useState({
    results: [],
    count: 0,
  });

  const [balanceEquity, setBalanceEquity] = useState({
    results: [],
    count: 0,
  });

  const fetchAccountMetrics = async () => {
    try {
      setIsLoading(true);
      const userData = await getAccountMetrics(idToken, "292652");
      setCalculatedData(userData?.data?.data?.account_metrics?.calculated_data);
      const balanceData = await getAccountMetrics(idToken, "292652");
      setBalanceEquity(balanceData?.data?.data?.account_balance_equity);
    } catch (error) {
      console.error("Error fetching account metrics", error);
      setCalculatedData({ results: [], count: 0 });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAccountMetrics();
  }, []);

  console.log(calculatedData, "Account metricsssssss");

  return (
    <Flex className="program-objectives">
      <Flex className="first-container">
        <TradingObjectiveChart />
        <Flex className="data-boxes">
          <Flex className="date-box">
            <p className="data">Start Date</p>
            <p className="data-status">1 Feb, 2022</p>
          </Flex>
          <Flex className="date-box">
            <p className="data">Total Profit</p>
            <p className="data-status">$ 500,000.00</p>
          </Flex>
          <Flex className="date-box">
            <p className="data">Account Size</p>
            <p className="data-status">$ 500,000.00</p>
          </Flex>
          <Flex className="date-box">
            <p className="data">Login Id</p>
            <p className="data-status">1880990</p>
          </Flex>
          <Flex className="date-box">
            <p className="data">Status</p>
            <StatusButton text="In progress" />
          </Flex>
        </Flex>
      </Flex>
      <Flex className="second-container">
        <Flex className="trading-objective">
          <Flex className="trading-objective-header">
            <p className="headline">Trading Objective</p>
            <Flex className="arrow-img"></Flex>
          </Flex>
          <Flex className="objective-description">
            <Flex className="description">
              <p>Max Trading Days: 3</p>
              <p>Results : $ 480.46</p>
            </Flex>
            <StatusButton text="Passed" />
          </Flex>
          <Flex className="objective-description">
            <Flex className="description">
              <p>Max Loss: -$150</p>
              <p>Results : $ 480.46</p>
            </Flex>
            <StatusButton text="Failed" />
          </Flex>
          <Flex className="objective-description">
            <Flex className="slider-box">
              <Flex className="slider">
                <Flex className="description">
                  <p>Max Trading Days: 3</p>
                  <p>Results : $ 480.46</p>
                </Flex>
                <StatusButton text="In progress" />
              </Flex>
              <AccountProgress />
            </Flex>
          </Flex>
          <Flex className="objective-description">
            <Flex className="slider-box">
              <Flex className="slider">
                <Flex className="description">
                  <p>Max Trading Days: 3</p>
                  <p>Results : $ 480.46</p>
                </Flex>
                <StatusButton text="Passed" />
              </Flex>
              <ConsistencyScore score={60} />
            </Flex>
          </Flex>
        </Flex>
        <Flex className="trading-data-container">
          <Flex className="large-data-container">
            <Flex className="inner-container">
              <Flex className="date-container">
                <p>Equity</p>
                <h3>{balanceEquity?.equity}</h3>
              </Flex>
              <Flex className="date-container">
                <p>Balance</p>
                <h3>$ {balanceEquity?.balance}</h3>
              </Flex>
              <Flex className="date-container">
                <p>No. of trades</p>
                <h3>{calculatedData?.total_trades ?? "-"}</h3>
              </Flex>
              <Flex className="date-container">
                <p>Lots</p>
                <h3>{calculatedData?.lots ?? "-"}</h3>
              </Flex>
            </Flex>

            <Flex className="inner-container">
              <Flex className="date-container">
                <p>Win rate</p>
                <h3>{calculatedData?.win_rate?.toFixed(2) ?? "0.00"}%</h3>
              </Flex>
              <Flex className="date-container">
                <p>Highest</p>
                <h3>$ {calculatedData?.highest ?? "-"}</h3>
              </Flex>
              <Flex className="date-container">
                <p>Average profit</p>
                <h3 className="gold-color">
                  $ {calculatedData?.average_profit ?? "-"}
                </h3>
              </Flex>
              <Flex className="date-container">
                <p>Average loss</p>
                <h3>$ {calculatedData?.average_loss ?? "-"}</h3>
              </Flex>
            </Flex>

            <Flex className="inner-container">
              <Flex className="date-container">
                <p>Average RRR</p>
                <h3>{calculatedData?.average_rrr ?? "-"}</h3>
              </Flex>
              <Flex className="date-container">
                <p>Expectancy</p>
                <h3>$ {calculatedData?.expectancy_ratio ?? "-"}</h3>
              </Flex>
              <Flex className="date-container">
                <p>Profit factor</p>
                <h3>$ {calculatedData?.profit_factor ?? "-"}</h3>
              </Flex>
              <Flex className="date-container">
                <p>Interest</p>
                <h3>N/A</h3> {/* Replace with API value if available */}
              </Flex>
              <Flex className="date-container">
                <p>Rollover Equity</p>
                <h3>N/A</h3> {/* Replace with API value if available */}
              </Flex>
            </Flex>

            <Flex className="inner-container">
              <Flex className="date-container">
                <p>Rollover Balance</p>
                <h3>N/A</h3> {/* Replace with API value if available */}
              </Flex>
              <Flex className="date-container">
                <p>Breached at</p>
                <h3>N/A</h3>
              </Flex>
              <Flex className="date-container">
                <p>Breached balance</p>
                <h3>N/A</h3>
              </Flex>
              <Flex className="date-container">
                <p>Breached equity</p>
                <h3>N/A</h3>
              </Flex>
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
      {showCalendar && <Calendar />}
    </Flex>
  );
};

export default ProgramObjectives;
