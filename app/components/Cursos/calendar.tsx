"use client";
import { useState } from "react";
import dayjs from "dayjs";
import "dayjs/locale/es";

export function MiniCalendar() {
  const [currentDate, setCurrentDate] = useState(dayjs());
  const startOfMonth = currentDate.startOf("month");
  const endOfMonth = currentDate.endOf("month");
  const startDay = startOfMonth.day();
  const daysInMonth = endOfMonth.date();

  const prevMonth = () => setCurrentDate(currentDate.subtract(1, "month"));
  const nextMonth = () => setCurrentDate(currentDate.add(1, "month"));

  const daysOfWeek = ["L", "M", "X", "J", "V", "S", "D"];
  const days = [];
  for (let i = 0; i < startDay - 1; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  return (
    <div className="bg-gray-200 p-1 rounded-lg shadow w-[200px] text-gray-700 text-[10px]">
      {/* Encabezado */}
      <div className="flex items-center justify-between mb-1">
        <button
          onClick={prevMonth}
          className="px-1 rounded hover:bg-gray-100 text-[10px]"
        >
          ‹
        </button>
        <p className="capitalize font-semibold text-[11px]">
          {currentDate.locale("es").format("MMMM YYYY")}
        </p>
        <button
          onClick={nextMonth}
          className="px-1 rounded hover:bg-gray-100 text-[10px]"
        >
          ›
        </button>
      </div>

      {/* Días de la semana */}
      <div className="grid grid-cols-7 text-center text-[9px] text-gray-500 mb-[2px]">
        {daysOfWeek.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      {/* Días */}
      <div className="grid grid-cols-7 gap-y-[1px] text-center">
        {days.map((day, index) => {
          if (!day) return <div key={index}></div>;

          const isToday =
            day === dayjs().date() && currentDate.isSame(dayjs(), "month");
          const isEvent = day === 12;

          return (
            <div
              key={index}
              className={`w-5 h-5 flex items-center justify-center rounded-full cursor-pointer
              ${isToday ? "bg-blue-600 text-white" : ""}
              ${isEvent ? "bg-yellow-200 text-yellow-700" : ""}
              hover:bg-blue-100 transition`}
            >
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
}
