import React, { useState, useEffect } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  addYears,
  subYears,
  startOfYear,
} from "date-fns";
import moment from "moment";
import "./Calendar.scss";
import { ReactComponent as LeftIcon } from "../../Assets/Icons/LeftArrow.svg";
import { ReactComponent as RightIcon } from "../../Assets/Icons/RightArrow.svg";
import { formatDateInTimeZone, FormatUSD } from "../../utils/helpers/string";
import { Tooltip } from "antd";
import { useWindowWidth } from "../../utils/helpers/string";

const Calendar = ({ data, selectedDateValue, setSelectedDateValue }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [month, setMonth] = useState("month");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [events, setEvents] = useState({});
  const [monthlyStats, setMonthlyStats] = useState({}); // New state for monthly stats
  const width = useWindowWidth(); // Always call hooks at the top level

  // Process data into events and monthly stats
  useEffect(() => {
    if (!data?.day_wise_data?.day_stats) return;

    const tradingProfits = {};
    const monthlyData = {};

    // Map day_stats to the required format
    const daysStats = data.day_wise_data.day_stats.map((item) => ({
      tradeDate: item.date,
      totalPnL: item.pnl,
      totalTrades: item.volume,
      totalFees: item.fee || 0,
    }));

    // Populate tradingProfits and monthlyData
    daysStats.forEach((trade) => {
      const tradeDate = new Date(trade.tradeDate);
      const formattedDay = formatDateInTimeZone(trade.tradeDate); // Expected format: dd-MM-yyyy
      const formattedMonth = format(tradeDate, "MMMM-yyyy"); // e.g., January-2025

      // Daily events (for month view)
      if (!tradingProfits[formattedDay]) {
        tradingProfits[formattedDay] = [0, 0];
      }
      tradingProfits[formattedDay] = [trade.totalPnL, trade.totalTrades];

      // Monthly stats
      if (!monthlyData[formattedMonth]) {
        monthlyData[formattedMonth] = { totalPnL: 0, totalTrades: 0 };
      }
      monthlyData[formattedMonth].totalPnL += trade.totalPnL;
      monthlyData[formattedMonth].totalTrades += trade.totalTrades;
    });

    setEvents(tradingProfits);
    setMonthlyStats(monthlyData);
  }, [data]);

  // Navigation handlers
  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const nextYear = () => setCurrentMonth(addYears(currentMonth, 1));
  const prevYear = () => setCurrentMonth(subYears(currentMonth, 1));

  // Handle date click
  const onDateClick = (day) => {
    const today = new Date();
    if (day > today) return; // Prevent future date selection
    setSelectedDate(day);
    const utcDate = moment(day).format("DD-MM-YYYY");
    const tradeValues = data?.trade_history?.filter((item) => {
      return formatDateInTimeZone(item.date) === utcDate;
    });

    setSelectedDateValue(tradeValues || []);
  };

  // Render header
  const renderHeader = () => (
    <div className="calendar__header">
      <div className="calendar__header_left">
        <button onClick={month === "month" ? prevMonth : prevYear}>
          <LeftIcon />
        </button>
        <span>
          {month === "month"
            ? format(currentMonth, "MMMM yyyy")
            : format(currentMonth, "yyyy")}
        </span>
        <button onClick={month === "month" ? nextMonth : nextYear}>
          <RightIcon />
        </button>
      </div>
      <div className="calendar__header_right">
        <button
          className={month === "month" ? "active" : ""}
          onClick={() => setMonth("month")}
        >
          Month
        </button>
        <button
          className={month === "year" ? "active" : ""}
          onClick={() => {
            setMonth("year");
            setSelectedDate(null);
            setSelectedDateValue(null);
          }}
        >
          Year
        </button>
      </div>
    </div>
  );

  // Render weekday headers
  const renderDays = () => {
    const days = [];
    const startDate = startOfWeek(currentMonth);
    const isMobile = width <= 600;

    for (let i = 0; i < 7; i++) {
      days.push(
        <div key={i} className="day-name">
          {format(
            addDays(startDate, i),
            isMobile ? "EEE" : "EEEE"
          ).toUpperCase()}
        </div>
      );
    }

    return <div className="days-row">{days}</div>;
  };

  // Render month view cells
  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);
    const today = new Date();

    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const cloneDay = day;
        const formattedDate = format(day, "dd-MM-yyyy");
        const isFutureDate = day > today;
        const eventForDay = events[formattedDate];

        days.push(
          <div
            className={`cell ${
              !isSameMonth(day, monthStart) || isFutureDate ? "disabled" : ""
            } ${
              selectedDate && isSameDay(day, selectedDate) ? "selected" : ""
            } ${
              eventForDay
                ? eventForDay[0] > 0
                  ? "profit-event"
                  : eventForDay[0] < 0
                  ? "loss-event"
                  : ""
                : ""
            }`}
            key={day.toString()}
            onClick={() => (isFutureDate ? null : onDateClick(cloneDay))}
          >
            {eventForDay && window.innerWidth <= 680 ? (
              <Tooltip
                className="dateTooltip"
                title={
                  <div className="event-title">
                    <span>{FormatUSD(eventForDay[0])} P&L</span>
                    <span>&nbsp;{eventForDay[1]} Trades</span>
                  </div>
                }
              >
                <span className="number">{format(day, "d")}</span>
              </Tooltip>
            ) : (
              <span className="number">{format(day, "d")}</span>
            )}
            {eventForDay && window.innerWidth > 680 && (
              <div className="event-title">
                <span className="event-title-text">
                  {FormatUSD(eventForDay[0])} P&L
                </span>
                <span className="event-title-text">
                  {eventForDay[1]} Trades
                </span>
              </div>
            )}
          </div>
        );

        day = addDays(day, 1);
      }
      rows.push(
        <div className="row" key={day.toString()}>
          {days}
        </div>
      );
      days = [];
    }

    return <div className="body">{rows}</div>;
  };

  // Render year view
  const renderYearView = () => {
    const yearStart = startOfYear(currentMonth);
    const months = [];

    for (let i = 0; i < 12; i++) {
      const monthStart = addMonths(yearStart, i);
      const formattedMonth = format(monthStart, "MMMM");
      const formattedMonthKey = format(monthStart, "MMMM-yyyy"); // e.g., January-2025
      const monthData = monthlyStats[formattedMonthKey] || {
        totalPnL: "",
        totalTrades: "",
      };

      months.push(
        <div
          key={i}
          className={`month-cell cell month ${
            monthData.totalPnL > ""
              ? "profit-event"
              : monthData.totalPnL < ""
              ? "loss-event"
              : ""
          }`}
          onClick={() => {
            setCurrentMonth(monthStart);
            setMonth("month");
          }}
        >
          <span className="months-label">{formattedMonth}</span>
          {monthData.totalPnL && (
            <div className="event-title">
              <span className="event-title-text">
                {FormatUSD(monthData.totalPnL)} P&L
              </span>
              <span className="event-title-text">
                {monthData.totalTrades} Trades
              </span>
            </div>
          )}
        </div>
      );
    }
    return <div className="year-view">{months}</div>;
  };

  return (
    <div className="main-calendar">
      <div className="calendar">
        {renderHeader()}
        <div className="calendar__main_calendar_container auto">
          <div className="calendar__main_calendar_container_inner">
            {month === "year" ? renderYearView() : renderDays()}
            {month === "month" && renderCells()}
          </div>
        </div>
      </div>
      {selectedDateValue && selectedDateValue.length > 0 && selectedDate && (
        <div className="selected-date-container">
          {(() => {
            const overallPnl = selectedDateValue.reduce(
              (acc, trade) => acc + trade.pnl,
              0
            );
            const resultType = overallPnl >= 0 ? "Profit" : "Loss";

            return (
              <div className="trade-summary-container">
                <div className="trade-summary-header">
                  {format(selectedDate, "MMMM d, yyyy")}
                </div>
                <div className="trade-summary-details">
                  <div className="trade-summary-title">
                    Trade Summary {format(selectedDate, "MMMM d, yyyy")}
                  </div>
                  <ul>
                    {selectedDateValue.map((trade, index) => (
                      <li
                        key={index}
                        className={trade.pnl >= 0 ? "profit" : "loss"}
                      >
                        <span className="dot"></span>
                        {trade.pnl >= 0 ? "Profit" : "Loss"} of{" "}
                        {FormatUSD(Math.abs(trade.pnl))} in {trade.symbol}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="trade-summary-overall">
                  <div className="overall-result-title">Overall Result</div>
                  <div className="overall-result-value">
                    {resultType} of{" "}
                    <span className={`value ${resultType}`}>
                      {FormatUSD(Math.abs(overallPnl))}
                    </span>{" "}
                    during trade of {format(selectedDate, "do MMMM yyyy")}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
};

export default Calendar;
