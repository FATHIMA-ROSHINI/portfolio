import React, { useState, useRef, useEffect } from 'react';
import type { TerminalLog, ThreeDConfig } from '../types/portfolio';
import { Terminal as TerminalIcon, X, Trash2, Check, Sliders } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface DevTerminalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  logs: TerminalLog[];
  onExecuteCommand: (cmd: string) => void;
  onClearLogs: () => void;
  threeDConfig: ThreeDConfig;
  onThreeDConfigChange: (part: Partial<ThreeDConfig>) => void;
}

export const DevTerminalDrawer: React.FC<DevTerminalDrawerProps> = ({
  isOpen,
  onClose,
  logs,
  onExecuteCommand,
  onClearLogs,
  threeDConfig,
  onThreeDConfigChange
}) => {
  const [activeTab, setActiveTab] = useState<'cli' | '3dfx'>('cli');
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputVal.trim();
    if (!trimmed) return;
    audioEngine.playKeyPress();
    setHistory((prev) => [...prev, trimmed]);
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

  return (
    <div className="hud-frame fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[560px] z-50 rounded-2xl glass-panel bg-black/95 shadow-2xl overflow-hidden animate-fade-in">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/15 font-mono text-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('cli')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-colors uppercase ${
              activeTab === 'cli'
                ? 'bg-amber-400 text-black font-bold'
                : 'text-zinc-400 hover:text-amber-300'
            }`}
          >
            <TerminalIcon className="w-3.5 h-3.5" /> STARK CLI
          </button>
          <button
            onClick={() => setActiveTab('3dfx')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-colors uppercase ${
              activeTab === '3dfx'
                ? 'bg-amber-400 text-black font-bold'
                : 'text-zinc-400 hover:text-amber-300'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" /> ARC 3D FX
          </button>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === 'cli' && (
            <button
              onClick={onClearLogs}
              className="p-1 text-zinc-400 hover:text-amber-300"
              title="Clear logs"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 text-zinc-400 hover:text-amber-300"
            title="Close drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {activeTab === 'cli' ? (
        <div
          ref={scrollRef}
          onClick={() => inputRef.current?.focus()}
          className="h-64 overflow-y-auto p-4 font-mono text-xs space-y-2 text-white"
        >
          {logs.map((log) => (
            <div key={log.id} className="whitespace-pre-wrap leading-relaxed">
              {log.type === 'input' && (
                <div className="text-amber-300 font-bold">
                  mark-fr@hud:~$ <span className="font-normal text-white">{log.content}</span>
                </div>
              )}
              {log.type === 'output' && (
                <div className="text-zinc-300 pl-3 border-l border-white/20">{log.content}</div>
              )}
              {log.type === 'success' && (
                <div className="text-amber-200 pl-3 border-l border-amber-400 flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-300" />
                  <span>{log.content}</span>
                </div>
              )}
              {log.type === 'error' && (
                <div className="text-zinc-300 pl-3 border-l border-zinc-500">[ERR] {log.content}</div>
              )}
              {log.type === 'system' && (
                <div className="text-amber-300 pl-3 border-l border-amber-400/50">{log.content}</div>
              )}
            </div>
          ))}

          <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
            <span className="text-amber-300 font-bold">mark-fr@hud:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type 'help' or 'sudo hire'..."
              className="flex-1 bg-transparent outline-none text-xs text-white placeholder:text-zinc-500"
            />
          </form>
        </div>
      ) : (
        <div className="h-64 p-5 font-mono text-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-white uppercase">3D Arc Reactor Stage</span>
            <button
              onClick={() => onThreeDConfigChange({ enabled: !threeDConfig.enabled })}
              className={`px-3 py-1 rounded-md font-bold uppercase ${
                threeDConfig.enabled
                  ? 'bg-amber-400 text-black'
                  : 'border border-white/25 text-zinc-400'
              }`}
            >
              {threeDConfig.enabled ? 'ONLINE' : 'OFFLINE'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-zinc-400 block mb-1 uppercase">3D Core Geometry</label>
              <select
                value={threeDConfig.shape}
                onChange={(e) =>
                  onThreeDConfigChange({ shape: e.target.value as ThreeDConfig['shape'] })
                }
                className="w-full p-2 rounded-lg bg-black border border-white/25 text-white"
              >
                <option value="arcReactor">Arc Reactor</option>
                <option value="armorLattice">Mark-VII Lattice</option>
                <option value="hudGlobe">HUD Globe</option>
                <option value="gyroCore">Gyro Core</option>
              </select>
            </div>

            <div>
              <label className="text-zinc-400 block mb-1 uppercase">Particle Density</label>
              <select
                value={threeDConfig.particleDensity}
                onChange={(e) =>
                  onThreeDConfigChange({
                    particleDensity: e.target.value as ThreeDConfig['particleDensity']
                  })
                }
                className="w-full p-2 rounded-lg bg-black border border-white/25 text-white"
              >
                <option value="low">Low (280)</option>
                <option value="medium">Medium (600)</option>
                <option value="high">High (1000)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-zinc-400 block mb-1 uppercase">
              Turbine Speed ({threeDConfig.speed.toFixed(1)}x)
            </label>
            <input
              type="range"
              min="0.3"
              max="2.5"
              step="0.1"
              value={threeDConfig.speed}
              onChange={(e) => onThreeDConfigChange({ speed: parseFloat(e.target.value) })}
              className="w-full accent-amber-400"
            />
          </div>
        </div>
      )}
    </div>
  );
};
