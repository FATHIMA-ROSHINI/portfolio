import React, { useState } from 'react';
import type { FileItem } from '../types/portfolio';
import { 
  ChevronDown, 
  ChevronRight, 
  Folder, 
  FolderOpen, 
  FileCode, 
  FileJson, 
  FileText, 
  Terminal as TerminalIcon,
  Atom,
  Award
} from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface FileExplorerProps {
  files: FileItem[];
  activeFileId: string;
  onOpenFile: (fileId: string) => void;
  isOpen: boolean;
}

export const FileExplorer: React.FC<FileExplorerProps> = ({
  files,
  activeFileId,
  onOpenFile,
  isOpen
}) => {
  const [srcFolderOpen, setSrcFolderOpen] = useState(true);

  if (!isOpen) return null;

  const getFileIcon = (ext: string) => {
    switch (ext) {
      case 'tsx': return <Atom className="w-4 h-4 text-cyan-400 shrink-0" />;
      case 'ts': return <FileCode className="w-4 h-4 text-blue-400 shrink-0" />;
      case 'json': return <FileJson className="w-4 h-4 text-amber-400 shrink-0" />;
      case 'py': return <FileCode className="w-4 h-4 text-emerald-400 shrink-0" />;
      case 'md': return <Award className="w-4 h-4 text-purple-400 shrink-0" />;
      case 'sh': return <TerminalIcon className="w-4 h-4 text-green-400 shrink-0" />;
      case 'exe': return <TerminalIcon className="w-4 h-4 text-rose-400 shrink-0" />;
      default: return <FileText className="w-4 h-4 text-editor-muted shrink-0" />;
    }
  };

  return (
    <div className="w-60 bg-editor-sidebarBg/95 border-r border-editor-border/80 flex flex-col font-mono text-xs select-none z-20 shadow-lg">
      {/* Sidebar Header */}
      <div className="px-4 py-2.5 font-bold uppercase tracking-wider text-[11px] text-editor-muted border-b border-editor-border/60 flex items-center justify-between">
        <span>EXPLORER</span>
        <span className="text-[10px] px-1.5 py-0.5 rounded bg-editor-hover/50 text-editor-fg font-normal">PORTFOLIO</span>
      </div>

      {/* File Tree List */}
      <div className="flex-1 overflow-y-auto py-2">
        {/* Main Folder item */}
        <div className="px-2">
          <button
            onClick={() => {
              audioEngine.playKeyPress();
              setSrcFolderOpen(!srcFolderOpen);
            }}
            className="w-full flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-editor-fg font-semibold hover:bg-editor-hover/50 transition-colors"
          >
            {srcFolderOpen ? (
              <ChevronDown className="w-3.5 h-3.5 text-editor-muted" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-editor-muted" />
            )}
            {srcFolderOpen ? (
              <FolderOpen className="w-4 h-4 text-editor-accent" />
            ) : (
              <Folder className="w-4 h-4 text-editor-accent" />
            )}
            <span>fathima-roshini</span>
          </button>

          {/* Files inside folder */}
          {srcFolderOpen && (
            <div className="pl-4 mt-1 space-y-0.5 border-l border-editor-border/40 ml-3">
              {files.map((file) => {
                const isActive = activeFileId === file.id;
                return (
                  <button
                    key={file.id}
                    onClick={() => {
                      audioEngine.playTabSwitch();
                      onOpenFile(file.id);
                    }}
                    className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition-all text-left ${
                      isActive
                        ? 'bg-editor-accent/20 text-editor-accent font-semibold border-l-2 border-editor-accent'
                        : 'text-editor-muted hover:text-editor-fg hover:bg-editor-hover/40'
                    }`}
                    title={file.description}
                  >
                    {getFileIcon(file.extension)}
                    <span className="truncate">{file.name}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
