"use client";

import { useApp } from "@/lib/store";
import { Search, Filter, Plus, LayoutGrid, List, CalendarDays, ChevronDown, Bell, User } from "lucide-react";
import { Status, Priority, STATUSES, PRIORITIES, STATUS_CONFIG, PRIORITY_CONFIG } from "@/lib/types";
import { useState, useRef, useEffect } from "react";

export default function Header() {
  const { state, dispatch } = useApp();
  const project = state.projects.find((p) => p.id === state.selectedProjectId);
  const [showFilters, setShowFilters] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) setShowFilters(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="bg-white border-b border-[#e8e8e8]">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-[#f0f0f0]">
        <div className="flex items-center gap-3">
          {project && (
            <>
              <div className="w-6 h-6 rounded flex items-center justify-center" style={{ backgroundColor: project.color + "20" }}>
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: project.color }} />
              </div>
              <h1 className="text-base font-semibold text-[#1e1f21]">{project.name}</h1>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#8b8f96]" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={state.searchQuery}
              onChange={(e) => dispatch({ type: "SET_SEARCH", query: e.target.value })}
              className="pl-8 pr-3 py-1.5 text-sm rounded-md border border-[#e8e8e8] bg-[#f8f8f8] focus:outline-none focus:border-[#7b68ee] focus:bg-white w-56 text-[#1e1f21] placeholder:text-[#b8bcc5]"
            />
          </div>
          <button className="p-2 rounded-md hover:bg-[#f0f0f0] text-[#6b6f76]">
            <Bell className="w-4 h-4" />
          </button>
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-[10px] font-bold cursor-pointer">
            AM
          </div>
        </div>
      </div>

      {/* View tabs + filters */}
      <div className="flex items-center justify-between px-4 py-1.5">
        <div className="flex items-center gap-1">
          <ViewTab icon={<LayoutGrid className="w-4 h-4" />} label="Board" active={state.view === "board"} onClick={() => dispatch({ type: "SET_VIEW", view: "board" })} />
          <ViewTab icon={<List className="w-4 h-4" />} label="List" active={state.view === "list"} onClick={() => dispatch({ type: "SET_VIEW", view: "list" })} />
          <ViewTab icon={<CalendarDays className="w-4 h-4" />} label="Calendar" active={state.view === "calendar"} onClick={() => dispatch({ type: "SET_VIEW", view: "calendar" })} />
        </div>

        <div className="flex items-center gap-2">
          <div className="relative" ref={filterRef}>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md border transition-colors ${
                state.filterStatus || state.filterPriority || state.filterAssignee
                  ? "border-[#7b68ee] bg-[#7b68ee10] text-[#7b68ee]"
                  : "border-[#e8e8e8] hover:bg-[#f0f0f0] text-[#6b6f76]"
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              Filter
              <ChevronDown className="w-3 h-3" />
            </button>

            {showFilters && (
              <div className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-lg border border-[#e8e8e8] p-3 z-50 w-64">
                <div className="space-y-3">
                  <div>
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#6b6f76] block mb-1">Status</label>
                    <div className="flex flex-wrap gap-1">
                      <FilterChip label="All" active={!state.filterStatus} onClick={() => dispatch({ type: "SET_FILTER_STATUS", status: null })} />
                      {STATUSES.map((s) => (
                        <FilterChip key={s} label={STATUS_CONFIG[s].label} active={state.filterStatus === s} onClick={() => dispatch({ type: "SET_FILTER_STATUS", status: s as Status })} color={STATUS_CONFIG[s].color} />
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#6b6f76] block mb-1">Priority</label>
                    <div className="flex flex-wrap gap-1">
                      <FilterChip label="All" active={!state.filterPriority} onClick={() => dispatch({ type: "SET_FILTER_PRIORITY", priority: null })} />
                      {PRIORITIES.map((p) => (
                        <FilterChip key={p} label={PRIORITY_CONFIG[p].label} active={state.filterPriority === p} onClick={() => dispatch({ type: "SET_FILTER_PRIORITY", priority: p as Priority })} color={PRIORITY_CONFIG[p].color} />
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#6b6f76] block mb-1">Assignee</label>
                    <div className="flex flex-wrap gap-1">
                      <FilterChip label="All" active={!state.filterAssignee} onClick={() => dispatch({ type: "SET_FILTER_ASSIGNEE", assignee: null })} />
                      {state.members.map((m) => (
                        <FilterChip key={m.id} label={m.name.split(" ")[0]} active={state.filterAssignee === m.id} onClick={() => dispatch({ type: "SET_FILTER_ASSIGNEE", assignee: m.id })} />
                      ))}
                    </div>
                  </div>
                  {(state.filterStatus || state.filterPriority || state.filterAssignee) && (
                    <button
                      onClick={() => {
                        dispatch({ type: "SET_FILTER_STATUS", status: null });
                        dispatch({ type: "SET_FILTER_PRIORITY", priority: null });
                        dispatch({ type: "SET_FILTER_ASSIGNEE", assignee: null });
                      }}
                      className="text-xs text-[#7b68ee] hover:underline"
                    >
                      Clear all filters
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => {
              const newTask: import("@/lib/types").Task = {
                id: `t${Date.now()}`,
                title: "New Task",
                description: "",
                status: "todo",
                priority: "normal",
                assignee: null,
                dueDate: null,
                tags: [],
                projectId: state.selectedProjectId || "p1",
                createdAt: new Date().toISOString().split("T")[0],
                subtasks: [],
              };
              dispatch({ type: "ADD_TASK", task: newTask });
              dispatch({ type: "SELECT_TASK", taskId: newTask.id });
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md bg-[#7b68ee] text-white hover:bg-[#6c5ce7] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Task
          </button>
        </div>
      </div>
    </div>
  );
}

function ViewTab({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md transition-colors ${
        active ? "bg-[#7b68ee10] text-[#7b68ee] font-medium" : "text-[#6b6f76] hover:bg-[#f0f0f0]"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function FilterChip({ label, active, onClick, color }: { label: string; active: boolean; onClick: () => void; color?: string }) {
  return (
    <button
      onClick={onClick}
      className={`px-2 py-0.5 text-[11px] rounded-full border transition-colors ${
        active
          ? "border-[#7b68ee] bg-[#7b68ee] text-white"
          : "border-[#e8e8e8] text-[#6b6f76] hover:border-[#c8c8c8]"
      }`}
      style={active && color ? { backgroundColor: color, borderColor: color } : undefined}
    >
      {label}
    </button>
  );
}
