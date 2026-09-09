import React from 'react';
import type { ActiveSidebarTab } from '../types/portfolio';
import { 
  Files, 
  Search, 
  GitBranch, 
  Play, 
  Blocks, 
  Send, 
  Settings,
  Terminal as TerminalIcon
} from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface ActivityBarProps {
  activeTab: ActiveSidebarTab;
  onTabChange: (tab: ActiveSidebarTab) => void;
  onOpenFile: (fileId: string) => void;
  onToggleTerminal: () => void;
}

export const ActivityBar: React.FC<ActivityBarProps> = ({
  activeTab,
  onTabChange,
  onOpenFile,
  onToggleTerminal
}) => {
  const navItems: { id: ActiveSidebarTab; label: string; icon: React.ReactNode }[] = [
    { id: 'explorer', label: 'Explorer (Ctrl+Shift+E)', icon: <Files className="w-5 h-5" /> },
    { id: 'search', label: 'Search (Ctrl+Shift+F)', icon: <Search className="w-5 h-5" /> },
    { id: 'git', label: 'Source Control (Ctrl+Shift+G)', icon: <GitBranch className="w-5 h-5" /> },
    { id: 'run', label: 'Run & Debug (Ctrl+Shift+D)', icon: <Play className="w-5 h-5" /> },
    { id: 'extensions', label: 'Extensions (Ctrl+Shift+X)', icon: <Blocks className="w-5 h-5" /> },
    { id: 'contact', label: 'Direct Contact Form', icon: <Send className="w-5 h-5" /> }
  ];

  return (
    <aside className="w-12 bg-editor-activityBg/95 border-r border-editor-border/80 flex flex-col justify-between items-center py-3 z-30 select-none">
      {/* Top Main Navigation */}
      <div className="flex flex-col items-center gap-2">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                audioEngine.playKeyPress();
                if (item.id === 'contact') {
                  onOpenFile('contact');
                } else {
                  onTabChange(item.id);
                }
              }}
              className={`relative p-2.5 rounded-xl transition-all ${
                isActive
                  ? 'text-editor-accent bg-editor-hover/60 font-semibold'
                  : 'text-editor-muted hover:text-editor-fg hover:bg-editor-hover/30'
              }`}
              title={item.label}
            >
              {isActive && (
                <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-editor-accent" />
              )}
              {item.icon}
            </button>
          );
        })}
      </div>

      {/* Bottom Settings & Terminal Toggle */}
      <div className="flex flex-col items-center gap-2">
        <button
          onClick={onToggleTerminal}
          className="p-2.5 rounded-xl text-editor-muted hover:text-editor-fg hover:bg-editor-hover/30 transition-all"
          title="Toggle Terminal Shell"
        >
          <TerminalIcon className="w-5 h-5 text-cyan-400" />
        </button>

        <button
          onClick={() => {
            audioEngine.playKeyPress();
            onTabChange('settings');
          }}
          className={`p-2.5 rounded-xl transition-all ${
            activeTab === 'settings'
              ? 'text-editor-accent bg-editor-hover/60'
              : 'text-editor-muted hover:text-editor-fg hover:bg-editor-hover/30'
          }`}
          title="Portfolio Settings & Preferences"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </aside>
  );
};
