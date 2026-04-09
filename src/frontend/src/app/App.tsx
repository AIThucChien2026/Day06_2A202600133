import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { MainContent } from "./components/MainContent";
import { TopHeader } from "./components/TopHeader";
import { AiTutorPanel } from "./components/AiTutorPanel";

export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [aiTutorOpen, setAiTutorOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Sidebar */}
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
        aiTutorOpen={aiTutorOpen}
        onAiTutorToggle={setAiTutorOpen}
      />

      {/* Main area: header + content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopHeader onMenuToggle={() => setCollapsed(!collapsed)} />
        {aiTutorOpen ? (
          <div className="flex-1 overflow-hidden">
            <AiTutorPanel onClose={() => setAiTutorOpen(false)} />
          </div>
        ) : (
          <MainContent />
        )}
      </div>
    </div>
  );
}
