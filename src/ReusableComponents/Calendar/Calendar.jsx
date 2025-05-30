import React, { useState } from "react";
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
import "./Calendar.scss";
// import { ReactComponent as LeftIcon } from '../../../assets/icons/NewIcons/LeftIcon.svg';
// import { ReactComponent as RightIcon } from '../../../assets/icons/NewIcons/RightIcon.svg';

const Calendar = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [month, setMonth] = useState("month");
  const [selectedDate, setSelectedDate] = useState(null);

  // Navigation handlers
  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const nextYear = () => setCurrentMonth(addYears(currentMonth, 1));
  const prevYear = () => setCurrentMonth(subYears(currentMonth, 1));

  // Handle date click
  const onDateClick = (day) => {
    setSelectedDate(day);
  };

  // Render header (navigation and view toggle)
  const renderHeader = () => (
    <div className="calendar__header">
      <div className="calendar__header_left">
        <button onClick={month === "month" ? prevMonth : prevYear}>
          {/* <LeftIcon /> */}
        </button>
        <span>
          {month === "month"
            ? format(currentMonth, "MMMM yyyy")
            : format(currentMonth, "yyyy")}
        </span>
        <button onClick={month === "month" ? nextMonth : nextYear}>
          {/* <RightIcon /> */}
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
          }}
        >
          Year
        </button>
      </div>
    </div>
  );

  // Render weekday headers for month view
  const renderDays = () => {
    const days = [];
    const startDate = startOfWeek(currentMonth);

    for (let i = 0; i < 7; i++) {
      days.push(
        <div key={i} className="day-name">
          {format(addDays(startDate, i), "EEEE").toUpperCase()}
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

    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const cloneDay = day;
        days.push(
          <div
            className={`cell ${
              !isSameMonth(day, monthStart) ? "disabled" : ""
            } ${
              selectedDate && isSameDay(day, selectedDate) ? "selected" : ""
            }`}
            key={day.toString()}
            onClick={() =>
              !isSameMonth(day, monthStart) ? null : onDateClick(cloneDay)
            }
          >
            <span className="number">{format(day, "d")}</span>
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

      months.push(
        <div
          key={i}
          className="month-cell cell"
          onClick={() => {
            setCurrentMonth(monthStart);
            setMonth("month");
          }}
        >
          <span>{formattedMonth}</span>
        </div>
      );
    }
    return <div className="year-view">{months}</div>;
  };

  return (
    <div className="calendar">
      {renderHeader()}
      <div className="calendar__main_calendar_container auto">
        <div className="calendar__main_calendar_container_inner">
          {month === "year" ? renderYearView() : renderDays()}
          {month === "month" && renderCells()}
        </div>
      </div>
    </div>
  );
};

export default Calendar;
