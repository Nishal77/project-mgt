"use client";

import { useApp } from "@/lib/store";
import { Task, Status, Priority, STATUSES, PRIORITIES, STATUS_CONFIG, PRIORITY_CONFIG } from "@/lib/types";
import {
  X,
  Calendar,
  Tag,
  User,
  CheckSquare,
  Square,
  Plus,
  Trash2,
  Clock,
  ChevronDown,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function TaskDetailPanel() {
  const { state, dispatch } = useApp();
  const task = state.tasks.find((t) => t.id === state.selectedTaskId);

  if (!task) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/20" onClick={() => dispatch({ type: "SELECT_TASK", taskId: null })} />
      <div className="relative w-[560px] bg-white shadow-2xl h-full overflow-y-auto animate-in slide-in-from-right duration-200">
        <TaskDetailContent task={task} />
      </div>
    </div>
  );
}

function TaskDetailContent({ task }: { task: Task }) {
  const { state, dispatch } = useApp();
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [newSubtask, setNewSubtask] = useState("");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [showPriorityDropdown, setShowPriorityDropdown] = useState(false);
  const [showAssigneeDropdown, setShowAssigneeDropdown] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTitle(task.title);
    setDescription(task.description);
  }, [task.id, task.title, task.description]);

  const updateTask = (updates: Partial<Task>) => {
    dispatch({ type: "UPDATE_TASK", task: { ...task, ...updates } });
  };

  const saveTitle = () => {
    if (title.trim() && title !== task.title) updateTask({ title: title.trim() });
  };

  const saveDescription = () => {
    if (description !== task.description) updateTask({ description });
  };

  const addSubtask = () => {
    if (!newSubtask.trim()) return;
    const subtask = { id: `st${Date.now()}`, title: newSubtask.trim(), done: false };
    updateTask({ subtasks: [...task.subtasks, subtask] });
    setNewSubtask("");
  };

  const assignee = state.members.find((m) => m.id === task.assignee);
  const statusConfig = STATUS_CONFIG[task.status];
  const priorityConfig = PRIORITY_CONFIG[task.priority];
  const doneSubtasks = task.subtasks.filter((st) => st.done).length;
  const progress = task.subtasks.length > 0 ? Math.round((doneSubtasks / task.subtasks.length) * 100) : 0;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-[#e8e8e8]">
        <div className="flex items-center gap-2 text-[11px] text-[#8b8f96]">
          <span className="font-mono">{task.id.toUpperCase()}</span>
          <span>&middot;</span>
          <span>Created {new Date(task.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              dispatch({ type: "DELETE_TASK", taskId: task.id });
            }}
            className="p-1.5 rounded-md hover:bg-red-50 text-[#8b8f96] hover:text-red-500"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => dispatch({ type: "SELECT_TASK", taskId: null })}
            className="p-1.5 rounded-md hover:bg-[#f0f0f0] text-[#8b8f96]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Title */}
        <div className="px-5 pt-4">
          <input
            ref={titleRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={saveTitle}
            onKeyDown={(e) => e.key === "Enter" && titleRef.current?.blur()}
            className="w-full text-xl font-semibold text-[#1e1f21] bg-transparent border-none outline-none placeholder:text-[#c8c8c8]"
            placeholder="Task title..."
          />
        </div>

        {/* Properties */}
        <div className="px-5 py-4 space-y-3">
          {/* Status */}
          <PropertyRow label="Status" icon={<Clock className="w-3.5 h-3.5" />}>
            <div className="relative">
              <button
                onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold"
                style={{ color: statusConfig.color, backgroundColor: statusConfig.bgColor }}
              >
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: statusConfig.color }} />
                {statusConfig.label}
                <ChevronDown className="w-3 h-3" />
              </button>
              {showStatusDropdown && (
                <Dropdown onClose={() => setShowStatusDropdown(false)}>
                  {STATUSES.map((s) => (
                    <DropdownItem
                      key={s}
                      onClick={() => { updateTask({ status: s }); setShowStatusDropdown(false); }}
                      active={task.status === s}
                    >
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: STATUS_CONFIG[s].color }} />
                      <span style={{ color: STATUS_CONFIG[s].color }}>{STATUS_CONFIG[s].label}</span>
                    </DropdownItem>
                  ))}
                </Dropdown>
              )}
            </div>
          </PropertyRow>

          {/* Priority */}
          <PropertyRow label="Priority" icon={<Tag className="w-3.5 h-3.5" />}>
            <div className="relative">
              <button
                onClick={() => setShowPriorityDropdown(!showPriorityDropdown)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold"
                style={{ color: priorityConfig.color, backgroundColor: priorityConfig.color + "15" }}
              >
                {priorityConfig.label}
                <ChevronDown className="w-3 h-3" />
              </button>
              {showPriorityDropdown && (
                <Dropdown onClose={() => setShowPriorityDropdown(false)}>
                  {PRIORITIES.map((p) => (
                    <DropdownItem
                      key={p}
                      onClick={() => { updateTask({ priority: p }); setShowPriorityDropdown(false); }}
                      active={task.priority === p}
                    >
                      <span className="font-bold" style={{ color: PRIORITY_CONFIG[p].color }}>{PRIORITY_CONFIG[p].icon}</span>
                      <span>{PRIORITY_CONFIG[p].label}</span>
                    </DropdownItem>
                  ))}
                </Dropdown>
              )}
            </div>
          </PropertyRow>

          {/* Assignee */}
          <PropertyRow label="Assignee" icon={<User className="w-3.5 h-3.5" />}>
            <div className="relative">
              <button
                onClick={() => setShowAssigneeDropdown(!showAssigneeDropdown)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs hover:bg-[#f0f0f0]"
              >
                {assignee ? (
                  <>
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-bold text-white"
                      style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
                    >
                      {assignee.avatar}
                    </div>
                    <span className="text-[#1e1f21]">{assignee.name}</span>
                  </>
                ) : (
                  <span className="text-[#8b8f96]">Unassigned</span>
                )}
                <ChevronDown className="w-3 h-3 text-[#8b8f96]" />
              </button>
              {showAssigneeDropdown && (
                <Dropdown onClose={() => setShowAssigneeDropdown(false)}>
                  <DropdownItem onClick={() => { updateTask({ assignee: null }); setShowAssigneeDropdown(false); }} active={!task.assignee}>
                    <span className="text-[#8b8f96]">Unassigned</span>
                  </DropdownItem>
                  {state.members.map((m) => (
                    <DropdownItem
                      key={m.id}
                      onClick={() => { updateTask({ assignee: m.id }); setShowAssigneeDropdown(false); }}
                      active={task.assignee === m.id}
                    >
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-bold text-white"
                        style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
                      >
                        {m.avatar}
                      </div>
                      <span>{m.name}</span>
                    </DropdownItem>
                  ))}
                </Dropdown>
              )}
            </div>
          </PropertyRow>

          {/* Due date */}
          <PropertyRow label="Due Date" icon={<Calendar className="w-3.5 h-3.5" />}>
            <input
              type="date"
              value={task.dueDate || ""}
              onChange={(e) => updateTask({ dueDate: e.target.value || null })}
              className="text-xs text-[#1e1f21] bg-transparent border border-[#e8e8e8] rounded-md px-2.5 py-1 outline-none focus:border-[#7b68ee]"
            />
          </PropertyRow>

          {/* Tags */}
          <PropertyRow label="Tags" icon={<Tag className="w-3.5 h-3.5" />}>
            <div className="flex flex-wrap gap-1">
              {task.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] px-2 py-0.5 rounded-full bg-[#f0f0f0] text-[#6b6f76] font-medium cursor-pointer hover:bg-[#e0e0e0]"
                  onClick={() => updateTask({ tags: task.tags.filter((t) => t !== tag) })}
                >
                  {tag} &times;
                </span>
              ))}
              <TagInput onAdd={(tag) => updateTask({ tags: [...task.tags, tag] })} />
            </div>
          </PropertyRow>
        </div>

        <div className="border-t border-[#e8e8e8] mx-5" />

        {/* Description */}
        <div className="px-5 py-4">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-[#8b8f96] block mb-2">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            onBlur={saveDescription}
            rows={4}
            className="w-full text-sm text-[#1e1f21] bg-[#f8f8f8] border border-[#e8e8e8] rounded-md px-3 py-2 outline-none focus:border-[#7b68ee] focus:bg-white resize-none placeholder:text-[#c8c8c8]"
            placeholder="Add a description..."
          />
        </div>

        <div className="border-t border-[#e8e8e8] mx-5" />

        {/* Subtasks */}
        <div className="px-5 py-4">
          <div className="flex items-center justify-between mb-3">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-[#8b8f96]">
              Subtasks {task.subtasks.length > 0 && `(${doneSubtasks}/${task.subtasks.length})`}
            </label>
            {task.subtasks.length > 0 && (
              <span className="text-[10px] font-bold text-[#7b68ee]">{progress}%</span>
            )}
          </div>

          {/* Progress bar */}
          {task.subtasks.length > 0 && (
            <div className="w-full h-1.5 bg-[#e8e8e8] rounded-full mb-3">
              <div
                className="h-full rounded-full bg-[#7b68ee] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}

          {/* Subtask list */}
          <div className="space-y-1.5">
            {task.subtasks.map((st) => (
              <div
                key={st.id}
                className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-[#f8f8f8] group cursor-pointer"
                onClick={() => dispatch({ type: "TOGGLE_SUBTASK", taskId: task.id, subtaskId: st.id })}
              >
                {st.done ? (
                  <CheckSquare className="w-4 h-4 text-[#6bc950] shrink-0" />
                ) : (
                  <Square className="w-4 h-4 text-[#c8c8c8] shrink-0" />
                )}
                <span className={`text-sm flex-1 ${st.done ? "line-through text-[#8b8f96]" : "text-[#1e1f21]"}`}>
                  {st.title}
                </span>
              </div>
            ))}
          </div>

          {/* Add subtask */}
          <div className="flex items-center gap-2 mt-2">
            <input
              value={newSubtask}
              onChange={(e) => setNewSubtask(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addSubtask()}
              className="flex-1 text-sm px-2.5 py-1.5 rounded-md border border-[#e8e8e8] bg-[#f8f8f8] outline-none focus:border-[#7b68ee] focus:bg-white placeholder:text-[#c8c8c8]"
              placeholder="Add subtask..."
            />
            <button
              onClick={addSubtask}
              className="p-1.5 rounded-md bg-[#7b68ee] text-white hover:bg-[#6c5ce7]"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PropertyRow({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-1.5 w-28 shrink-0 text-[#8b8f96]">
        {icon}
        <span className="text-xs">{label}</span>
      </div>
      {children}
    </div>
  );
}

function Dropdown({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [onClose]);

  return (
    <div ref={ref} className="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-lg border border-[#e8e8e8] py-1 z-50 min-w-[160px]">
      {children}
    </div>
  );
}

function DropdownItem({ children, onClick, active }: { children: React.ReactNode; onClick: () => void; active: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2 px-3 py-1.5 text-xs hover:bg-[#f0f0f0] ${active ? "bg-[#f8f8fc]" : ""}`}
    >
      {children}
    </button>
  );
}

function TagInput({ onAdd }: { onAdd: (tag: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState("");

  if (!editing) {
    return (
      <button
        onClick={() => setEditing(true)}
        className="text-[10px] px-2 py-0.5 rounded-full border border-dashed border-[#c8c8c8] text-[#8b8f96] hover:border-[#7b68ee] hover:text-[#7b68ee]"
      >
        + Add
      </button>
    );
  }

  return (
    <input
      autoFocus
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter" && value.trim()) { onAdd(value.trim()); setValue(""); setEditing(false); }
        if (e.key === "Escape") { setValue(""); setEditing(false); }
      }}
      onBlur={() => { if (value.trim()) onAdd(value.trim()); setValue(""); setEditing(false); }}
      className="text-[10px] px-2 py-0.5 rounded-full border border-[#7b68ee] outline-none w-20"
      placeholder="Tag name..."
    />
  );
}
