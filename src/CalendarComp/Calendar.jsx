import React from "react";
import "./Calendar.css";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function Calendar({ date }) {
  if (!(date instanceof Date)) {
    throw new Error("Calendar expects a Date object");
  }
  const year = date.getFullYear();
  const month = date.getMonth();
  const selectedDay = date.getDate();

  const monthYearLabel = date.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  const calendarCells = [];

  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarCells.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    calendarCells.push(day);
  }

  return (
    <div className="calendar">
      <div className="calendar-header">{monthYearLabel}</div>

      <div className="calendar-grid calendar-days">
        {DAYS.map((day) => (
          <div key={day} className="calendar-day-name">
            {day}
          </div>
        ))}
      </div>

      <div className="calendar-grid calendar-dates">
        {calendarCells.map((day, index) => (
          <div
            key={index}
            className={`calendar-cell ${
              day === selectedDay ? "selected" : ""
            }`}
          >
            {day || ""}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Calendar;