import React, { useState } from "react";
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
import Flag from "react-world-flags";
import FilterButton from "../../../../ReusableComponents/Button/FilterButton/FilterButton";

const currencyToCountry = {
  USD: "US",
  EUR: "EU",
  JPY: "JP",
  GBP: "GB",
  AUD: "AU",
  CAD: "CA",
  CHF: "CH",
  NZD: "NZ",
  // Add more as needed
};

function getCountryCodes(symbol) {
  if (symbol.length === 6) {
    const base = symbol.slice(0, 3);
    const quote = symbol.slice(3, 6);
    return [currencyToCountry[base], currencyToCountry[quote]];
  }
  return [null, null];
}

const getAccountInsights = (accountAnalysis, metrics) => {
  // Try to get from accountAnalysis.account_data_insights first
  const insights = accountAnalysis || {};
  const stats = metrics?.account_metrics || {};
  return {
    number_of_trades: insights.total_trades ?? stats.total_trades ?? null,
    long_won: insights.long_won ?? stats.long_won ?? null,
    long_trade: insights.long_trade ?? stats.long_trade ?? null,
    total_profit: insights.total_profit ?? stats.total_profit ?? null,
    total_loss: insights.total_loss ?? stats.total_loss ?? null,
    short_won: insights.short_won ?? stats.short_won ?? null,
    short_trade: insights.short_trade ?? stats.short_trade ?? null,
    best_trade: insights.best_trade ?? stats.best_trade ?? null,
    worst_trade: insights.worst_trade ?? stats.worst_trade ?? null,
    average_win: insights.average_win ?? stats.average_win ?? null,
    average_loss: insights.average_loss ?? stats.average_loss ?? null,
    lots: insights.lots ?? stats.lots ?? null,
    commission: insights.commission ?? stats.commission ?? null,
    pip: insights.pip ?? stats.pip ?? null,
    best_trade_pip: insights.best_trade_pip ?? stats.best_trade_pip ?? null,
    worst_trade_pip: insights.worst_trade_pip ?? stats.worst_trade_pip ?? null,
    average_trade_length:
      insights.average_trade_length ?? stats.average_trade_length ?? null,
    loss_ratio: insights.loss_ratio ?? stats.loss_ratio ?? null,
    profit: insights.profit ?? stats.profit ?? null,
    // Add more fields as needed
  };
};

const AdvancedStatistics = ({ accountAnalysis, metrics }) => {
  const sampleData = [80, 60, 40, 50, 55, 30];
  const [selectedDateValue, setSelectedDateValue] = useState([]);
  const [selectedDay, setSelectedDay] = useState(Date.now());

  const accountInsights = getAccountInsights(
    accountAnalysis?.account_data_insights,
    metrics
  );

  const columns = [
    {
      title: "Account Name",
      dataIndex: "account_name",
      key: "account_name",
      width: 158.625,
      render: (account_name) => account_name ?? "N/A",
    },
    {
      title: "Position",
      dataIndex: "position",
      key: "position",
      width: 158.625,
      render: (position) => position ?? "N/A",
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
          Symbol <DownIcon />
        </div>
      ),
      dataIndex: "symbol",
      key: "symbol",
      width: 140,
      render: (symbol) => symbol ?? "N/A",
    },
    {
      title: (
        <div className="icon">
          Product <DownIcon />
        </div>
      ),
      dataIndex: "product_name",
      key: "product_name",
      width: 140,
      render: (product_name) => product_name ?? "N/A",
    },
    {
      title: (
        <div className="icon">
          Action <DownIcon />
        </div>
      ),
      dataIndex: "in_action",
      key: "in_action",
      width: 130,
      render: (action) => (
        <span style={{ color: action === "BUY" ? "#39912F" : "#CB2F2E" }}>
          {action ?? "N/A"}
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
      render: (volume) => volume ?? "N/A",
    },
    {
      title: "Open Price",
      dataIndex: "open_price",
      key: "open_price",
      width: 130,
      render: (val) => (val != null ? FormatUSD(val) : "N/A"),
    },
    {
      title: "Close Price",
      dataIndex: "close_price",
      key: "close_price",
      width: 130,
      render: (val) => (val != null ? FormatUSD(val) : "N/A"),
    },
    {
      title: "Pips",
      dataIndex: "pips",
      key: "pips",
      width: 110,
      render: (_, row) => {
        const pips =
          row.close_price && row.open_price
            ? (row.close_price - row.open_price).toFixed(2)
            : "N/A";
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
          {pnl != null ? FormatUSD(pnl) : "N/A"}
        </span>
      ),
    },
    {
      title: "Commission",
      dataIndex: "commission",
      key: "commission",
      width: 150,
      render: (commission) =>
        commission != null ? FormatUSD(commission) : "N/A",
    },
    {
      title: "Fee",
      dataIndex: "fee",
      key: "fee",
      width: 110,
      render: (fee) => (fee != null ? FormatUSD(fee) : "N/A"),
    },
    {
      title: "NFA Fee",
      dataIndex: "nfaFee",
      key: "nfaFee",
      width: 110,
      render: (nfaFee) => (nfaFee != null ? FormatUSD(nfaFee) : "N/A"),
    },
    {
      title: "Exchange Fee",
      dataIndex: "exchangeFee",
      key: "exchangeFee",
      width: 130,
      render: (exchangeFee) =>
        exchangeFee != null ? FormatUSD(exchangeFee) : "N/A",
    },
    {
      title: "Clearing Fee",
      dataIndex: "clearingFee",
      key: "clearingFee",
      width: 130,
      render: (clearingFee) =>
        clearingFee != null ? FormatUSD(clearingFee) : "N/A",
    },
    {
      title: "Trade Duration",
      dataIndex: "trade_duration",
      key: "trade_duration",
      width: 158.625,
      // render: (duration) => {
      //   if (!duration) return "N/A";

      //   const regex = /(\d+)\s+days\s+(\d{2}):(\d{2}):(\d{2})/;
      //   const match = duration.match(regex);
      //   if (!match) return duration;

      //   const [, days, hours, minutes] = match.map(Number);

      //   if (days > 0) return `${days}d`;
      //   if (hours > 0 && minutes > 0) return `${hours}h ${minutes}m`;
      //   if (hours > 0) return `${hours}h`;
      //   if (minutes > 0) return `${minutes}m`;

      //   return "0m";
      // },
    },
    {
      title: "Trade Date",
      dataIndex: "trade_date",
      key: "trade_date",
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
    // {
    //   title: "Graph",
    //   dataIndex: "graph",
    //   key: "graph",
    //   width: 110,
    //   render: () => <MiniGraph data={sampleData} />,
    // },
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

  // Use selectedDay from state, default to today if not set
  const selectedMoment = moment(selectedDay || Date.now());

  // Get the start and end of the month for the selected date
  const endOfMonth = selectedMoment.clone().endOf("month");

  // Calculate the window: 3 before, selected, 2 after
  let windowDates = [];
  let startIdx = -3;
  let endIdx = 2;

  // Adjust window if near start of month
  if (selectedMoment.date() <= 3) {
    startIdx = 0;
    endIdx = 5;
  }
  // Adjust window if near end of month
  if (selectedMoment.date() >= endOfMonth.date() - 2) {
    startIdx = -5;
    endIdx = 0;
  }

  for (let i = startIdx; i <= endIdx; i++) {
    let d = selectedMoment.clone().add(i, "days");
    // Only include dates within the current month
    if (d.isSame(selectedMoment, "month")) {
      windowDates.push(d);
    }
  }

  // For each date, find the stats or use empty
  const dayStats = metrics?.account_metrics?.day_wise_data?.day_stats || [];
  const windowStats = windowDates.map((dateMoment) => {
    const stat = dayStats.find((s) => moment(s.date).isSame(dateMoment, "day"));
    return {
      date: dateMoment,
      ...(stat || {}),
    };
  });
  const options = [
    { label: "All", value: null },
    { label: "Profit", value: "Profit" },
    { label: "Loss", value: "Loss" },
    { label: "Buy", value: "buy" },
    { label: "Sell", value: "sell" },
  ];
  const [selectedFilters, setSelectedFilters] = useState([null]);

  const filteredTradeJournal = selectedDateValue?.filter((trade) => {
    // If "All" is selected or no filters, show all data
    if (selectedFilters.includes(null) || !selectedFilters.length) return true;

    let match = false;
    selectedFilters.forEach((filter) => {
      if (filter === "Profit" && parseFloat(trade.pnl) > 0) match = true;
      if (filter === "Loss" && parseFloat(trade.pnl) < 0) match = true;
      if (filter === "buy" && trade.in_action?.toLowerCase() === "buy")
        match = true;
      if (filter === "sell" && trade.in_action?.toLowerCase() === "sell")
        match = true;
    });
    return match;
  });

  return (
    <Flex className="advanced-statistics-data-component">
      <Flex className="statistics-first-component">
        <Flex className="scroller-component">
          {accountAnalysis?.account_data_insights?.symbols &&
            Object.entries(accountAnalysis.account_data_insights.symbols).map(
              ([symbol, stats]) => {
                const [countryCode1, countryCode2] = getCountryCodes(symbol);
                return (
                  <Flex className="countries-container" key={symbol}>
                    <Flex className="left-info">
                      <Flex className="countries-flag">
                        {countryCode1 && (
                          <Flag
                            code={countryCode1}
                            style={{
                              width: 18,
                              height: 18,
                              borderRadius: "100%",
                              objectFit: "cover",
                            }}
                          />
                        )}
                        <span className="currency-code">
                          {symbol.slice(0, 3)} /
                        </span>
                        {countryCode2 && (
                          <Flag
                            code={countryCode2}
                            style={{
                              width: 18,
                              height: 18,
                              borderRadius: "100%",
                              objectFit: "cover",
                            }}
                          />
                        )}
                        <span className="currency-code">
                          {symbol.slice(3, 6)}
                        </span>
                      </Flex>
                      <Flex className="currency-names">{symbol}</Flex>
                    </Flex>
                    <Flex className="right-info">
                      <div className="price">Profit: {stats.profit}</div>
                      <div className="change">
                        Lots: {stats.lots} | Trades: {stats.trades}
                      </div>
                    </Flex>
                  </Flex>
                );
              }
            )}
        </Flex>

        <Flex className="advanced-statistics">
          <Flex className="headline">Advanced Statistics</Flex>

          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Trades</p>
              <p>
                {accountInsights.number_of_trades != null
                  ? accountInsights.number_of_trades
                  : "N/A"}
              </p>
            </Flex>
            <Flex className="box-two">
              <p>
                Longs Won: (
                {accountInsights.long_won != null
                  ? accountInsights.long_won
                  : "N/A"}
                /
                {accountInsights.long_trade != null
                  ? accountInsights.long_trade
                  : "N/A"}
                ){" "}
                {accountInsights.long_won != null && accountInsights.long_trade
                  ? `${(
                      (accountInsights.long_won / accountInsights.long_trade) *
                      100
                    ).toFixed(0)}%`
                  : "N/A"}
              </p>
              <p>
                Profit Factor:{" "}
                {accountInsights.total_profit != null &&
                accountInsights.total_loss != null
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
              <p>
                {accountInsights.profit != null
                  ? FormatUSD(accountInsights.profit)
                  : "N/A"}
              </p>
            </Flex>
            <Flex className="box-two">
              <p>
                Shorts Won: (
                {accountInsights.short_won != null
                  ? accountInsights.short_won
                  : "N/A"}
                /
                {accountInsights.short_trade != null
                  ? accountInsights.short_trade
                  : "N/A"}
                ){" "}
                {accountInsights.short_won != null &&
                accountInsights.short_trade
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
              <p>{accountInsights.pip != null ? accountInsights.pip : "N/A"}</p>
            </Flex>
            <Flex className="box-two">
              <p>
                Best Trade (Pips):{" "}
                {accountInsights.best_trade_pip != null
                  ? accountInsights.best_trade_pip
                  : "N/A"}
              </p>
              <p>
                Worst Trade (Pips):{" "}
                {accountInsights.worst_trade_pip != null
                  ? accountInsights.worst_trade_pip
                  : "N/A"}
              </p>
            </Flex>
          </Flex>

          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p className="Green-text">Average Win</p>
              <p>
                {accountInsights.average_win != null
                  ? FormatUSD(accountInsights.average_win)
                  : "N/A"}
              </p>
            </Flex>
            <Flex className="box-one">
              <p>Best Trade</p>
              <p>
                {accountInsights.best_trade != null
                  ? FormatUSD(accountInsights.best_trade)
                  : "N/A"}
              </p>
            </Flex>
          </Flex>

          <Flex className="statistics-details-box">
            <Flex className="box-two">
              <p className="Red-Text">Average Loss</p>
              <p>
                {accountInsights.average_loss != null
                  ? FormatUSD(accountInsights.average_loss)
                  : "N/A"}
              </p>
            </Flex>
            <Flex className="box-two">
              <p>
                Worst Trade:{" "}
                {accountInsights.worst_trade != null
                  ? FormatUSD(accountInsights.worst_trade)
                  : "N/A"}
              </p>
              <p>Sharpe Ratio: N/A</p>
            </Flex>
          </Flex>

          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Lots</p>
              <p>
                {accountInsights.lots != null ? accountInsights.lots : "N/A"}
              </p>
            </Flex>
            <Flex className="box-two">
              <p>
                Loss Ratio:{" "}
                {accountInsights.loss_ratio != null
                  ? accountInsights.loss_ratio
                  : "N/A"}
              </p>
              <p>AHPR: N/A</p>
            </Flex>
          </Flex>

          <Flex className="statistics-details-box">
            <Flex className="box-one">
              <p>Commissions</p>
              <p>
                {accountInsights.commission != null
                  ? FormatUSD(accountInsights.commission)
                  : "N/A"}
              </p>
            </Flex>
            <Flex className="box-two">
              <p>
                Avg. Trade Length:{" "}
                {accountInsights.average_trade_length != null
                  ? accountInsights.average_trade_length
                  : "N/A"}
              </p>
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
          <SmallCalendar
            data={metrics?.account_metrics}
            selectedDateValue={selectedDateValue}
            setSelectedDateValue={setSelectedDateValue}
            setSelectedDay={setSelectedDay}
            selectedDay={selectedDay}
          />
        </Flex>
        <Flex className="calendar-description">
          <Flex className="month-with-year">
            <p>
              {windowStats.length > 0 && windowStats[0]?.date
                ? moment.isMoment(windowStats[0].date)
                  ? windowStats[0].date.format("dddd, YYYY")
                  : moment(windowStats[0].date).format("dddd, YYYY")
                : "No Date Available"}
            </p>
          </Flex>
          <Flex className="date-and-description">
            <Flex className="dates">
              {windowStats.map((item, idx) => (
                <Flex
                  className={`date-box ${
                    item?.pnl > 0
                      ? "profit-event"
                      : item?.pnl < 0
                      ? "loss-event"
                      : ""
                  } ${
                    item.date && moment(item.date).isSame(selectedDay, "day")
                      ? "date-selected"
                      : null
                  }`}
                  key={idx}
                  onClick={() => setSelectedDay(item.date)}
                >
                  <span className="months-label">
                    {item.date
                      ? moment.isMoment(item.date)
                        ? item.date.format("DD")
                        : moment(item.date).format("DD")
                      : "-"}
                  </span>
                  {item.pnl && (
                    <div className="event-title">
                      <span className="event-title-text">
                        {FormatUSD(item.pnl)} P&L
                      </span>
                      <span className="event-title-text">
                        &nbsp;{item?.volume} Trades
                      </span>
                    </div>
                  )}
                </Flex>
              ))}
            </Flex>
            <Flex className="description">
              {windowStats.map((item, idx) => {
                if (item.date && moment(item.date).isSame(selectedDay, "day")) {
                  return (
                    <React.Fragment key={idx}>
                      {metricConfig.map(({ key, label, fmt, color }) => (
                        <Flex key={label} className="inner-box">
                          <p className={color}>{label}</p>
                          <p>
                            {item[key] == null || item[key] === ""
                              ? "N/A"
                              : fmt
                              ? fmt(item[key])
                              : item[key]}
                          </p>
                        </Flex>
                      ))}
                    </React.Fragment>
                  );
                }
                return null;
              })}
            </Flex>
          </Flex>
        </Flex>
      </Flex>
      <Flex className="statistics-third-container">
        <Flex className="header">
          <h3>Trading Activity</h3>
          <FilterButton
            options={options}
            selectedValues={selectedFilters}
            onChange={(val) => {
              // If 'All' is selected, reset to only [null]
              if (val.includes(null)) {
                setSelectedFilters([null]);
              } else {
                setSelectedFilters(val);
              }
            }}
            isMulti
            buttonText="Filter"
            controlHeight={40}
            showClearButton={true}
          />{" "}
        </Flex>
        <CustomTable
          columns={columns}
          data={filteredTradeJournal}
          totalItems={filteredTradeJournal?.length}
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
