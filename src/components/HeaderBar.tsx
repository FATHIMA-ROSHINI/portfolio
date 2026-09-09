import React from 'react';
import type { ThemeName, ThreeDConfig } from '../types/portfolio';
import { 
  Command, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Maximize2, 
  ChevronRight, 
  Folder, 
  Palette,
  Terminal as TerminalIcon
} from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface HeaderBarProps {
  currentFilePath: string;
  theme: ThemeName;
  onThemeChange: (t: ThemeName) => void;
  soundMuted: boolean;
  onToggleSound: () => void;
  threeDConfig: ThreeDConfig;
  onToggle3D: () => void;
  onOpenCommandPalette: () => void;
  onToggleTerminal: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  currentFilePath,
  theme,
  onThemeChange,
  soundMuted,
  onToggleSound,
  threeDConfig,
  onToggle3D,
  onOpenCommandPalette,
  onToggleTerminal
}) => {
  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const themeList: { name: ThemeName; label: string; color: string }[] = [
    { name: 'vscode-dark', label: 'VS Code Dark', color: '#007acc' },
    { name: 'cyber-neon', label: 'Cyberpunk Neon', color: '#00f0ff' },
    { name: 'one-dark', label: 'One Dark Pro', color: '#61afef' },
    { name: 'dracula', label: 'Dracula', color: '#bd93f9' },
    { name: 'synthwave', label: 'Synthwave 84', color: '#ff71ce' },
    { name: 'obsidian-gold', label: 'Obsidian Gold', color: '#f59e0b' }
  ];

  return (
    <header className="h-10 bg-editor-headerBg/95 backdrop-blur-md border-b border-editor-border/80 flex items-center justify-between px-3 font-mono text-xs select-none z-30 shadow-md">
      {/* Left Window Control Buttons & Title */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 pr-2 border-r border-editor-border/60">
          <span className="w-3 h-3 rounded-full bg-rose-500/80 hover:bg-rose-500 inline-block transition-colors cursor-pointer" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80 hover:bg-amber-500 inline-block transition-colors cursor-pointer" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-500 inline-block transition-colors cursor-pointer" />
        </div>

        {/* Breadcrumb Path */}
        <div className="hidden sm:flex items-center gap-1 text-editor-muted text-[11px]">
          <span className="flex items-center gap-1 text-editor-fg font-semibold"><Folder className="w-3.5 h-3.5 text-editor-accent" /> portfolio</span>
          <ChevronRight className="w-3 h-3 text-editor-muted/60" />
          <span className="truncate max-w-[200px]">{currentFilePath}</span>
        </div>
      </div>

      {/* Center Search / Command Palette Prompt */}
      <button
        onClick={onOpenCommandPalette}
        className="flex items-center gap-2 px-3 py-1 rounded-lg border border-editor-border/60 bg-editor-hover/40 hover:bg-editor-hover hover:border-editor-accent/40 text-editor-muted hover:text-editor-fg transition-all text-[11px]"
      >
        <Command className="w-3 h-3 text-editor-accent" />
        <span>Type <kbd className="px-1 py-0.2 rounded bg-editor-bg border border-editor-border font-bold">Ctrl + K</kbd> to search...</span>
      </button>

      {/* Right Action Controls */}
      <div className="flex items-center gap-2">
        {/* 3D Background Toggle */}
        <button
          onClick={onToggle3D}
          className={`p-1.5 rounded-lg border transition-all flex items-center gap-1 ${
            threeDConfig.enabled
              ? 'border-editor-accent/40 bg-editor-accent/15 text-editor-accent'
              : 'border-editor-border bg-editor-hover/30 text-editor-muted'
          }`}
          title="Toggle 3D WebGL Background Scene"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden md:inline text-[10px]">3D</span>
        </button>

        {/* Sound Toggle */}
        <button
          onClick={() => {
            audioEngine.playKeyPress();
            onToggleSound();
          }}
          className="p-1.5 rounded-lg border border-editor-border bg-editor-hover/30 hover:bg-editor-hover text-editor-muted hover:text-editor-fg transition-all"
          title={soundMuted ? "Unmute UI Audio" : "Mute UI Audio"}
        >
          {soundMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
        </button>

        {/* Theme Selector */}
        <div className="relative group">
          <button
            className="p-1.5 rounded-lg border border-editor-border bg-editor-hover/30 hover:bg-editor-hover text-editor-muted hover:text-editor-fg transition-all flex items-center gap-1"
            title="Change Theme"
          >
            <Palette className="w-3.5 h-3.5 text-purple-400" />
          </button>

          <div className="absolute right-0 top-full mt-1 w-44 rounded-xl border border-editor-border bg-editor-cardBg/95 backdrop-blur-md shadow-2xl p-1.5 hidden group-hover:block z-50 animate-fade-in">
            <div className="text-[10px] uppercase font-bold text-editor-muted px-2 py-1 border-b border-editor-border/60">
              IDE Themes
            </div>
            {themeList.map((t) => (
              <button
                key={t.name}
                onClick={() => {
                  audioEngine.playKeyPress();
                  onThemeChange(t.name);
                }}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between transition-colors ${
                  theme === t.name ? 'bg-editor-accent/20 text-editor-accent font-semibold' : 'text-editor-fg hover:bg-editor-hover'
                }`}
              >
                <span>{t.label}</span>
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: t.color }} />
              </button>
            ))}
          </div>
        </div>

        {/* Toggle Terminal */}
        <button
          onClick={onToggleTerminal}
          className="p-1.5 rounded-lg border border-editor-border bg-editor-hover/30 hover:bg-editor-hover text-editor-muted hover:text-editor-fg transition-all"
          title="Toggle Terminal Panel"
        >
          <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
        </button>

        {/* Fullscreen */}
        <button
          onClick={handleFullscreen}
          className="p-1.5 rounded-lg border border-editor-border bg-editor-hover/30 hover:bg-editor-hover text-editor-muted hover:text-editor-fg transition-all"
          title="Toggle Fullscreen"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
};
