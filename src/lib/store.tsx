"use client";

import React, { createContext, useContext, useReducer, ReactNode } from "react";
import { Task, Project, Space, Member, Status, Priority } from "./types";
import { tasks as initialTasks, projects as initialProjects, spaces as initialSpaces, members as initialMembers } from "./data";

interface AppState {
  tasks: Task[];
  projects: Project[];
  spaces: Space[];
  members: Member[];
  selectedProjectId: string | null;
  selectedSpaceId: string | null;
  view: "board" | "list" | "calendar";
  selectedTaskId: string | null;
  searchQuery: string;
  filterStatus: Status | null;
  filterPriority: Priority | null;
  filterAssignee: string | null;
  sidebarCollapsed: boolean;
}

type Action =
  | { type: "SET_PROJECT"; projectId: string | null }
  | { type: "SET_SPACE"; spaceId: string | null }
  | { type: "SET_VIEW"; view: "board" | "list" | "calendar" }
  | { type: "SELECT_TASK"; taskId: string | null }
  | { type: "ADD_TASK"; task: Task }
  | { type: "UPDATE_TASK"; task: Task }
  | { type: "DELETE_TASK"; taskId: string }
  | { type: "MOVE_TASK"; taskId: string; status: Status }
  | { type: "SET_SEARCH"; query: string }
  | { type: "SET_FILTER_STATUS"; status: Status | null }
  | { type: "SET_FILTER_PRIORITY"; priority: Priority | null }
  | { type: "SET_FILTER_ASSIGNEE"; assignee: string | null }
  | { type: "TOGGLE_SUBTASK"; taskId: string; subtaskId: string }
  | { type: "TOGGLE_SIDEBAR" }
  | { type: "ADD_PROJECT"; project: Project };

const initialState: AppState = {
  tasks: initialTasks,
  projects: initialProjects,
  spaces: initialSpaces,
  members: initialMembers,
  selectedProjectId: "p1",
  selectedSpaceId: "s1",
  view: "board",
  selectedTaskId: null,
  searchQuery: "",
  filterStatus: null,
  filterPriority: null,
  filterAssignee: null,
  sidebarCollapsed: false,
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "SET_PROJECT":
      return { ...state, selectedProjectId: action.projectId };
    case "SET_SPACE":
      return { ...state, selectedSpaceId: action.spaceId };
    case "SET_VIEW":
      return { ...state, view: action.view };
    case "SELECT_TASK":
      return { ...state, selectedTaskId: action.taskId };
    case "ADD_TASK":
      return { ...state, tasks: [...state.tasks, action.task] };
    case "UPDATE_TASK":
      return { ...state, tasks: state.tasks.map((t) => (t.id === action.task.id ? action.task : t)) };
    case "DELETE_TASK":
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.taskId), selectedTaskId: state.selectedTaskId === action.taskId ? null : state.selectedTaskId };
    case "MOVE_TASK":
      return { ...state, tasks: state.tasks.map((t) => (t.id === action.taskId ? { ...t, status: action.status } : t)) };
    case "SET_SEARCH":
      return { ...state, searchQuery: action.query };
    case "SET_FILTER_STATUS":
      return { ...state, filterStatus: action.status };
    case "SET_FILTER_PRIORITY":
      return { ...state, filterPriority: action.priority };
    case "SET_FILTER_ASSIGNEE":
      return { ...state, filterAssignee: action.assignee };
    case "TOGGLE_SUBTASK":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.taskId
            ? { ...t, subtasks: t.subtasks.map((st) => (st.id === action.subtaskId ? { ...st, done: !st.done } : st)) }
            : t
        ),
      };
    case "TOGGLE_SIDEBAR":
      return { ...state, sidebarCollapsed: !state.sidebarCollapsed };
    case "ADD_PROJECT":
      return { ...state, projects: [...state.projects, action.project] };
    default:
      return state;
  }
}

const AppContext = createContext<{ state: AppState; dispatch: React.Dispatch<Action> } | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
