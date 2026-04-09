import { useState } from "react";
import {
  Home,
  LayoutDashboard,
  Calendar,
  FileText,
  Archive,
  GraduationCap,
  Users,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
  BarChart3,
  Settings,
  Globe,
} from "lucide-react";
import { VinschoolLogo, VinschoolIcon } from "./VinschoolLogo";

interface NavItem {
  icon: React.ReactNode;
  label: string;
  badge?: number;
}

const mainNavItems: NavItem[] = [
  { icon: <Home size={20} />, label: "Trang chủ" },
  { icon: <LayoutDashboard size={20} />, label: "Bảng tin" },
  { icon: <GraduationCap size={20} />, label: "Khóa học của tôi" },
  { icon: <Calendar size={20} />, label: "Lịch" },
  { icon: <FileText size={20} />, label: "Tệp riêng tư" },
  { icon: <Archive size={20} />, label: "Kho nội dung" },
];

const secondaryNavItems: NavItem[] = [
  { icon: <Globe size={20} />, label: "Tất cả khóa học" },
  { icon: <Users size={20} />, label: "Người tham gia" },
  { icon: <BookOpen size={20} />, label: "Điểm" },
  { icon: <BarChart3 size={20} />, label: "Báo cáo" },
  { icon: <Settings size={20} />, label: "Quản trị" },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  aiTutorOpen: boolean;
  onAiTutorToggle: (open: boolean) => void;
}

export function Sidebar({ collapsed, onToggle, aiTutorOpen, onAiTutorToggle }: SidebarProps) {
  const [activeItem, setActiveItem] = useState("Tất cả khóa học");

  const renderNavItem = (item: NavItem, isActive: boolean, onClick: () => void) => (
    <button
      key={item.label}
      onClick={onClick}
      className={`flex items-center gap-3 py-2.5 px-3 mx-2 rounded-md transition-all duration-150 group relative
        ${collapsed ? "justify-center" : ""}
        ${isActive
          ? "bg-white/15 text-white"
          : "text-blue-200/80 hover:bg-white/8 hover:text-white"
        }`}
      title={collapsed ? item.label : undefined}
    >
      <span className={`flex-shrink-0 transition-transform group-hover:scale-105 ${isActive ? "text-white" : ""}`}>
        {item.icon}
      </span>
      {!collapsed && (
        <span className="text-sm whitespace-nowrap overflow-hidden text-ellipsis">
          {item.label}
        </span>
      )}
      {item.badge && !collapsed && (
        <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">
          {item.badge}
        </span>
      )}
      {item.badge && collapsed && (
        <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
          {item.badge}
        </span>
      )}
    </button>
  );

  return (
    <div
      className="flex flex-col h-full text-white transition-all duration-300 flex-shrink-0"
      style={{
        width: collapsed ? "64px" : "240px",
        background: "linear-gradient(180deg, #1a237e 0%, #0d1452 100%)",
      }}
    >
      {/* Logo area */}
      <div className={`flex items-center border-b border-white/10 h-12 ${collapsed ? "justify-center px-2" : "px-4"}`}>
        {collapsed ? <VinschoolIcon size={28} /> : <VinschoolLogo size={28} showText={true} />}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-3 flex flex-col gap-0.5 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
        {/* Main nav */}
        {mainNavItems.map((item) =>
          renderNavItem(item, activeItem === item.label && !aiTutorOpen, () => {
            setActiveItem(item.label);
            onAiTutorToggle(false);
          })
        )}

        {/* Divider */}
        <div className="mx-4 my-2 border-t border-white/10" />

        {/* Secondary nav */}
        {!collapsed && (
          <div className="px-4 mb-1">
            <span className="text-xs text-blue-300/60 uppercase tracking-wider">Quản lý</span>
          </div>
        )}
        {secondaryNavItems.map((item) =>
          renderNavItem(item, activeItem === item.label && !aiTutorOpen, () => {
            setActiveItem(item.label);
            onAiTutorToggle(false);
          })
        )}

        {/* Divider */}
        <div className="mx-4 my-2 border-t border-white/10" />

        {/* AI Tutor Button - special styling */}
        <button
          onClick={() => onAiTutorToggle(true)}
          className={`flex items-center gap-3 py-2.5 px-3 mx-2 rounded-md transition-all duration-200 group relative
            ${collapsed ? "justify-center" : ""}
            ${aiTutorOpen
              ? "text-yellow-300"
              : "text-blue-200/80 hover:text-yellow-300"
            }`}
          style={{
            background: aiTutorOpen
              ? "linear-gradient(135deg, rgba(255,193,7,0.2) 0%, rgba(255,152,0,0.15) 100%)"
              : undefined,
          }}
          title={collapsed ? "AI Tutor" : undefined}
        >
          {/* Glow ring */}
          <span className={`flex-shrink-0 relative transition-transform group-hover:scale-110 ${aiTutorOpen ? "text-yellow-300" : ""}`}>
            <Sparkles size={20} />
            {!aiTutorOpen && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-yellow-400 rounded-full animate-pulse shadow-[0_0_6px_rgba(255,193,7,0.6)]" />
            )}
          </span>
          {!collapsed && (
            <div className="flex flex-col items-start">
              <span className="text-sm whitespace-nowrap">AI Tutor</span>
              <span className="text-xs opacity-50">Trợ lý học tập</span>
            </div>
          )}
        </button>
      </nav>

      {/* Collapse toggle */}
      <div className="py-3 border-t border-white/10 flex items-center justify-center">
        <button
          onClick={onToggle}
          className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-blue-200 hover:text-white"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>
    </div>
  );
}
