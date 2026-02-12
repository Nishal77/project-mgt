"use client";

import { useApp } from "@/lib/store";
import { Task, Status, STATUSES, STATUS_CONFIG, PRIORITY_CONFIG } from "@/lib/types";
import { Plus, GripVertical, Calendar, MessageSquare, CheckSquare } from "lucide-react";
import { useState, useRef } from "react";

export default function BoardView() {
  const { state, dispatch } = useApp();
  const [draggedTask, setDraggedTask] = useState<string | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<Status | null>(null);

  const filteredTasks = state.tasks.filter((t) => {
    if (state.selectedProjectId && t.projectId !== state.selectedProjectId) return false;
    if (state.searchQuery && !t.title.toLowerCase().includes(state.searchQuery.toLowerCase())) return false;
    if (state.filterStatus && t.status !== state.filterStatus) return false;
    if (state.filterPriority && t.priority !== state.filterPriority) return false;
    if (state.filterAssignee && t.assignee !== state.filterAssignee) return false;
    return true;
  });

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    setDraggedTask(taskId);
    e.dataTransfer.effectAllowed = "move";
    const el = e.currentTarget as HTMLElement;
    el.style.opacity = "0.5";
  };

  const handleDragEnd = (e: React.DragEvent) => {
    const el = e.currentTarget as HTMLElement;
    el.style.opacity = "1";
    setDraggedTask(null);
    setDragOverColumn(null);
  };

  const handleDragOver = (e: React.DragEvent, status: Status) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverColumn(status);
  };

  const handleDrop = (e: React.DragEvent, status: Status) => {
    e.preventDefault();
    if (draggedTask) {
      dispatch({ type: "MOVE_TASK", taskId: draggedTask, status });
    }
    setDraggedTask(null);
    setDragOverColumn(null);
  };

  return (
    <div className="flex-1 overflow-x-auto p-6">
      <div className="flex gap-4 h-full min-w-max">
        {STATUSES.map((status) => {
          const columnTasks = filteredTasks.filter((t) => t.status === status);
          const config = STATUS_CONFIG[status];

          return (
            <div
              key={status}
              className={`w-[300px] flex flex-col rounded-xl transition-colors ${
                dragOverColumn === status ? "bg-[#f0f0ff]" : "bg-[#f8f8f8]"
              }`}
              onDragOver={(e) => handleDragOver(e, status)}
              onDragLeave={() => setDragOverColumn(null)}
              onDrop={(e) => handleDrop(e, status)}
            >
              {/* Column header */}
              <div className="flex items-center justify-between px-3 py-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: config.color }} />
                  <span className="text-xs font-bold tracking-wide" style={{ color: config.color }}>
                    {config.label}
                  </span>
                  <span className="text-[10px] text-[#8b8f96] bg-white rounded px-1.5 py-0.5 font-medium">
                    {columnTasks.length}
                  </span>
                </div>
                <button
                  onClick={() => {
                    const newTask: Task = {
                      id: `t${Date.now()}`,
                      title: "New Task",
                      description: "",
                      status,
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
                  className="p-1 rounded hover:bg-white text-[#8b8f96] hover:text-[#6b6f76]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Tasks */}
              <div className="flex-1 px-2 pb-2 space-y-2 overflow-y-auto">
                {columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                    onClick={() => dispatch({ type: "SELECT_TASK", taskId: task.id })}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TaskCard({
  task,
  onDragStart,
  onDragEnd,
  onClick,
}: {
  task: Task;
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onDragEnd: (e: React.DragEvent) => void;
  onClick: () => void;
}) {
  const { state } = useApp();
  const assignee = state.members.find((m) => m.id === task.assignee);
  const priorityConfig = PRIORITY_CONFIG[task.priority];
  const doneSubtasks = task.subtasks.filter((st) => st.done).length;

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      onDragEnd={onDragEnd}
      onClick={onClick}
      className="bg-white rounded-lg border border-[#e8e8e8] p-3 cursor-pointer hover:shadow-md transition-shadow group"
    >
      {/* Tags */}
      {task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {task.tags.map((tag) => (
            <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-[#f0f0f0] text-[#6b6f76] font-medium">
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Title */}
      <h3 className="text-sm font-medium text-[#1e1f21] mb-2 leading-tight">{task.title}</h3>

      {/* Meta */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Priority */}
          <span
            className="text-[10px] font-bold px-1.5 py-0.5 rounded"
            style={{ color: priorityConfig.color, backgroundColor: priorityConfig.color + "15" }}
          >
            {priorityConfig.icon}
          </span>

          {/* Due date */}
          {task.dueDate && (
            <span className="flex items-center gap-1 text-[10px] text-[#8b8f96]">
              <Calendar className="w-3 h-3" />
              {new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </span>
          )}

          {/* Subtasks */}
          {task.subtasks.length > 0 && (
            <span className="flex items-center gap-1 text-[10px] text-[#8b8f96]">
              <CheckSquare className="w-3 h-3" />
              {doneSubtasks}/{task.subtasks.length}
            </span>
          )}
        </div>

        {/* Assignee */}
        {assignee && (
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
            style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
            title={assignee.name}
          >
            {assignee.avatar}
          </div>
        )}
      </div>
    </div>
  );
}
