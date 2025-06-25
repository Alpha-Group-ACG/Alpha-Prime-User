import React, { useEffect, useState, useMemo, useCallback } from "react";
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
import "./SmallCalendar.scss";
import { ReactComponent as LeftIcon } from "../../Assets/Icons/LeftArrow.svg";
import { ReactComponent as RightIcon } from "../../Assets/Icons/RightArrow.svg";
import { ReactComponent as DabbleLeftIcon } from "../../Assets/Icons/DabbleLeftArrow.svg";
import { ReactComponent as DabbleRightIcon } from "../../Assets/Icons/DabbleRightArrow.svg";
import { formatDateInTimeZone, FormatUSD } from "../../utils/helpers/string";
import moment from "moment";
import { Tooltip } from "antd";

const SmallCalendar = ({
  data,
  selectedDateValue,
  setSelectedDateValue,
  setSelectedDay,
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [viewMode, setViewMode] = useState("month");
  const [selectedDate, setSelectedDate] = useState(
    selectedDateValue || new Date()
  );
  const [events, setEvents] = useState({});
  const [monthlyStats, setMonthlyStats] = useState({});

  // Process data into events and monthly stats
  useEffect(() => {
    if (!data?.day_wise_data?.day_stats) {
      setEvents({});
      setMonthlyStats({});
      return;
    }

    try {
      const tradingProfits = {};
      const monthlyData = {};

      const daysStats = data.day_wise_data.day_stats.map((item) => ({
        tradeDate: item.date,
        totalPnL: Number(item.pnl) || 0,
        totalTrades: Number(item.volume) || 0,
        totalFees: Number(item.fee) || 0,
      }));

      daysStats.forEach((trade) => {
        const tradeDate = new Date(trade.tradeDate);
        if (isNaN(tradeDate.getTime())) return;

        const formattedDay = formatDateInTimeZone(trade.tradeDate);
        const formattedMonth = format(tradeDate, "MMMM-yyyy");

        tradingProfits[formattedDay] = [trade.totalPnL, trade.totalTrades];

        if (!monthlyData[formattedMonth]) {
          monthlyData[formattedMonth] = { totalPnL: 0, totalTrades: 0 };
        }
        monthlyData[formattedMonth].totalPnL += trade.totalPnL;
        monthlyData[formattedMonth].totalTrades += trade.totalTrades;
      });

      setEvents(tradingProfits);
      setMonthlyStats(monthlyData);
    } catch (error) {
      console.error("Error processing calendar data:", error);
      setEvents({});
      setMonthlyStats({});
    }
  }, [data]);

  // Sync selectedDate with selectedDateValue prop
  useEffect(() => {
    if (selectedDateValue && !isSameDay(selectedDateValue, selectedDate)) {
      setSelectedDate(selectedDateValue);
    }
  }, [selectedDateValue]);

  // Navigation handlers
  const nextMonth = useCallback(
    () => setCurrentMonth(addMonths(currentMonth, 1)),
    [currentMonth]
  );
  const prevMonth = useCallback(
    () => setCurrentMonth(subMonths(currentMonth, 1)),
    [currentMonth]
  );
  const nextYear = useCallback(
    () => setCurrentMonth(addYears(currentMonth, 1)),
    [currentMonth]
  );
  const prevYear = useCallback(
    () => setCurrentMonth(subYears(currentMonth, 1)),
    [currentMonth]
  );

  // Handle date click
  const onDateClick = useCallback(
    (day) => {
      const today = new Date();
      if (day > today) return;

      setSelectedDate(day);
      setSelectedDay(day);

      try {
        const utcDate = moment(day).format("DD-MM-YYYY");
        const tradeValues =
          data?.trade_history?.filter(
            (item) => formatDateInTimeZone(item.date) === utcDate
          ) || [];

        setSelectedDateValue(tradeValues);
      } catch (error) {
        console.error("Error handling date click:", error);
        setSelectedDateValue([]);
      }
    },
    [data, setSelectedDateValue]
  );

  const renderHeader = useMemo(
    () => (
      <div className="custom-calendar__header">
        <div className="custom-calendar__header-left">
          <button onClick={prevYear} aria-label="Previous Year">
            <DabbleLeftIcon />
          </button>
          <button onClick={prevMonth} aria-label="Previous Month">
            <LeftIcon />
          </button>
          <span>
            {viewMode === "month"
              ? format(currentMonth, "MMMM yyyy")
              : format(currentMonth, "yyyy")}
          </span>
          <button onClick={nextMonth} aria-label="Next Month">
            <RightIcon />
          </button>
          <button onClick={nextYear} aria-label="Next Year">
            <DabbleRightIcon />
          </button>
        </div>
      </div>
    ),
    [currentMonth, viewMode, prevYear, prevMonth, nextMonth, nextYear]
  );

  const renderDays = useMemo(() => {
    const days = [];
    const startDate = startOfWeek(currentMonth);

    for (let i = 0; i < 7; i++) {
      days.push(
        <div key={i} className="custom-calendar__day-name">
          {format(addDays(startDate, i), "E").toUpperCase()}
        </div>
      );
    }

    return <div className="custom-calendar__days-row">{days}</div>;
  }, [currentMonth]);

  const renderCells = useCallback(() => {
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
        const cloneDay = new Date(day);
        const formattedDate = format(day, "dd-MM-yyyy");
        const isFutureDate = day > today;
        const eventForDay = events[formattedDate];

        days.push(
          <div
            className={`custom-calendar__cell ${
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
            onClick={() => !isFutureDate && onDateClick(cloneDay)}
            role="button"
            tabIndex={isFutureDate ? -1 : 0}
          >
            {eventForDay ? (
              <Tooltip
                className="dateTooltip"
                title={
                  <div className="event-title">
                    <span>{FormatUSD(eventForDay[0])} P&L</span>
                    <span>&nbsp;{eventForDay[1]} Trades</span>
                  </div>
                }
              >
                <span className="custom-calendar__cell-number">
                  {format(day, "d")}
                </span>
              </Tooltip>
            ) : (
              <span className="custom-calendar__cell-number">
                {format(day, "d")}
              </span>
            )}
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="custom-calendar__row" key={day.toString()}>
          {days}
        </div>
      );
      days = [];
    }

    return <div className="custom-calendar__body">{rows}</div>;
  }, [currentMonth, selectedDate, events, onDateClick]);

  const renderYearView = useCallback(() => {
    const yearStart = startOfYear(currentMonth);
    const months = [];

    for (let i = 0; i < 12; i++) {
      const monthStart = addMonths(yearStart, i);
      const formattedMonth = format(monthStart, "MMMM");

      months.push(
        <div
          key={i}
          className="custom-calendar__month-cell custom-calendar__cell"
          onClick={() => {
            setCurrentMonth(monthStart);
            setViewMode("month");
          }}
          role="button"
          tabIndex={0}
        >
          <span>{formattedMonth}</span>
        </div>
      );
    }
    return <div className="custom-calendar__year-view">{months}</div>;
  }, [currentMonth]);

  return (
    <div
      className="custom-calendar"
      role="region"
      aria-label="Trading Calendar"
    >
      {renderHeader}
      <div className="custom-calendar__main">
        <div className="custom-calendar__inner">
          {viewMode === "year" ? renderYearView() : renderDays}
          {viewMode === "month" && renderCells()}
        </div>
      </div>
    </div>
  );
};

export default SmallCalendar;
