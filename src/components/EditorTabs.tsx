import React from 'react';
import type { FileItem, ViewMode } from '../types/portfolio';
import { X, Eye, Code2, Columns, Atom, FileCode, FileJson, Award, Terminal as TerminalIcon } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface EditorTabsProps {
  openFiles: FileItem[];
  activeFileId: string;
  onSelectTab: (fileId: string) => void;
  onCloseTab: (fileId: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

export const EditorTabs: React.FC<EditorTabsProps> = ({
  openFiles,
  activeFileId,
  onSelectTab,
  onCloseTab,
  viewMode,
  onViewModeChange
}) => {
  const getTabIcon = (ext: string) => {
    switch (ext) {
      case 'tsx': return <Atom className="w-3.5 h-3.5 text-cyan-400" />;
      case 'ts': return <FileCode className="w-3.5 h-3.5 text-blue-400" />;
      case 'json': return <FileJson className="w-3.5 h-3.5 text-amber-400" />;
      case 'py': return <FileCode className="w-3.5 h-3.5 text-emerald-400" />;
      case 'md': return <Award className="w-3.5 h-3.5 text-purple-400" />;
      case 'sh': return <TerminalIcon className="w-3.5 h-3.5 text-green-400" />;
      case 'exe': return <TerminalIcon className="w-3.5 h-3.5 text-rose-400" />;
      default: return <FileCode className="w-3.5 h-3.5 text-editor-muted" />;
    }
  };

  return (
    <div className="h-9 bg-editor-tabBg/90 border-b border-editor-border/80 flex items-center justify-between px-2 font-mono text-xs select-none z-20">
      {/* Scrollable Open Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full">
        {openFiles.map((file) => {
          const isActive = activeFileId === file.id;
          return (
            <div
              key={file.id}
              onClick={() => {
                audioEngine.playTabSwitch();
                onSelectTab(file.id);
              }}
              className={`group flex items-center gap-2 px-3 py-1.5 rounded-t-lg border-t-2 cursor-pointer transition-all ${
                isActive
                  ? 'bg-editor-bg border-editor-accent text-editor-fg font-medium shadow-sm'
                  : 'border-transparent text-editor-muted hover:text-editor-fg hover:bg-editor-hover/40'
              }`}
            >
              {getTabIcon(file.extension)}
              <span className="truncate max-w-[130px]">{file.name}</span>

              {openFiles.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    audioEngine.playKeyPress();
                    onCloseTab(file.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-editor-hover text-editor-muted hover:text-rose-400 transition-all"
                  title="Close tab"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* View Mode Mode Toggles */}
      <div className="flex items-center gap-1 bg-editor-hover/40 p-0.5 rounded-lg border border-editor-border/60 ml-2 shrink-0">
        <button
          onClick={() => {
            audioEngine.playKeyPress();
            onViewModeChange('rendered');
          }}
          className={`px-2 py-1 rounded-md text-[11px] flex items-center gap-1 transition-all ${
            viewMode === 'rendered'
              ? 'bg-editor-accent text-editor-bg font-bold shadow'
              : 'text-editor-muted hover:text-editor-fg'
          }`}
          title="Rendered UI Preview"
        >
          <Eye className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Preview</span>
        </button>

        <button
          onClick={() => {
            audioEngine.playKeyPress();
            onViewModeChange('code');
          }}
          className={`px-2 py-1 rounded-md text-[11px] flex items-center gap-1 transition-all ${
            viewMode === 'code'
              ? 'bg-editor-accent text-editor-bg font-bold shadow'
              : 'text-editor-muted hover:text-editor-fg'
          }`}
          title="Raw Code Syntax View"
        >
          <Code2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Code</span>
        </button>

        <button
          onClick={() => {
            audioEngine.playKeyPress();
            onViewModeChange('split');
          }}
          className={`px-2 py-1 rounded-md text-[11px] flex items-center gap-1 transition-all ${
            viewMode === 'split'
              ? 'bg-editor-accent text-editor-bg font-bold shadow'
              : 'text-editor-muted hover:text-editor-fg'
          }`}
          title="Side-by-Side Split Editor"
        >
          <Columns className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">Split</span>
        </button>
      </div>
    </div>
  );
};
