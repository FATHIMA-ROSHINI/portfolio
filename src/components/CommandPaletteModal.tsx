import React, { useState, useEffect } from 'react';
import type { FileItem, ThemeName } from '../types/portfolio';
import { Search, FileCode, Sparkles, Terminal as TerminalIcon } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  files: FileItem[];
  onOpenFile: (fileId: string) => void;
  onExecuteCommand: (cmd: string) => void;
  onThemeChange: (t: ThemeName) => void;
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onClose,
  files,
  onOpenFile,
  onExecuteCommand,
  onThemeChange
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          audioEngine.playKeyPress();
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'cmd-sudo-hire',
      title: 'Run "$ sudo hire" CLI Command',
      category: 'Terminal',
      icon: <TerminalIcon className="w-4 h-4 text-emerald-400" />,
      action: () => onExecuteCommand('sudo hire')
    },
    {
      id: 'cmd-theme-cyber',
      title: 'Switch Theme to Cyberpunk Neon',
      category: 'Theme',
      icon: <Sparkles className="w-4 h-4 text-cyan-400" />,
      action: () => onThemeChange('cyber-neon')
    },
    {
      id: 'cmd-theme-dracula',
      title: 'Switch Theme to Dracula',
      category: 'Theme',
      icon: <Sparkles className="w-4 h-4 text-purple-400" />,
      action: () => onThemeChange('dracula')
    },
    {
      id: 'cmd-theme-gold',
      title: 'Switch Theme to Obsidian Gold',
      category: 'Theme',
      icon: <Sparkles className="w-4 h-4 text-amber-400" />,
      action: () => onThemeChange('obsidian-gold')
    }
  ];

  const filteredFiles = files.filter(f =>
    f.name.toLowerCase().includes(query.toLowerCase()) ||
    f.description.toLowerCase().includes(query.toLowerCase())
  );

  const filteredActions = actions.filter(a =>
    a.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-start justify-center pt-20 p-4 animate-fade-in font-mono"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-xl rounded-2xl border border-editor-border bg-editor-cardBg/95 backdrop-blur-xl shadow-2xl overflow-hidden text-editor-fg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar */}
        <div className="flex items-center px-4 border-b border-editor-border/80">
          <Search className="w-4 h-4 text-editor-accent mr-3" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a file name, command, or theme..."
            className="w-full py-4 bg-transparent outline-none text-sm text-editor-fg placeholder-editor-muted/60"
          />
          <kbd className="px-2 py-0.5 rounded text-[10px] bg-editor-bg border border-editor-border text-editor-muted">ESC</kbd>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-3">
          {/* File Results */}
          {filteredFiles.length > 0 && (
            <div className="space-y-1">
              <div className="text-[10px] font-bold text-editor-muted uppercase px-3 py-1">
                Portfolio Files ({filteredFiles.length})
              </div>
              {filteredFiles.map((file) => (
                <button
                  key={file.id}
                  onClick={() => {
                    audioEngine.playTabSwitch();
                    onOpenFile(file.id);
                    onClose();
                  }}
                  className="w-full px-3 py-2 rounded-xl text-xs flex items-center justify-between hover:bg-editor-accent/20 hover:text-editor-accent transition-colors text-left group"
                >
                  <div className="flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-editor-accent group-hover:scale-110 transition-transform" />
                    <span className="font-semibold text-editor-fg group-hover:text-editor-accent">{file.name}</span>
                  </div>
                  <span className="text-[11px] text-editor-muted truncate max-w-[200px]">{file.description}</span>
                </button>
              ))}
            </div>
          )}

          {/* Action Commands */}
          {filteredActions.length > 0 && (
            <div className="space-y-1">
              <div className="text-[10px] font-bold text-editor-muted uppercase px-3 py-1">
                IDE Quick Actions ({filteredActions.length})
              </div>
              {filteredActions.map((act) => (
                <button
                  key={act.id}
                  onClick={() => {
                    audioEngine.playKeyPress();
                    act.action();
                    onClose();
                  }}
                  className="w-full px-3 py-2 rounded-xl text-xs flex items-center justify-between hover:bg-editor-accent/20 hover:text-editor-accent transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    {act.icon}
                    <span className="font-semibold text-editor-fg">{act.title}</span>
                  </div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-editor-hover/50 text-editor-muted">{act.category}</span>
                </button>
              ))}
            </div>
          )}

          {filteredFiles.length === 0 && filteredActions.length === 0 && (
            <div className="p-8 text-center text-xs text-editor-muted">
              No matching files or actions found for "{query}".
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
