import React from "react";
import "./AdvancedStatistics.scss";
import LineChartWithLegend from "../../../../ReusableComponents/LineChartWithLegend/LineChartWithLegend";
import { Flex } from "antd";
import SmallCalendar from "../../../../ReusableComponents/SmallCalendar/SmallCalendar";
import { ReactComponent as DownArrow } from "../../../../Assets/Icons/DownArrow.svg";
import CustomTable from "../../../../ReusableComponents/CustomTable/CustomTable";
import { useTheme } from "../../../../Context/ThemeContext";
import JournalingFilterButton from "../../../Journaling/JournalingFilterButton/JournalingFilterButton";

const AdvancedStatistics = () => {
  const actions = ["Buy", "Sell"];
  const symbols = ["EUR/USD", "USD/JPY", "GBP/USD"];

  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const data = Array.from({ length: 50 }, (_, i) => {
    const action = actions[Math.floor(Math.random() * actions.length)];
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    const openTime = "02/07/2024 04:07:43";
    const closeTime = "02/07/2024 04:07:43";
    const lots = "0.16";
    const sl = "1.24";
    const tp = "1.18";
    const openPrice = "1.862.08";
    const closePrice = `${Math.floor(Math.random() * 10)}/${Math.floor(
      Math.random() * 10
    )}/${Math.floor(Math.random() * 30)}`;
    const pips = "-3.651";
    const profit = "-3.651";
    const duration = `${Math.floor(Math.random() * 3) + 1}D`;
    const gain = "-0.10%";

    return {
      key: i + 1,
      id: 67592488 + i,
      openTime,
      closeTime,
      symbol,
      action,
      lots,
      sl,
      tp,
      openPrice,
      closePrice,
      pips,
      profit,
      duration,
      gain,
    };
  });

  const columns = [
    {
      title: "Id",
      dataIndex: "id",
      key: "id",
      width: 125,
      render: (id, row) => {
        return (
          <Flex className="id-trade-history" vertical>
            <p
            //   style={{ textDecoration: "underline", cursor: "pointer" }}
            //   onClick={() => {
            //     setSelectedTradeData(null); // Reset first to allow re-click
            //     setTimeout(() => {
            //       setSelectedTradeData(row);
            //       setGraphModalOpen(true);
            //     }, 0);
            //   }}
            >
              {id}
            </p>
          </Flex>
        );
      },
    },
    {
      title: "Open Time",
      dataIndex: "openTime",
      key: "openTime",
      width: 110,
      render: (openTime) => {
        const [open, time] = openTime.split(" ");
        return (
          <div>
            <p>{open}</p>
            <p>{time}</p>
          </div>
        );
      },
    },
    {
      title: "Close Time",
      dataIndex: "closeTime",
      key: "closeTime",
      width: 110,
      render: (closeTime) => {
        const [close, time] = closeTime.split(" ");
        return (
          <div>
            <p>{close}</p>
            <p>{time}</p>
          </div>
        );
      },
    },
    { title: "Symbol", dataIndex: "symbol", key: "symbol", width: 110 },
    {
      title: "Action",
      dataIndex: "action",
      key: "action",
      width: 110,
      render: (action) => (
        <span style={{ color: action === "Buy" ? "#39912F" : "#CB2F2E" }}>
          {action}
        </span>
      ),
    },
    { title: "Lots", dataIndex: "lots", key: "lots", width: 110 },
    { title: "SL(pips)", dataIndex: "sl", key: "sl", width: 110 },
    { title: "TP(pips)", dataIndex: "tp", key: "tp", width: 110 },
    {
      title: "Open Price",
      dataIndex: "openPrice",
      key: "openPrice",
      width: 110,
    },
    {
      title: "Close Price",
      dataIndex: "closePrice",
      key: "closePrice",
      width: 110,
    },
    {
      title: "Pips",
      dataIndex: "pips",
      key: "pips",
      width: 110,
      render: (pips) => (
        <span style={{ color: parseFloat(pips) < 0 ? "#CB2F2E" : "#39912F" }}>
          {pips}
        </span>
      ),
    },
    {
      title: "Profit",
      dataIndex: "profit",
      key: "profit",
      width: 110,
      render: (profit) => (
        <span style={{ color: parseFloat(profit) < 0 ? "#CB2F2E" : "#39912F" }}>
          {profit}
        </span>
      ),
    },
    {
      title: "Duration",
      dataIndex: "duration",
      key: "duration",
      width: 110,
    },
    {
      title: "Gain",
      dataIndex: "gain",
      key: "gain",
      width: 110,
      render: (gain) => (
        <span style={{ color: parseFloat(gain) < 0 ? "#CB2F2E" : "#39912F" }}>
          {gain}
        </span>
      ),
    },
    { title: "Graph", dataIndex: "graph", key: "graph", width: 112 },
  ];

  const myExpandedRowRender = () => (
    <Flex className="main-expandDropdown">
      <Flex className="row1-table-description">
        <Flex className="row1-all-items">
          <h3>Is this a counter trend trade?</h3>
          <p>No</p>
        </Flex>
        <Flex className="row1-all-items">
          <h3>Trigger</h3>
          <p>-</p>
        </Flex>
        <Flex className="row1-all-items">
          <h3>Supporting Evidence</h3>
          <p>-</p>
        </Flex>
        <Flex className="row1-all-items">
          <h3>Opposing Evidence</h3>
          <p>-</p>
        </Flex>
        <Flex className="row1-all-items">
          <h3>Heads up</h3>
          <p>-</p>
        </Flex>
      </Flex>
      <Flex className="row2-main-container">
        <Flex className="row2-table-description">
          <Flex className="row2-header">
            <h3>EntryPlans</h3>
          </Flex>

          <Flex className="row2-table-content">
            <Flex className="row2-all-items">
              <h3>Entry Oder Price</h3>
              <p>No</p>
            </Flex>
            <Flex className="row2-all-items">
              <h3>Max stop price</h3>
              <p>-</p>
            </Flex>
            <Flex className="row2-all-items">
              <h3>Size</h3>
              <p>-</p>
            </Flex>
            <Flex className="row2-all-items">
              <h3>Max $ Loss</h3>
              <p>-</p>
            </Flex>
          </Flex>
        </Flex>

        <Flex className="row2-table-description">
          <Flex className="row2-header">
            <h3>Exit Plans</h3>
          </Flex>

          <Flex className="row2-table-content">
            <Flex className="row2-all-items">
              <h3>Technical Stop</h3>
              <p>No</p>
            </Flex>
            <Flex className="row2-all-items">
              <h3>Exit target/Trigger</h3>
              <p>-</p>
            </Flex>
            <Flex className="row2-all-items">
              <h3>Time Stop</h3>
              <p>-</p>
            </Flex>
            <Flex className="row2-all-items">
              <h3>Est. Risk/Reward</h3>
              <p>-</p>
            </Flex>
          </Flex>
        </Flex>
      </Flex>

      <Flex className="row3-table-description">
        <h3>Notes/Insights/Results</h3>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt.
        </p>
      </Flex>
    </Flex>
  );
  return (
    <Flex className="advanced-statistics-data-component">
      <Flex className="statistics-first-component">
        <Flex className="scroller-component">
          <Flex className="countries-container">
            <Flex className="left-info">
              <Flex className="countries-flag">
                <img
                  src="https://flagcdn.com/w40/us.png"
                  alt="usd"
                  className="flag-icon"
                />
                <span className="currency-code">USD /</span>
                <img
                  src="https://flagcdn.com/w40/jp.png"
                  alt="jpy"
                  className="flag-icon"
                />
                <span className="currency-code">JPY</span>
              </Flex>
              <Flex className="currency-names">U.D DOLLOR / JAPANESE YEN</Flex>
            </Flex>
            <Flex className="right-info">
              <div className="price">115.451</div>
              <div className="change">+0.00177 (+0.13%)</div>
            </Flex>
          </Flex>
          <Flex className="countries-container">
            <Flex className="left-info">
              <Flex className="countries-flag">
                <img
                  src="https://flagcdn.com/w40/us.png"
                  alt="usd"
                  className="flag-icon"
                />
                <span className="currency-code">USD /</span>
                <img
                  src="https://flagcdn.com/w40/jp.png"
                  alt="jpy"
                  className="flag-icon"
                />
                <span className="currency-code">JPY</span>
              </Flex>
              <Flex className="currency-names">U.D DOLLOR / JAPANESE YEN</Flex>
            </Flex>
            <Flex className="right-info">
              <div className="price">115.451</div>
              <div className="change">+0.00177 (+0.13%)</div>
            </Flex>
          </Flex>
          <Flex className="countries-container">
            <Flex className="left-info">
              <Flex className="countries-flag">
                <img
                  src="https://flagcdn.com/w40/us.png"
                  alt="usd"
                  className="flag-icon"
                />
                <span className="currency-code">USD /</span>
                <img
                  src="https://flagcdn.com/w40/jp.png"
                  alt="jpy"
                  className="flag-icon"
                />
                <span className="currency-code">JPY</span>
              </Flex>
              <Flex className="currency-names">U.D DOLLOR / JAPANESE YEN</Flex>
            </Flex>
            <Flex className="right-info">
              <div className="price">115.451</div>
              <div className="change">+0.00177 (+0.13%)</div>
            </Flex>
          </Flex>
          <Flex className="countries-container">
            <Flex className="left-info">
              <Flex className="countries-flag">
                <img
                  src="https://flagcdn.com/w40/us.png"
                  alt="usd"
                  className="flag-icon"
                />
                <span className="currency-code">USD /</span>
                <img
                  src="https://flagcdn.com/w40/jp.png"
                  alt="jpy"
                  className="flag-icon"
                />
                <span className="currency-code">JPY</span>
              </Flex>
              <Flex className="currency-names">U.D DOLLOR / JAPANESE YEN</Flex>
            </Flex>
            <Flex className="right-info">
              <div className="price">115.451</div>
              <div className="change">+0.00177 (+0.13%)</div>
            </Flex>
          </Flex>
          <Flex className="countries-container">
            <Flex className="left-info">
              <Flex className="countries-flag">
                <img
                  src="https://flagcdn.com/w40/us.png"
                  alt="usd"
                  className="flag-icon"
                />
                <span className="currency-code">USD /</span>
                <img
                  src="https://flagcdn.com/w40/jp.png"
                  alt="jpy"
                  className="flag-icon"
                />
                <span className="currency-code">JPY</span>
              </Flex>
              <Flex className="currency-names">U.D DOLLOR / JAPANESE YEN</Flex>
            </Flex>
            <Flex className="right-info">
              <div className="price">115.451</div>
              <div className="change">+0.00177 (+0.13%)</div>
            </Flex>
          </Flex>
          <Flex className="countries-container">
            <Flex className="left-info">
              <Flex className="countries-flag">
                <img
                  src="https://flagcdn.com/w40/us.png"
                  alt="usd"
                  className="flag-icon"
                />
                <span className="currency-code">USD /</span>
                <img
                  src="https://flagcdn.com/w40/jp.png"
                  alt="jpy"
                  className="flag-icon"
                />
                <span className="currency-code">JPY</span>
              </Flex>
              <Flex className="currency-names">U.D DOLLOR / JAPANESE YEN</Flex>
            </Flex>
            <Flex className="right-info">
              <div className="price">115.451</div>
              <div className="change">+0.00177 (+0.13%)</div>
            </Flex>
          </Flex>
          <Flex className="countries-container">
            <Flex className="left-info">
              <Flex className="countries-flag">
                <img
                  src="https://flagcdn.com/w40/us.png"
                  alt="usd"
                  className="flag-icon"
                />
                <span className="currency-code">USD /</span>
                <img
                  src="https://flagcdn.com/w40/jp.png"
                  alt="jpy"
                  className="flag-icon"
                />
                <span className="currency-code">JPY</span>
              </Flex>
              <Flex className="currency-names">U.D DOLLOR / JAPANESE YEN</Flex>
            </Flex>
            <Flex className="right-info">
              <div className="price">115.451</div>
              <div className="change">+0.00177 (+0.13%)</div>
            </Flex>
          </Flex>
        </Flex>
        <Flex className="advanced-statistics">
          <Flex className="headline">Advanced Statistics</Flex>
          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Trades</p>
              <p>Longs Won : (641/921) 69%</p>
            </Flex>
            <Flex className="box-two">
              <p>1,733</p>
              <p>Profit Factor : 1.72</p>
            </Flex>
          </Flex>
          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Profitability</p>
              <p>Shorts Won: (506/812) 62%</p>
            </Flex>
            <Flex className="box-two">
              <p>-</p>
              <p>Standard Deviation : $160.96</p>
            </Flex>
          </Flex>
          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Pips</p>
              <p>Best Trade: 2,880.00</p>
            </Flex>
            <Flex className="box-two">
              <p>-10,117.0</p>
              <p>Sharpe Ratio: 0.06</p>
            </Flex>
          </Flex>
          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Average Win</p>
              <p>Worst Trade: -1,985.28</p>
            </Flex>
            <Flex className="box-two">
              <p>147.10 pips / $32.05</p>
              <p>Z-Score (Probability): -14.94 (99.99%)</p>
            </Flex>
          </Flex>
          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Average Loss</p>
              <p>Best Trade (Pips): 550.0</p>
            </Flex>
            <Flex className="box-two">
              <p>-305.19 pips / -$36.47</p>
              <p>Expectancy: -5.8 Pips / $8.88</p>
            </Flex>
          </Flex>
          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Lots</p>
              <p>Worst Trade (Pips): -3,651.0</p>
            </Flex>
            <Flex className="box-two">
              <p>327.54</p>
              <p>AHPR: -0.01%</p>
            </Flex>
          </Flex>
          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Commissions</p>
              <p>Avg. Trade Length: -1h 56m</p>
            </Flex>
            <Flex className="box-two">
              <p>327.54</p>
              <p>GHPR: -0.01%</p>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
      <Flex className="statistics-second-component">
        <Flex className="statistics-calendar">
          <Flex className="months">
            <DownArrow />
            <p>August 2024</p>
            <DownArrow />
          </Flex>
          <SmallCalendar />
        </Flex>
        <Flex className="calendar-description">
          <Flex className="month-with-year">
            <p>Thursday, 2025</p>
          </Flex>
          <Flex className="date-and-description">
            <Flex className="dates">
              <Flex className="date-box">
                <p>01</p>
              </Flex>
              <Flex className="date-box">
                <p>02</p>
              </Flex>
              <Flex className="date-box">
                <p>03</p>
              </Flex>
              <Flex className="date-box">
                <p>04</p>
              </Flex>
              <Flex className="date-box">
                <p>05</p>
              </Flex>
              <Flex className="date-box">
                <p>06</p>
              </Flex>
            </Flex>
            <Flex className="description">
              <Flex className="inner-box">
                <p>Total Trades</p>
                <p>12,000</p>
              </Flex>
              <Flex className="inner-box">
                <p>Gross P&L</p>
                <p>$3,110,320</p>
              </Flex>
              <Flex className="inner-box">
                <p>Volume</p>
                <p>30,21,980</p>
              </Flex>
              <Flex className="inner-box">
                <p>Winners</p>
                <p>30,000</p>
              </Flex>
              <Flex className="inner-box">
                <p>Losers</p>
                <p>30,21,980</p>
              </Flex>
              <Flex className="inner-box">
                <p>Commissions</p>
                <p>$0</p>
              </Flex>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
      <Flex className="statistics-third-container">
        <Flex className="header">
          <h3>Trading Activity</h3>
          <JournalingFilterButton />
        </Flex>
        <CustomTable
          columns={columns}
          expandedRowRender={myExpandedRowRender}
          data={data}
          totalItems={data.length}
          serverSide={false}
          pageSize={10}
          CurrentPageNo={1}
          setPageSize={() => {}}
          triggerChange={() => {}}
          rowId="key"
          showTotalRow={false}
        />
      </Flex>
    </Flex>
  );
};

export default AdvancedStatistics;
