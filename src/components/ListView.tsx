"use client";

import { useApp } from "@/lib/store";
import { Task, STATUS_CONFIG, PRIORITY_CONFIG, STATUSES } from "@/lib/types";
import { ChevronDown, ChevronRight, Calendar, CheckSquare, GripVertical } from "lucide-react";
import { useState } from "react";

export default function ListView() {
  const { state, dispatch } = useApp();
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set());

  const filteredTasks = state.tasks.filter((t) => {
    if (state.selectedProjectId && t.projectId !== state.selectedProjectId) return false;
    if (state.searchQuery && !t.title.toLowerCase().includes(state.searchQuery.toLowerCase())) return false;
    if (state.filterStatus && t.status !== state.filterStatus) return false;
    if (state.filterPriority && t.priority !== state.filterPriority) return false;
    if (state.filterAssignee && t.assignee !== state.filterAssignee) return false;
    return true;
  });

  const toggleGroup = (status: string) => {
    setCollapsedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(status)) next.delete(status);
      else next.add(status);
      return next;
    });
  };

  return (
    <div className="flex-1 overflow-auto p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header row */}
        <div className="grid grid-cols-[1fr_120px_100px_120px_100px] gap-3 px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#8b8f96] border-b border-[#e8e8e8]">
          <span>Task</span>
          <span>Status</span>
          <span>Priority</span>
          <span>Assignee</span>
          <span>Due Date</span>
        </div>

        {STATUSES.map((status) => {
          const groupTasks = filteredTasks.filter((t) => t.status === status);
          if (groupTasks.length === 0) return null;
          const config = STATUS_CONFIG[status];
          const isCollapsed = collapsedGroups.has(status);

          return (
            <div key={status} className="mb-2">
              {/* Group header */}
              <button
                onClick={() => toggleGroup(status)}
                className="w-full flex items-center gap-2 px-3 py-2 hover:bg-[#f8f8f8] rounded-md transition-colors"
              >
                {isCollapsed ? (
                  <ChevronRight className="w-4 h-4 text-[#8b8f96]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#8b8f96]" />
                )}
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: config.color }} />
                <span className="text-xs font-bold" style={{ color: config.color }}>
                  {config.label}
                </span>
                <span className="text-[10px] text-[#8b8f96] bg-[#f0f0f0] rounded px-1.5 py-0.5 font-medium ml-1">
                  {groupTasks.length}
                </span>
              </button>

              {/* Tasks */}
              {!isCollapsed && (
                <div className="space-y-0.5">
                  {groupTasks.map((task) => (
                    <ListRow key={task.id} task={task} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ListRow({ task }: { task: Task }) {
  const { state, dispatch } = useApp();
  const assignee = state.members.find((m) => m.id === task.assignee);
  const priorityConfig = PRIORITY_CONFIG[task.priority];
  const statusConfig = STATUS_CONFIG[task.status];
  const doneSubtasks = task.subtasks.filter((st) => st.done).length;

  return (
    <div
      onClick={() => dispatch({ type: "SELECT_TASK", taskId: task.id })}
      className="grid grid-cols-[1fr_120px_100px_120px_100px] gap-3 px-3 py-2.5 hover:bg-[#f8f8fc] rounded-md cursor-pointer group items-center transition-colors border-b border-[#f0f0f0]"
    >
      {/* Task name */}
      <div className="flex items-center gap-2 min-w-0">
        <GripVertical className="w-3.5 h-3.5 text-[#d0d0d0] opacity-0 group-hover:opacity-100 shrink-0" />
        <span className="text-sm text-[#1e1f21] truncate">{task.title}</span>
        {task.subtasks.length > 0 && (
          <span className="flex items-center gap-0.5 text-[10px] text-[#8b8f96] shrink-0">
            <CheckSquare className="w-3 h-3" />
            {doneSubtasks}/{task.subtasks.length}
          </span>
        )}
        {task.tags.length > 0 && (
          <div className="flex gap-1 shrink-0">
            {task.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="text-[9px] px-1.5 py-0.5 rounded bg-[#f0f0f0] text-[#6b6f76]">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Status */}
      <div>
        <span
          className="text-[10px] font-bold px-2 py-1 rounded"
          style={{ color: statusConfig.color, backgroundColor: statusConfig.bgColor }}
        >
          {statusConfig.label}
        </span>
      </div>

      {/* Priority */}
      <div>
        <span
          className="text-[10px] font-bold px-2 py-1 rounded"
          style={{ color: priorityConfig.color, backgroundColor: priorityConfig.color + "15" }}
        >
          {priorityConfig.label}
        </span>
      </div>

      {/* Assignee */}
      <div>
        {assignee ? (
          <div className="flex items-center gap-1.5">
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-bold text-white shrink-0"
              style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
            >
              {assignee.avatar}
            </div>
            <span className="text-xs text-[#6b6f76] truncate">{assignee.name.split(" ")[0]}</span>
          </div>
        ) : (
          <span className="text-xs text-[#c8c8c8]">--</span>
        )}
      </div>

      {/* Due date */}
      <div>
        {task.dueDate ? (
          <span className="flex items-center gap-1 text-xs text-[#6b6f76]">
            <Calendar className="w-3 h-3" />
            {new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </span>
        ) : (
          <span className="text-xs text-[#c8c8c8]">--</span>
        )}
      </div>
    </div>
  );
}
