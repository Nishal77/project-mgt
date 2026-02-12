import { Space, Project, Task, Member } from "./types";

export const members: Member[] = [
  { id: "m1", name: "Alex Morgan", avatar: "AM", email: "alex@company.com", role: "owner" },
  { id: "m2", name: "Sarah Chen", avatar: "SC", email: "sarah@company.com", role: "admin" },
  { id: "m3", name: "James Wilson", avatar: "JW", email: "james@company.com", role: "member" },
  { id: "m4", name: "Emily Davis", avatar: "ED", email: "emily@company.com", role: "member" },
  { id: "m5", name: "Mike Johnson", avatar: "MJ", email: "mike@company.com", role: "member" },
];

export const spaces: Space[] = [
  { id: "s1", name: "Engineering", color: "#7b68ee", icon: "code" },
  { id: "s2", name: "Marketing", color: "#ff6b6b", icon: "megaphone" },
  { id: "s3", name: "Design", color: "#ffa502", icon: "palette" },
];

export const projects: Project[] = [
  { id: "p1", name: "Website Redesign", color: "#7b68ee", icon: "globe", spaceId: "s1" },
  { id: "p2", name: "Mobile App", color: "#4ecdc4", icon: "smartphone", spaceId: "s1" },
  { id: "p3", name: "API v2", color: "#ff6b6b", icon: "server", spaceId: "s1" },
  { id: "p4", name: "Q1 Campaign", color: "#ffa502", icon: "target", spaceId: "s2" },
  { id: "p5", name: "Brand Refresh", color: "#a55eea", icon: "brush", spaceId: "s3" },
];

export const tasks: Task[] = [
  {
    id: "t1", title: "Implement authentication flow", description: "Build login, signup, and password reset pages with JWT authentication. Include social login options (Google, GitHub).",
    status: "in_progress", priority: "high", assignee: "m1", dueDate: "2026-02-20",
    tags: ["frontend", "auth"], projectId: "p1", createdAt: "2026-02-01",
    subtasks: [
      { id: "st1", title: "Login page UI", done: true },
      { id: "st2", title: "Signup page UI", done: true },
      { id: "st3", title: "JWT integration", done: false },
      { id: "st4", title: "Social login", done: false },
    ],
  },
  {
    id: "t2", title: "Design system components", description: "Create a comprehensive design system with buttons, inputs, modals, and other reusable components.",
    status: "done", priority: "urgent", assignee: "m4", dueDate: "2026-02-10",
    tags: ["design", "components"], projectId: "p1", createdAt: "2026-01-20",
    subtasks: [
      { id: "st5", title: "Button variants", done: true },
      { id: "st6", title: "Input components", done: true },
      { id: "st7", title: "Modal system", done: true },
    ],
  },
  {
    id: "t3", title: "Setup CI/CD pipeline", description: "Configure GitHub Actions for automated testing, linting, and deployment to staging/production.",
    status: "todo", priority: "high", assignee: "m3", dueDate: "2026-02-25",
    tags: ["devops", "infrastructure"], projectId: "p3", createdAt: "2026-02-05",
    subtasks: [],
  },
  {
    id: "t4", title: "Write API documentation", description: "Document all REST endpoints using OpenAPI/Swagger specification.",
    status: "in_review", priority: "normal", assignee: "m2", dueDate: "2026-02-18",
    tags: ["docs", "api"], projectId: "p3", createdAt: "2026-02-03",
    subtasks: [
      { id: "st8", title: "Auth endpoints", done: true },
      { id: "st9", title: "User endpoints", done: true },
      { id: "st10", title: "Project endpoints", done: false },
    ],
  },
  {
    id: "t5", title: "Responsive layout fixes", description: "Fix layout issues on tablet and mobile viewports. Ensure all pages are fully responsive.",
    status: "todo", priority: "normal", assignee: "m4", dueDate: "2026-02-22",
    tags: ["frontend", "bug"], projectId: "p1", createdAt: "2026-02-08",
    subtasks: [],
  },
  {
    id: "t6", title: "Database migration scripts", description: "Create migration scripts for the new schema changes including user roles and permissions tables.",
    status: "in_progress", priority: "urgent", assignee: "m1", dueDate: "2026-02-15",
    tags: ["backend", "database"], projectId: "p3", createdAt: "2026-02-02",
    subtasks: [
      { id: "st11", title: "User roles table", done: true },
      { id: "st12", title: "Permissions table", done: false },
      { id: "st13", title: "Seed data", done: false },
    ],
  },
  {
    id: "t7", title: "Push notification system", description: "Implement push notifications for mobile app using Firebase Cloud Messaging.",
    status: "todo", priority: "high", assignee: "m5", dueDate: "2026-03-01",
    tags: ["mobile", "notifications"], projectId: "p2", createdAt: "2026-02-06",
    subtasks: [],
  },
  {
    id: "t8", title: "Social media content calendar", description: "Plan and schedule social media posts for Q1 campaign across all platforms.",
    status: "in_progress", priority: "normal", assignee: "m2", dueDate: "2026-02-28",
    tags: ["content", "social"], projectId: "p4", createdAt: "2026-02-01",
    subtasks: [
      { id: "st14", title: "Twitter content", done: true },
      { id: "st15", title: "LinkedIn content", done: false },
      { id: "st16", title: "Instagram content", done: false },
    ],
  },
  {
    id: "t9", title: "Logo redesign concepts", description: "Create 3-5 logo concepts for the brand refresh initiative.",
    status: "in_review", priority: "high", assignee: "m4", dueDate: "2026-02-16",
    tags: ["design", "branding"], projectId: "p5", createdAt: "2026-02-04",
    subtasks: [
      { id: "st17", title: "Concept 1 - Minimal", done: true },
      { id: "st18", title: "Concept 2 - Bold", done: true },
      { id: "st19", title: "Concept 3 - Classic", done: true },
    ],
  },
  {
    id: "t10", title: "Performance optimization", description: "Optimize page load times. Target Lighthouse score of 95+. Implement lazy loading, code splitting, and image optimization.",
    status: "todo", priority: "normal", assignee: "m3", dueDate: "2026-03-05",
    tags: ["performance", "frontend"], projectId: "p1", createdAt: "2026-02-09",
    subtasks: [],
  },
  {
    id: "t11", title: "User onboarding flow", description: "Design and implement the new user onboarding experience with interactive tutorial.",
    status: "todo", priority: "low", assignee: "m5", dueDate: "2026-03-10",
    tags: ["ux", "frontend"], projectId: "p2", createdAt: "2026-02-07",
    subtasks: [],
  },
  {
    id: "t12", title: "Email template designs", description: "Create email templates for transactional emails (welcome, reset password, notifications).",
    status: "done", priority: "low", assignee: "m4", dueDate: "2026-02-12",
    tags: ["design", "email"], projectId: "p4", createdAt: "2026-01-25",
    subtasks: [
      { id: "st20", title: "Welcome email", done: true },
      { id: "st21", title: "Reset password", done: true },
      { id: "st22", title: "Notification digest", done: true },
    ],
  },
  {
    id: "t13", title: "Unit test coverage", description: "Increase unit test coverage to 80% for all core modules.",
    status: "in_progress", priority: "normal", assignee: "m3", dueDate: "2026-02-28",
    tags: ["testing", "quality"], projectId: "p3", createdAt: "2026-02-05",
    subtasks: [
      { id: "st23", title: "Auth module tests", done: true },
      { id: "st24", title: "User module tests", done: false },
      { id: "st25", title: "Project module tests", done: false },
    ],
  },
  {
    id: "t14", title: "Offline mode for mobile", description: "Implement offline data caching and sync for the mobile app.",
    status: "todo", priority: "high", assignee: "m1", dueDate: "2026-03-15",
    tags: ["mobile", "sync"], projectId: "p2", createdAt: "2026-02-10",
    subtasks: [],
  },
  {
    id: "t15", title: "Color palette finalization", description: "Finalize the new brand color palette and create usage guidelines.",
    status: "cancelled", priority: "normal", assignee: "m4", dueDate: "2026-02-14",
    tags: ["design", "branding"], projectId: "p5", createdAt: "2026-02-01",
    subtasks: [],
  },
];
