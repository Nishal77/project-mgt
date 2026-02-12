export type Priority = "urgent" | "high" | "normal" | "low";
export type Status = "todo" | "in_progress" | "in_review" | "done" | "cancelled";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  assignee: string | null;
  dueDate: string | null;
  tags: string[];
  projectId: string;
  createdAt: string;
  subtasks: { id: string; title: string; done: boolean }[];
}

export interface Project {
  id: string;
  name: string;
  color: string;
  icon: string;
  spaceId: string;
}

export interface Space {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export interface Member {
  id: string;
  name: string;
  avatar: string;
  email: string;
  role: "owner" | "admin" | "member";
}

export const STATUS_CONFIG: Record<Status, { label: string; color: string; bgColor: string }> = {
  todo: { label: "TO DO", color: "#87909e", bgColor: "#f0f1f3" },
  in_progress: { label: "IN PROGRESS", color: "#4169e1", bgColor: "#e8edfc" },
  in_review: { label: "IN REVIEW", color: "#ff9f1a", bgColor: "#fff3e0" },
  done: { label: "DONE", color: "#6bc950", bgColor: "#e8f5e3" },
  cancelled: { label: "CANCELLED", color: "#eb4034", bgColor: "#fde8e6" },
};

export const PRIORITY_CONFIG: Record<Priority, { label: string; color: string; icon: string }> = {
  urgent: { label: "Urgent", color: "#ff0000", icon: "!!!" },
  high: { label: "High", color: "#ff9f1a", icon: "!!" },
  normal: { label: "Normal", color: "#4169e1", icon: "!" },
  low: { label: "Low", color: "#87909e", icon: "..." },
};

export const STATUSES: Status[] = ["todo", "in_progress", "in_review", "done", "cancelled"];
export const PRIORITIES: Priority[] = ["urgent", "high", "normal", "low"];
