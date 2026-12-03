import React, { useState, useEffect } from 'react';
import type { ThemeName } from '../types/portfolio';
import { PROJECTS } from '../data/portfolioData';
import { Search, Contrast, Terminal as TerminalIcon, Compass, FolderGit2 } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenProject: (projectId: string) => void;
  onExecuteCommand: (cmd: string) => void;
  onThemeChange: (t: ThemeName) => void;
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onToggle,
  onClose,
  onNavigateSection,
  onOpenProject,
  onExecuteCommand,
  onThemeChange
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        audioEngine.playKeyPress();
        onToggle();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onToggle, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'nav-services',
      title: 'Jump to Armor Systems & Scope Builder',
      category: 'Section',
      icon: <Compass className="w-4 h-4 text-amber-300" />,
      action: () => onNavigateSection('services')
    },
    {
      id: 'nav-work',
      title: 'Jump to Armory & Deployed Builds',
      category: 'Section',
      icon: <Compass className="w-4 h-4 text-amber-300" />,
      action: () => onNavigateSection('work')
    },
    {
      id: 'nav-reviews',
      title: 'Jump to Work Reviews & Collaboration Hub',
      category: 'Section',
      icon: <Compass className="w-4 h-4 text-amber-300" />,
      action: () => onNavigateSection('reviews')
    },
    {
      id: 'nav-connect',
      title: 'Jump to Comm Link / Deploy a Project',
      category: 'Section',
      icon: <Compass className="w-4 h-4 text-amber-300" />,
      action: () => onNavigateSection('connect')
    },
    {
      id: 'cmd-hire',
      title: 'Execute "sudo hire" in Stark HUD CLI',
      category: 'HUD CLI',
      icon: <TerminalIcon className="w-4 h-4 text-amber-300" />,
      action: () => onExecuteCommand('sudo hire')
    },
    {
      id: 'theme-obsidian',
      title: 'Finish: Obsidian Gold',
      category: 'Finish',
      icon: <Contrast className="w-4 h-4 text-amber-300" />,
      action: () => onThemeChange('obsidian-bw')
    },
    {
      id: 'theme-stealth',
      title: 'Finish: Stealth Gold',
      category: 'Finish',
      icon: <Contrast className="w-4 h-4 text-amber-400" />,
      action: () => onThemeChange('stealth-matte')
    },
    {
      id: 'theme-chrome',
      title: 'Finish: Champagne Gold',
      category: 'Finish',
      icon: <Contrast className="w-4 h-4 text-amber-200" />,
      action: () => onThemeChange('titanium-chrome')
    }
  ];

  const q = query.toLowerCase();
  const filteredProjects = PROJECTS.filter(
    (p) => p.title.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q))
  );
  const filteredActions = actions.filter((a) => a.title.toLowerCase().includes(q));

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-20 p-4 animate-fade-in font-mono"
      onClick={onClose}
    >
      <div
        className="hud-frame w-full max-w-xl rounded-2xl glass-panel bg-black/95 shadow-2xl overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center px-4 border-b border-white/15">
          <Search className="w-4 h-4 text-amber-300 mr-3" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search HUD sections, builds, finishes, or commands..."
            className="w-full py-4 bg-transparent outline-none text-xs sm:text-sm text-white placeholder:text-zinc-500"
          />
          <kbd className="px-2 py-0.5 rounded text-[10px] bg-white/10 border border-white/20 text-zinc-300">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-3">
          {filteredActions.length > 0 && (
            <div className="space-y-1">
              <div className="text-[10px] font-bold text-amber-300 uppercase tracking-widest px-3 py-1">
                HUD Commands ({filteredActions.length})
              </div>
              {filteredActions.map((act) => (
                <button
                  key={act.id}
                  onClick={() => {
                    audioEngine.playKeyPress();
                    act.action();
                    onClose();
                  }}
                  className="w-full px-3 py-2 rounded-lg text-xs flex items-center justify-between hover:bg-amber-400 hover:text-black transition-colors text-left group"
                >
                  <div className="flex items-center gap-2.5">
                    <span>{act.icon}</span>
                    <span>{act.title}</span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-zinc-300 group-hover:bg-black/15 group-hover:text-black">
                    {act.category}
                  </span>
                </button>
              ))}
            </div>
          )}

          {filteredProjects.length > 0 && (
            <div className="space-y-1">
              <div className="text-[10px] font-bold text-amber-300 uppercase tracking-widest px-3 py-1">
                Armory Builds ({filteredProjects.length})
              </div>
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => {
                    audioEngine.playTabSwitch();
                    onOpenProject(project.id);
                    onClose();
                  }}
                  className="w-full px-3 py-2 rounded-lg text-xs flex items-center justify-between hover:bg-amber-400 hover:text-black transition-colors text-left group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FolderGit2 className="w-4 h-4 shrink-0 text-amber-300 group-hover:text-black" />
                    <span className="truncate">{project.title}</span>
                  </div>
                  <span className="text-[10px] text-zinc-400 group-hover:text-black shrink-0 ml-2">
                    {project.category}
                  </span>
                </button>
              ))}
            </div>
          )}

          {filteredActions.length === 0 && filteredProjects.length === 0 && (
            <div className="p-8 text-center text-xs text-zinc-500">
              No HUD matches found for &quot;{query}&quot;.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
