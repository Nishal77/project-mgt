"use client";

import { useApp } from "@/lib/store";
import {
  ChevronDown,
  ChevronRight,
  Plus,
  Search,
  Home,
  Inbox,
  Clock,
  Star,
  LayoutDashboard,
  Settings,
  Code,
  Megaphone,
  Palette,
  Globe,
  Smartphone,
  Server,
  Target,
  Brush,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { useState } from "react";

const iconMap: Record<string, React.ReactNode> = {
  code: <Code className="w-4 h-4" />,
  megaphone: <Megaphone className="w-4 h-4" />,
  palette: <Palette className="w-4 h-4" />,
  globe: <Globe className="w-3.5 h-3.5" />,
  smartphone: <Smartphone className="w-3.5 h-3.5" />,
  server: <Server className="w-3.5 h-3.5" />,
  target: <Target className="w-3.5 h-3.5" />,
  brush: <Brush className="w-3.5 h-3.5" />,
};

export default function Sidebar() {
  const { state, dispatch } = useApp();
  const [expandedSpaces, setExpandedSpaces] = useState<Set<string>>(new Set(["s1"]));

  const toggleSpace = (spaceId: string) => {
    setExpandedSpaces((prev) => {
      const next = new Set(prev);
      if (next.has(spaceId)) next.delete(spaceId);
      else next.add(spaceId);
      return next;
    });
  };

  if (state.sidebarCollapsed) {
    return (
      <div className="w-[52px] bg-[#1e1f21] flex flex-col items-center py-3 border-r border-[#2a2b2e] shrink-0">
        <button
          onClick={() => dispatch({ type: "TOGGLE_SIDEBAR" })}
          className="p-2 rounded-md hover:bg-[#2a2b2e] text-[#b8bcc5] mb-4"
        >
          <PanelLeftOpen className="w-4 h-4" />
        </button>
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold mb-4">
          W
        </div>
        <div className="flex flex-col gap-1 items-center">
          <button className="p-2 rounded-md hover:bg-[#2a2b2e] text-[#b8bcc5]"><Home className="w-4 h-4" /></button>
          <button className="p-2 rounded-md hover:bg-[#2a2b2e] text-[#b8bcc5]"><Inbox className="w-4 h-4" /></button>
          <button className="p-2 rounded-md hover:bg-[#2a2b2e] text-[#b8bcc5]"><Search className="w-4 h-4" /></button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-[260px] bg-[#1e1f21] flex flex-col border-r border-[#2a2b2e] shrink-0 h-full">
      {/* Workspace header */}
      <div className="px-3 py-3 flex items-center justify-between border-b border-[#2a2b2e]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
            W
          </div>
          <span className="text-sm font-semibold text-white">Workspace</span>
        </div>
        <button
          onClick={() => dispatch({ type: "TOGGLE_SIDEBAR" })}
          className="p-1 rounded hover:bg-[#2a2b2e] text-[#b8bcc5]"
        >
          <PanelLeftClose className="w-4 h-4" />
        </button>
      </div>

      {/* Quick links */}
      <div className="px-2 py-2 space-y-0.5">
        <SidebarItem icon={<Home className="w-4 h-4" />} label="Home" />
        <SidebarItem icon={<Inbox className="w-4 h-4" />} label="Inbox" badge={3} />
        <SidebarItem icon={<Clock className="w-4 h-4" />} label="My Work" />
        <SidebarItem icon={<Star className="w-4 h-4" />} label="Favorites" />
        <SidebarItem icon={<LayoutDashboard className="w-4 h-4" />} label="Dashboards" />
      </div>

      <div className="border-t border-[#2a2b2e] mx-2" />

      {/* Spaces */}
      <div className="flex-1 overflow-y-auto px-2 py-2">
        <div className="flex items-center justify-between px-2 mb-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6b6f76]">Spaces</span>
          <button className="p-0.5 rounded hover:bg-[#2a2b2e] text-[#6b6f76]">
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {state.spaces.map((space) => {
          const isExpanded = expandedSpaces.has(space.id);
          const spaceProjects = state.projects.filter((p) => p.spaceId === space.id);

          return (
            <div key={space.id} className="mb-0.5">
              <button
                onClick={() => toggleSpace(space.id)}
                className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-[#2a2b2e] text-[#b8bcc5] group"
              >
                {isExpanded ? <ChevronDown className="w-3.5 h-3.5 text-[#6b6f76]" /> : <ChevronRight className="w-3.5 h-3.5 text-[#6b6f76]" />}
                <div className="w-5 h-5 rounded flex items-center justify-center" style={{ backgroundColor: space.color + "20", color: space.color }}>
                  {iconMap[space.icon]}
                </div>
                <span className="text-sm font-medium truncate">{space.name}</span>
              </button>

              {isExpanded && (
                <div className="ml-4 space-y-0.5">
                  {spaceProjects.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => {
                        dispatch({ type: "SET_SPACE", spaceId: space.id });
                        dispatch({ type: "SET_PROJECT", projectId: project.id });
                      }}
                      className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-sm transition-colors ${
                        state.selectedProjectId === project.id
                          ? "bg-[#2a2b2e] text-white"
                          : "text-[#8b8f96] hover:bg-[#2a2b2e] hover:text-[#b8bcc5]"
                      }`}
                    >
                      <div
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: project.color }}
                      />
                      <span className="truncate">{project.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom */}
      <div className="px-2 py-2 border-t border-[#2a2b2e]">
        <SidebarItem icon={<Settings className="w-4 h-4" />} label="Settings" />
        <div className="flex items-center gap-2 px-2 py-2 mt-1">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-[10px] font-bold">
            AM
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm text-white truncate">Alex Morgan</div>
            <div className="text-[10px] text-[#6b6f76] truncate">alex@company.com</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarItem({ icon, label, badge }: { icon: React.ReactNode; label: string; badge?: number }) {
  return (
    <button className="w-full flex items-center gap-2.5 px-2 py-1.5 rounded-md hover:bg-[#2a2b2e] text-[#b8bcc5] group">
      <span className="text-[#6b6f76] group-hover:text-[#b8bcc5]">{icon}</span>
      <span className="text-sm">{label}</span>
      {badge && (
        <span className="ml-auto bg-[#7b68ee] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </button>
  );
}
