import React, { useState, useRef, useEffect } from 'react';
import type { TerminalLog, ThemeName, ThreeDConfig } from '../types/portfolio';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, Trash2, CheckCircle2, Sliders, AlertCircle, Sparkles } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface TerminalPanelProps {
  logs: TerminalLog[];
  onExecuteCommand: (cmd: string) => void;
  onClearLogs: () => void;
  isOpen: boolean;
  onClose: () => void;
  theme: ThemeName;
  onThemeChange: (theme: ThemeName) => void;
  threeDConfig: ThreeDConfig;
  onThreeDConfigChange: (config: Partial<ThreeDConfig>) => void;
}

export const TerminalPanel: React.FC<TerminalPanelProps> = ({
  logs,
  onExecuteCommand,
  onClearLogs,
  isOpen,
  onClose,
  threeDConfig,
  onThreeDConfigChange
}) => {
  const [activeTab, setActiveTab] = useState<'terminal' | 'problems' | 'output' | '3dfx'>('terminal');
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [isMaximized, setIsMaximized] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputVal.trim();
    if (!trimmed) return;

    audioEngine.playKeyPress();
    setHistory(prev => [...prev, trimmed]);
    setHistoryIdx(-1);
    onExecuteCommand(trimmed);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = historyIdx < history.length - 1 ? historyIdx + 1 : historyIdx;
      setHistoryIdx(nextIdx);
      setInputVal(history[history.length - 1 - nextIdx] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInputVal(history[history.length - 1 - nextIdx] || '');
      } else if (historyIdx === 0) {
        setHistoryIdx(-1);
        setInputVal('');
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className={`border-t border-editor-border bg-editor-panelBg/95 backdrop-blur-xl flex flex-col transition-all duration-300 z-30 shadow-2xl ${
        isMaximized ? 'fixed inset-0 top-10 z-40' : 'h-64 md:h-72'
      }`}
    >
      {/* Panel Tab Header */}
      <div className="flex items-center justify-between px-4 py-1.5 border-b border-editor-border/60 bg-editor-headerBg/80 font-mono text-xs text-editor-muted select-none">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setActiveTab('terminal')}
            className={`flex items-center gap-1.5 py-1 px-2 border-b-2 transition-colors ${
              activeTab === 'terminal' 
                ? 'border-editor-accent text-editor-fg font-semibold' 
                : 'border-transparent hover:text-editor-fg'
            }`}
          >
            <TerminalIcon className="w-3.5 h-3.5 text-editor-accent" /> TERMINAL
          </button>

          <button
            onClick={() => setActiveTab('problems')}
            className={`flex items-center gap-1.5 py-1 px-2 border-b-2 transition-colors ${
              activeTab === 'problems' 
                ? 'border-editor-accent text-editor-fg font-semibold' 
                : 'border-transparent hover:text-editor-fg'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5 text-emerald-400" /> PROBLEMS (0)
          </button>

          <button
            onClick={() => setActiveTab('3dfx')}
            className={`flex items-center gap-1.5 py-1 px-2 border-b-2 transition-colors ${
              activeTab === '3dfx' 
                ? 'border-editor-accent text-editor-fg font-semibold' 
                : 'border-transparent hover:text-editor-fg'
            }`}
          >
            <Sliders className="w-3.5 h-3.5 text-purple-400" /> 3D FX CONTROLS
          </button>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === 'terminal' && (
            <button
              onClick={onClearLogs}
              className="p-1 hover:text-editor-fg transition-colors"
              title="Clear Console"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            onClick={() => setIsMaximized(!isMaximized)}
            className="p-1 hover:text-editor-fg transition-colors"
            title={isMaximized ? "Restore Panel" : "Maximize Panel"}
          >
            {isMaximized ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={onClose}
            className="p-1 hover:text-red-400 transition-colors"
            title="Close Panel"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden relative">
        {activeTab === 'terminal' && (
          <div 
            ref={scrollRef} 
            className="h-full overflow-y-auto p-4 font-mono text-xs space-y-2 leading-relaxed text-editor-fg"
            onClick={() => inputRef.current?.focus()}
          >
            {logs.map((log) => (
              <div key={log.id} className="whitespace-pre-wrap">
                {log.type === 'input' && (
                  <div className="flex items-center gap-2 text-editor-accent font-semibold">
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
                  <div className="text-emerald-400 font-semibold flex items-start gap-1.5 pl-4 border-l border-emerald-500/40">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{log.content}</span>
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

            {/* Input Line */}
            <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-2">
              <span className="text-emerald-400 font-semibold">fathima-roshini@portfolio:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type 'help' for available commands..."
                className="flex-1 bg-transparent border-none outline-none font-mono text-xs text-editor-fg placeholder-editor-muted/50"
              />
            </form>
          </div>
        )}

        {activeTab === 'problems' && (
          <div className="p-6 font-mono text-xs text-editor-muted flex items-center justify-center h-full">
            <div className="text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
              <p className="text-editor-fg font-semibold">No Problems Detected in Workspace</p>
              <p className="text-editor-muted text-[11px]">All portfolio scripts compiled clean with 0 TypeScript warnings.</p>
            </div>
          </div>
        )}

        {activeTab === '3dfx' && (
          <div className="p-6 font-mono text-xs space-y-4 max-w-xl">
            <div className="flex items-center justify-between border-b border-editor-border pb-3">
              <span className="text-editor-fg font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" /> Enable 3D WebGL Scene
              </span>
              <button
                onClick={() => onThreeDConfigChange({ enabled: !threeDConfig.enabled })}
                className={`px-3 py-1 rounded-lg border font-bold transition-all ${
                  threeDConfig.enabled
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                    : 'bg-rose-500/20 text-rose-400 border-rose-500/40'
                }`}
              >
                {threeDConfig.enabled ? 'ON' : 'OFF'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-editor-muted block mb-1">Geometry Shape:</label>
                <select
                  value={threeDConfig.shape}
                  onChange={(e) => onThreeDConfigChange({ shape: e.target.value as ThreeDConfig['shape'] })}
                  className="w-full p-2 rounded-lg bg-editor-bg border border-editor-border text-editor-fg focus:outline-none"
                >
                  <option value="icosahedron">Icosahedron Wireframe</option>
                  <option value="torusKnot">Torus Knot</option>
                  <option value="crystalGrid">Crystal Grid</option>
                  <option value="particleConstellation">Constellation</option>
                  <option value="wireframeGlobe">Tech Globe</option>
                </select>
              </div>

              <div>
                <label className="text-editor-muted block mb-1">Particle Density:</label>
                <select
                  value={threeDConfig.particleDensity}
                  onChange={(e) => onThreeDConfigChange({ particleDensity: e.target.value as ThreeDConfig['particleDensity'] })}
                  className="w-full p-2 rounded-lg bg-editor-bg border border-editor-border text-editor-fg focus:outline-none"
                >
                  <option value="low">Low (350)</option>
                  <option value="medium">Medium (700)</option>
                  <option value="high">High (1200)</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
