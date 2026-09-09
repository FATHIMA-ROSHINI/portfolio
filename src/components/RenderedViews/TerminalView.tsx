import React from 'react';
import type { TerminalLog } from '../../types/portfolio';
import { SquareTerminal } from 'lucide-react';

interface TerminalViewProps {
  logs: TerminalLog[];
  onExecuteCommand: (cmd: string) => void;
  onClearLogs: () => void;
}

export const TerminalView: React.FC<TerminalViewProps> = ({ logs, onExecuteCommand, onClearLogs }) => {
  const [inputVal, setInputVal] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    onExecuteCommand(inputVal.trim());
    setInputVal('');
  };

  return (
    <div className="terminal-view-wrapper p-6 md:p-10 max-w-4xl mx-auto space-y-6 animate-fade-in text-editor-fg font-mono">
      <div className="border-b border-editor-border pb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-editor-accent/15 border border-editor-accent/30 text-editor-accent">
            <SquareTerminal className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-heading text-editor-fg">
              Full Terminal Simulator
            </h2>
            <p className="text-xs text-editor-muted">
              Interactive portfolio CLI shell environment. Type 'help' for command reference.
            </p>
          </div>
        </div>

        <button
          onClick={onClearLogs}
          className="px-3 py-1.5 rounded-lg border border-editor-border hover:border-editor-accent text-xs text-editor-muted hover:text-editor-fg transition-colors"
        >
          Clear History
        </button>
      </div>

      {/* Terminal Screen Box */}
      <div className="rounded-2xl border border-editor-border bg-editor-panelBg/90 p-6 min-h-[420px] flex flex-col justify-between shadow-2xl backdrop-blur-md">
        <div className="space-y-3 overflow-y-auto max-h-[350px] pr-2">
          {logs.map((log) => (
            <div key={log.id} className="text-xs leading-relaxed whitespace-pre-wrap">
              {log.type === 'input' && (
                <div className="text-editor-accent font-semibold flex items-center gap-2">
                  <span>fathima-roshini@portfolio:~$</span>
                  <span className="text-editor-fg">{log.content}</span>
                </div>
              )}
              {log.type === 'output' && (
                <div className="text-editor-muted pl-4 border-l border-editor-border/60">
                  {log.content}
                </div>
              )}
              {log.type === 'success' && (
                <div className="text-emerald-400 font-semibold pl-4 border-l border-emerald-500/40">
                  {log.content}
                </div>
              )}
              {log.type === 'error' && (
                <div className="text-rose-400 font-semibold pl-4 border-l border-rose-500/40">
                  {log.content}
                </div>
              )}
              {log.type === 'system' && (
                <div className="text-purple-400 font-medium pl-4 border-l border-purple-500/40">
                  {log.content}
                </div>
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-4 border-t border-editor-border/60">
          <span className="text-emerald-400 font-semibold text-xs">fathima-roshini@portfolio:~$</span>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type a command (e.g., help, skills, projects, contact, sudo hire)..."
            className="flex-1 bg-transparent border-none outline-none text-xs text-editor-fg placeholder-editor-muted/50"
          />
        </form>
      </div>
    </div>
  );
};
