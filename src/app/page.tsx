"use client";

import { AppProvider, useApp } from "@/lib/store";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import BoardView from "@/components/BoardView";
import ListView from "@/components/ListView";
import CalendarView from "@/components/CalendarView";
import TaskDetailPanel from "@/components/TaskDetailPanel";

function AppContent() {
  const { state } = useApp();

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <div className="flex-1 overflow-hidden flex flex-col bg-[#fafafa]">
          {state.view === "board" && <BoardView />}
          {state.view === "list" && <ListView />}
          {state.view === "calendar" && <CalendarView />}
        </div>
      </div>
      {state.selectedTaskId && <TaskDetailPanel />}
    </div>
  );
}

export default function Home() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
