import { Bell, MessageSquare, ChevronDown, Search, Menu } from "lucide-react";

interface TopHeaderProps {
  onMenuToggle: () => void;
}

export function TopHeader({ onMenuToggle }: TopHeaderProps) {
  return (
    <header
      className="flex items-center justify-between px-4 h-12 text-white flex-shrink-0"
      style={{ background: "linear-gradient(90deg, #1a237e 0%, #283593 100%)" }}
    >
      {/* Left side */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuToggle}
          className="w-8 h-8 flex items-center justify-center rounded hover:bg-white/10 transition-colors"
        >
          <Menu size={18} />
        </button>
        <span className="text-sm opacity-80 hidden sm:block">Trang chủ</span>
      </div>

      {/* Center - Search */}
      <div className="flex-1 max-w-md mx-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Tìm kiếm khóa học, tài liệu..."
            className="w-full bg-white/15 text-white placeholder-white/60 text-sm rounded px-3 py-1.5 pl-8 border border-white/10 focus:outline-none focus:bg-white/20 focus:border-white/30 transition-all"
          />
          <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-white/60" />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-1">
        {/* Notifications */}
        <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-white/10 transition-colors relative">
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Messages */}
        <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-white/10 transition-colors relative">
          <MessageSquare size={16} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* User avatar */}
        <button className="flex items-center gap-2 ml-2 px-2 py-1 rounded hover:bg-white/10 transition-colors">
          <div className="w-7 h-7 rounded-full bg-orange-400 flex items-center justify-center text-white text-xs">
            HS
          </div>
          <span className="text-sm hidden sm:block">Học Sinh</span>
          <ChevronDown size={12} className="opacity-60" />
        </button>
      </div>
    </header>
  );
}
