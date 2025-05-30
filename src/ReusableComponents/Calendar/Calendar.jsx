import React, { useState } from 'react';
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
} from 'date-fns';
import "./Calendar.scss"; // Assume CSS file for styling (or use inline Tailwind)

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  // Navigation handlers
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevYear = () => setCurrentDate(subYears(currentDate, 1));
  const nextYear = () => setCurrentDate(addYears(currentDate, 1));

  // Get days for the calendar
  const renderDays = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const isCurrentMonth = isSameMonth(day, monthStart);
        const isToday = isSameDay(day, new Date());
        days.push(
          <div
            key={day.toString()}
            className={`p-2 text-center ${
              !isCurrentMonth ? 'text-gray-400' : 'text-gray-800'
            } ${isToday ? 'bg-blue-500 text-white rounded-full' : ''}`}
          >
            {format(day, 'd')}
          </div>
        );
        day = addDays(day, 1);
      }
    }
    return days;
  };

  // Render weekday headers
  const renderWeekdays = () => {
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return weekdays.map((day, index) => (
      <div key={index} className="text-center font-semibold text-gray-600">
        {day}
      </div>
    ));
  };

  return (
    <div className="max-w-md mx-auto p-4 bg-white shadow-lg rounded-lg">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <button onClick={prevYear} className="p-2 hover:bg-gray-100 rounded">
          &lt;&lt;
        </button>
        <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded">
          &lt;
        </button>
        <h2 className="text-lg font-bold">
          {format(currentDate, 'MMMM yyyy')}
        </h2>
        <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded">
          &gt;
        </button>
        <button onClick={nextYear} className="p-2 hover:bg-gray-100 rounded">
          &gt;&gt;
        </button>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 gap-1 mb-2">{renderWeekdays()}</div>

      {/* Calendar Days */}
      <div className="grid grid-cols-7 gap-1">{renderDays()}</div>
    </div>
  );
};

export default Calendar;