import React from "react";
import "./AdvancedStatistics.scss";
import { Flex } from "antd";
import SmallCalendar from "../../../../ReusableComponents/SmallCalendar/SmallCalendar";
import { ReactComponent as DownArrow } from "../../../../Assets/Icons/DownArrow.svg";
import CustomTable from "../../../../ReusableComponents/CustomTable/CustomTable";
import JournalingFilterButton from "../../../Journaling/JournalingFilterButton/JournalingFilterButton";
import MiniGraph from "../../../../ReusableComponents/Graph/MiniGraph/MiniGraph";
import { ReactComponent as DownIcon } from "../../../../Assets/Icons/DownArrow.svg";
import { FormatUSD } from "../../../../utils/helpers/string";
import moment from "moment";

const AdvancedStatistics = ({ accountAnalysis, metrics }) => {
  const sampleData = [80, 60, 40, 50, 55, 30];

  const accountInsights = accountAnalysis?.account_data_insights;
  const acmetrics = metrics?.account_metrics;
  const daystats = metrics?.account_metrics?.day_wise_data?.day_stats ?? [];

  const columns = [
    {
      title: "Id",
      dataIndex: "account_id",
      key: "account_id",
      width: 158.625,
      render: (id) => id ?? "N/A",
    },
    {
      title: "Open Time",
      dataIndex: "open_time",
      key: "open_time",
      width: 158.625,
      render: (time) =>
        time ? (
          <>
            <div>{moment(time).format("DD MMM YYYY")}</div>
            <div>{moment(time).format("HH:mm:ss")}</div>
          </>
        ) : (
          "N/A"
        ),
    },
    {
      title: "Close Time",
      dataIndex: "close_time",
      key: "close_time",
      width: 158.625,
      render: (time) =>
        time ? (
          <>
            <div>{moment(time).format("DD MMM YYYY")}</div>
            <div>{moment(time).format("HH:mm:ss")}</div>
          </>
        ) : (
          "N/A"
        ),
    },
    {
      title: (
        <div className="icon">
          Symbol
          <DownIcon />
        </div>
      ),
      dataIndex: "symbol",
      key: "symbol",
      width: 150,
    },
    {
      title: (
        <div className="icon">
          Action <DownIcon />
        </div>
      ),
      dataIndex: "in_action",
      key: "in_action",
      width: 150,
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
      render: (val) => FormatUSD(val),
    },
    {
      title: "Close Price",
      dataIndex: "close_price",
      key: "close_price",
      width: 130,
      render: (val) => FormatUSD(val),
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
          {FormatUSD(pnl)}
        </span>
      ),
    },
    {
      title: "Trade Duration",
      dataIndex: "trade_duration",
      key: "trade_duration",
      width: 158.625,
      render: (duration) => {
        if (!duration) return "N/A";

        const regex = /(\d+)\s+days\s+(\d{2}):(\d{2}):(\d{2})/;
        const match = duration.match(regex);
        if (!match) return duration;

        const [, days, hours, minutes] = match.map(Number);

        if (days > 0) return `${days}d`;
        if (hours > 0 && minutes > 0) return `${hours}h ${minutes}m`;
        if (hours > 0) return `${hours}h`;
        if (minutes > 0) return `${minutes}m`;

        return "0m";
      },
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

  const metricConfig = [
    { key: "volume", label: "Total Trades", fmt: (v) => v?.toLocaleString() },
    { key: "pnl", label: "Gross P&L", fmt: FormatUSD },
    { key: "volume", label: "Volume", fmt: (v) => v?.toLocaleString() },
    {
      key: "winners",
      label: "Winners",
      color: "Green-text",
      fmt: (v) => v?.toLocaleString(),
    },
    {
      key: "losers",
      label: "Losers",
      color: "Red-Text",
      fmt: (v) => v?.toLocaleString(),
    },
    { key: "commission", label: "Commissions", fmt: FormatUSD },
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
                  : "N/A"}
              </p>
              <p>
                Profit Factor:{" "}
                {accountInsights?.total_profit != null &&
                accountInsights?.total_loss != null
                  ? (
                      accountInsights.total_profit /
                      Math.abs(accountInsights.total_loss)
                    ).toFixed(2)
                  : "N/A"}
              </p>
            </Flex>
          </Flex>

          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Profitability</p>
              <p>N/A</p>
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
                  : "N/A"}
              </p>
              <p>Standard Deviation: N/A</p>
            </Flex>
          </Flex>

          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Pips</p>
              <p>N/A</p>
            </Flex>
            <Flex className="box-two">
              <p>Best Trade: {FormatUSD(accountInsights?.best_trade)}</p>
              <p>Sharpe Ratio: N/A</p>
            </Flex>
          </Flex>

          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p className="Green-text">Average Win</p>
              <p>{FormatUSD(accountInsights?.average_win)}</p>
            </Flex>
            <Flex className="box-two">
              <p>Worst Trade: {FormatUSD(accountInsights?.worst_trade)}</p>
              <p>Z-Score (Probability): N/A</p>
            </Flex>
          </Flex>

          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p className="Red-Text">Average Loss</p>
              <p>{FormatUSD(accountInsights?.average_loss)}</p>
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
                  ? FormatUSD(accountInsights.commission)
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
              {daystats.map((day) => (
                <React.Fragment key={day.date}>
                  {metricConfig.map(({ key, label, fmt, color }) => {
                    const raw = day[key];
                    const value = raw == null ? "N/A" : fmt ? fmt(raw) : raw;
                    return (
                      <Flex key={label} className="inner-box">
                        <p className={color}>{label}</p>
                        <p>{value}</p>
                      </Flex>
                    );
                  })}
                </React.Fragment>
              ))}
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
