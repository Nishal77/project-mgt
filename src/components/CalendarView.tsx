"use client";

import { useApp } from "@/lib/store";
import { STATUS_CONFIG } from "@/lib/types";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { useState, useMemo } from "react";

export default function CalendarView() {
  const { state, dispatch } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date(2026, 1, 1)); // Feb 2026

  const filteredTasks = state.tasks.filter((t) => {
    if (state.selectedProjectId && t.projectId !== state.selectedProjectId) return false;
    if (state.searchQuery && !t.title.toLowerCase().includes(state.searchQuery.toLowerCase())) return false;
    if (state.filterStatus && t.status !== state.filterStatus) return false;
    if (state.filterPriority && t.priority !== state.filterPriority) return false;
    if (state.filterAssignee && t.assignee !== state.filterAssignee) return false;
    return true;
  });

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  const days = useMemo(() => {
    const arr: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) arr.push(null);
    for (let i = 1; i <= daysInMonth; i++) arr.push(i);
    return arr;
  }, [firstDay, daysInMonth]);

  const getTasksForDay = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return filteredTasks.filter((t) => t.dueDate === dateStr);
  };

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const monthName = currentDate.toLocaleString("en-US", { month: "long", year: "numeric" });

  return (
    <div className="flex-1 overflow-auto p-6">
      <div className="max-w-5xl mx-auto">
        {/* Month navigation */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-[#1e1f21]">{monthName}</h2>
          <div className="flex items-center gap-1">
            <button onClick={prevMonth} className="p-1.5 rounded-md hover:bg-[#f0f0f0] text-[#6b6f76]">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentDate(new Date())}
              className="px-3 py-1 text-xs font-medium text-[#7b68ee] hover:bg-[#7b68ee10] rounded-md"
            >
              Today
            </button>
            <button onClick={nextMonth} className="p-1.5 rounded-md hover:bg-[#f0f0f0] text-[#6b6f76]">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 mb-1">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="text-center text-[11px] font-semibold text-[#8b8f96] uppercase tracking-wider py-2">
              {d}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 border-t border-l border-[#e8e8e8]">
          {days.map((day, i) => {
            const isToday = day && today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;
            const dayTasks = day ? getTasksForDay(day) : [];

            return (
              <div
                key={i}
                className={`min-h-[100px] border-r border-b border-[#e8e8e8] p-1.5 ${
                  day ? "bg-white" : "bg-[#f8f8f8]"
                }`}
              >
                {day && (
                  <>
                    <div
                      className={`text-xs font-medium mb-1 w-6 h-6 flex items-center justify-center rounded-full ${
                        isToday ? "bg-[#7b68ee] text-white" : "text-[#6b6f76]"
                      }`}
                    >
                      {day}
                    </div>
                    <div className="space-y-0.5">
                      {dayTasks.slice(0, 3).map((task) => (
                        <button
                          key={task.id}
                          onClick={() => dispatch({ type: "SELECT_TASK", taskId: task.id })}
                          className="w-full text-left text-[10px] px-1.5 py-0.5 rounded truncate hover:opacity-80 transition-opacity"
                          style={{
                            backgroundColor: STATUS_CONFIG[task.status].bgColor,
                            color: STATUS_CONFIG[task.status].color,
                          }}
                        >
                          {task.title}
                        </button>
                      ))}
                      {dayTasks.length > 3 && (
                        <span className="text-[9px] text-[#8b8f96] px-1.5">+{dayTasks.length - 3} more</span>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
