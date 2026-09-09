import React, { useState, useEffect } from 'react';
import { GitBranch, CheckCircle2, Sparkles, Clock } from 'lucide-react';
import type { FileItem } from '../types/portfolio';

interface StatusBarProps {
  activeFile: FileItem;
  soundMuted: boolean;
  onToggleTerminal: () => void;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  activeFile,
  onToggleTerminal
}) => {
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const getLanguageLabel = (ext: string) => {
    switch (ext) {
      case 'tsx': return 'TypeScript React';
      case 'ts': return 'TypeScript';
      case 'json': return 'JSON';
      case 'py': return 'Python 3';
      case 'md': return 'Markdown';
      case 'sh': return 'Shell Script';
      case 'exe': return 'Executable Binary';
      default: return 'Plain Text';
    }
  };

  return (
    <footer className="h-6 bg-editor-statusBg/95 backdrop-blur-md border-t border-editor-border/60 flex items-center justify-between px-3 font-mono text-[11px] text-editor-muted select-none z-30">
      {/* Left Git & Error Status */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleTerminal}
          className="flex items-center gap-1 hover:text-editor-fg transition-colors bg-editor-hover/30 px-1.5 py-0.5 rounded"
          title="Git Branch main (Clean)"
        >
          <GitBranch className="w-3 h-3 text-editor-accent" />
          <span className="font-semibold text-editor-fg">main*</span>
        </button>

        <span className="hidden sm:flex items-center gap-1 text-emerald-400">
          <CheckCircle2 className="w-3 h-3" /> 0 errors, 0 warnings
        </span>

        <span className="hidden md:inline text-editor-muted/60">|</span>

        <span className="hidden md:inline">
          Ln 42, Col 18
        </span>
      </div>

      {/* Right Language, Encoding & Clock */}
      <div className="flex items-center gap-4">
        <span className="hidden sm:inline">UTF-8</span>

        <span className="hidden md:inline">Spaces: 2</span>

        <span className="text-editor-accent font-semibold px-1.5 py-0.5 rounded bg-editor-accent/15">
          {getLanguageLabel(activeFile.extension)}
        </span>

        <span className="hidden sm:flex items-center gap-1 text-purple-400 font-semibold">
          <Sparkles className="w-3 h-3 animate-pulse" /> 60 FPS
        </span>

        <div className="flex items-center gap-1 text-editor-fg font-medium border-l border-editor-border/60 pl-3">
          <Clock className="w-3 h-3 text-editor-accent" />
          <span>{timeStr}</span>
        </div>
      </div>
    </footer>
  );
};
