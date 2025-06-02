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
import "./SmallCalendar.scss";
import { ReactComponent as LeftIcon } from "../../Assets/Icons/LeftArrow.svg";
import { ReactComponent as RightIcon } from "../../Assets/Icons/RightArrow.svg";
import { ReactComponent as DabbleLeftIcon } from "../../Assets/Icons/DabbleLeftArrow.svg";
import { ReactComponent as DabbleRightIcon } from "../../Assets/Icons/DabbleRightArrow.svg";

const SmallCalendar = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [month, setMonth] = useState("month");
  const [selectedDate, setSelectedDate] = useState(null);

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const nextYear = () => setCurrentMonth(addYears(currentMonth, 1));
  const prevYear = () => setCurrentMonth(subYears(currentMonth, 1));

  const onDateClick = (day) => {
    setSelectedDate(day);
  };

  const renderHeader = () => (
    <div className="custom-calendar__header">
      <div className="custom-calendar__header-left">
        {/* Year back */}
        <button onClick={prevYear}>
          <DabbleLeftIcon />
        </button>

        {/* Month back */}
        <button onClick={prevMonth}>
          <LeftIcon />
        </button>

        <span>
          {month === "month"
            ? format(currentMonth, "MMMM yyyy")
            : format(currentMonth, "yyyy")}
        </span>

        {/* Month forward */}
        <button onClick={nextMonth}>
          <RightIcon />
        </button>

        {/* Year forward */}
        <button onClick={nextYear}>
          <DabbleRightIcon />
        </button>
      </div>
    </div>
  );

  const renderDays = () => {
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
  };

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
            className={`custom-calendar__cell ${
              !isSameMonth(day, monthStart)
                ? "custom-calendar__cell--disabled"
                : ""
            } ${
              selectedDate && isSameDay(day, selectedDate)
                ? "custom-calendar__cell--selected"
                : ""
            }`}
            key={day.toString()}
            onClick={() =>
              !isSameMonth(day, monthStart) ? null : onDateClick(cloneDay)
            }
          >
            <span className="custom-calendar__cell-number">
              {format(day, "d")}
            </span>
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
  };

  const renderYearView = () => {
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
            setMonth("month");
          }}
        >
          <span>{formattedMonth}</span>
        </div>
      );
    }
    return <div className="custom-calendar__year-view">{months}</div>;
  };

  return (
    <div className="custom-calendar">
      {renderHeader()}
      <div className="custom-calendar__main">
        <div className="custom-calendar__inner">
          {month === "year" ? renderYearView() : renderDays()}
          {month === "month" && renderCells()}
        </div>
      </div>
    </div>
  );
};

export default SmallCalendar;
