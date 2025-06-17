import React from "react";
import "./AdvancedStatistics.scss";
import { Flex } from "antd";
import SmallCalendar from "../../../../ReusableComponents/SmallCalendar/SmallCalendar";
import { ReactComponent as DownArrow } from "../../../../Assets/Icons/DownArrow.svg";
import CustomTable from "../../../../ReusableComponents/CustomTable/CustomTable";
import JournalingFilterButton from "../../../Journaling/JournalingFilterButton/JournalingFilterButton";
import MiniGraph from "../../../../ReusableComponents/Graph/MiniGraph/MiniGraph";
import { ReactComponent as DownIcon } from "../../../../Assets/Icons/DownArrow.svg";

const AdvancedStatistics = ({ accountInsights, acmetrics }) => {
  const sampleData = [80, 60, 40, 50, 55, 30];

  const columns = [
    {
      title: "Id",
      dataIndex: "account_id",
      key: "account_id",
      width: 125,
      render: (account_id) => (
        <Flex className="id-trade-history" vertical>
          <p>{account_id}</p>
        </Flex>
      ),
    },
    {
      title: "Open Time",
      dataIndex: "open_time",
      key: "open_time",
      width: 140,
      render: (openTime) => {
        if (!openTime) return <p>--</p>;
        const [date, time] = openTime.split("T");
        return (
          <div>
            <p>{date}</p>
            <p>{time?.slice(0, 8)}</p>
          </div>
        );
      },
    },
    {
      title: "Close Time",
      dataIndex: "close_time",
      key: "close_time",
      width: 140,
      render: (closeTime) => {
        if (!closeTime) return <p>--</p>;
        const [date, time] = closeTime.split("T");
        return (
          <div>
            <p>{date}</p>
            <p>{time?.slice(0, 8)}</p>
          </div>
        );
      },
    },
    {
      title: (
        <div className="icon">
          Symbol <DownIcon />
        </div>
      ),
      dataIndex: "symbol",
      key: "symbol",
      width: 110,
    },
    {
      title: (
        <div className="icon">
          Action <DownIcon />
        </div>
      ),
      dataIndex: "out_action",
      key: "out_action",
      width: 110,
      render: (action) => (
        <span style={{ color: action === "BUY" ? "#39912F" : "#CB2F2E" }}>
          {action}
        </span>
      ),
    },
    {
      title: (
        <div className="icon">
          Lots <DownIcon />
        </div>
      ),
      dataIndex: "volume",
      key: "volume",
      width: 110,
    },
    {
      title: "SL(pips)",
      dataIndex: "sl",
      key: "sl",
      width: 120,
      render: (sl) => sl ?? "NA",
    },
    {
      title: "TP(pips)",
      dataIndex: "tp",
      key: "tp",
      width: 120,
      render: (tp) => tp ?? "NA",
    },
    {
      title: "Open Price",
      dataIndex: "open_price",
      key: "open_price",
      width: 130,
    },
    {
      title: "Close Price",
      dataIndex: "close_price",
      key: "close_price",
      width: 130,
    },
    {
      title: "Pips",
      dataIndex: "pips",
      key: "pips",
      width: 110,
      render: (_, row) => {
        const pips = (row.close_price - row.open_price).toFixed(2);
        return (
          <span style={{ color: parseFloat(pips) < 0 ? "#CB2F2E" : "#39912F" }}>
            {pips}
          </span>
        );
      },
    },
    {
      title: "Profit",
      dataIndex: "pnl",
      key: "pnl",
      width: 110,
      render: (pnl) => (
        <span style={{ color: parseFloat(pnl) < 0 ? "#CB2F2E" : "#39912F" }}>
          {pnl}
        </span>
      ),
    },
    {
      title: "Duration",
      dataIndex: "trade_duration",
      key: "trade_duration",
      width: 120,
    },
    {
      title: "Gain",
      dataIndex: "pnl",
      key: "gain",
      width: 110,
      render: (gain) => (
        <span style={{ color: parseFloat(gain) < 0 ? "#CB2F2E" : "#39912F" }}>
          {gain}
        </span>
      ),
    },
    {
      title: "Graph",
      dataIndex: "graph",
      key: "graph",
      width: 110,
      render: () => <MiniGraph data={sampleData} />,
    },
  ];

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
        {/* <Flex className="advanced-statistics">
          <Flex className="headline">Advanced Statistics</Flex>
          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Trades</p>
              <p>{accountInsights?.number_of_trades}</p>
            </Flex>
            <Flex className="box-two">
              <p>Longs Won : (641/921) 69%</p>
              <p>Profit Factor : 1.72</p>
            </Flex>
          </Flex>
          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Profitability</p>
              <p>-</p>
            </Flex>
            <Flex className="box-two">
              <p>Shorts Won: (506/812) 62%</p>
              <p>Standard Deviation : $160.96</p>
            </Flex>
          </Flex>
          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Pips</p>
              <p>-10,117.0</p>
            </Flex>
            <Flex className="box-two">
              <p>Best Trade: 2,880.00</p>
              <p>Sharpe Ratio: 0.06</p>
            </Flex>
          </Flex>
          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p className="Green-text">Average Win</p>
              <p>147.10 pips / $32.05</p>
            </Flex>
            <Flex className="box-two">
              <p>Worst Trade: -1,985.28</p>
              <p>Z-Score (Probability): -14.94 (99.99%)</p>
            </Flex>
          </Flex>
          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p className="Red-Text">Average Loss</p>
              <p>-305.19 pips / -$36.47</p>
            </Flex>
            <Flex className="box-two">
              <p>Best Trade (Pips): 550.0</p>
              <p>Expectancy: -5.8 Pips / $8.88</p>
            </Flex>
          </Flex>
          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Lots</p>
              <p>327.54</p>
            </Flex>
            <Flex className="box-two">
              <p>Worst Trade (Pips): -3,651.0</p>
              <p>AHPR: -0.01%</p>
            </Flex>
          </Flex>
          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Commissions</p>
              <p>327.54</p>
            </Flex>
            <Flex className="box-two">
              <p>Avg. Trade Length: -1h 56m</p>
              <p>GHPR: -0.01%</p>
            </Flex>
          </Flex>
        </Flex> */}
        <Flex className="advanced-statistics">
          <Flex className="headline">Advanced Statistics</Flex>

          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Trades</p>
              <p>{accountInsights?.number_of_trades ?? "-"}</p>
            </Flex>
            <Flex className="box-two">
              <p>
                Longs Won: ({accountInsights?.long_won}/
                {accountInsights?.long_trade}){" "}
                {accountInsights?.long_won != null &&
                accountInsights?.long_trade
                  ? `${(
                      (accountInsights.long_won / accountInsights.long_trade) *
                      100
                    ).toFixed(0)}%`
                  : "-"}
              </p>
              <p>
                Profit Factor:{" "}
                {accountInsights?.total_profit != null &&
                accountInsights?.total_loss != null
                  ? (
                      accountInsights.total_profit /
                      Math.abs(accountInsights.total_loss)
                    ).toFixed(2)
                  : "-"}
              </p>
            </Flex>
          </Flex>

          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Profitability</p>
              <p>N/A</p> {/* Static fallback */}
            </Flex>
            <Flex className="box-two">
              <p>
                Shorts Won: ({accountInsights?.short_won}/
                {accountInsights?.short_trade}){" "}
                {accountInsights?.short_won != null &&
                accountInsights?.short_trade
                  ? `${(
                      (accountInsights.short_won /
                        accountInsights.short_trade) *
                      100
                    ).toFixed(0)}%`
                  : "-"}
              </p>
              <p>Standard Deviation: N/A</p> {/* Static fallback */}
            </Flex>
          </Flex>

          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Pips</p>
              <p>N/A</p>
            </Flex>
            <Flex className="box-two">
              <p>Best Trade: ${accountInsights?.best_trade ?? "-"}</p>
              <p>Sharpe Ratio: N/A</p>
            </Flex>
          </Flex>

          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p className="Green-text">Average Win</p>
              <p>${accountInsights?.average_win ?? "-"}</p>
            </Flex>
            <Flex className="box-two">
              <p>Worst Trade: ${accountInsights?.worst_trade ?? "-"}</p>
              <p>Z-Score (Probability): N/A</p>
            </Flex>
          </Flex>

          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p className="Red-Text">Average Loss</p>
              <p>${accountInsights?.average_loss ?? "-"}</p>
            </Flex>
            <Flex className="box-two">
              <p>Best Trade (Pips): N/A</p>
              <p>Expectancy: N/A</p>
            </Flex>
          </Flex>

          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Lots</p>
              <p>{accountInsights?.lots ?? "-"}</p>
            </Flex>
            <Flex className="box-two">
              <p>Worst Trade (Pips): N/A</p>
              <p>AHPR: N/A</p>
            </Flex>
          </Flex>

          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Commissions</p>
              <p>
                {accountInsights?.commission != null
                  ? `$${accountInsights.commission.toFixed(2)}`
                  : "-"}
              </p>
            </Flex>
            <Flex className="box-two">
              <p>Avg. Trade Length: N/A</p>
              <p>GHPR: N/A</p>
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
                <p className="Green-text">Winners</p>
                <p>30,000</p>
              </Flex>
              <Flex className="inner-box">
                <p className="Red-Text">Losers</p>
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
          data={acmetrics?.trade_history}
          totalItems={acmetrics?.trade_history?.length}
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
