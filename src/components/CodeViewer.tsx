import React, { useState } from 'react';
import { Copy, Check, Code2 } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface CodeViewerProps {
  code: string;
  filename: string;
}

export const CodeViewer: React.FC<CodeViewerProps> = ({ code, filename }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    audioEngine.playKeyPress();
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = code.split('\n');

  return (
    <div className="h-full flex flex-col font-mono text-xs text-editor-fg bg-editor-bg/85 overflow-hidden select-text relative">
      {/* Code Viewer Header */}
      <div className="px-4 py-2 bg-editor-headerBg/50 border-b border-editor-border/40 flex items-center justify-between text-editor-muted">
        <span className="flex items-center gap-1.5 text-[11px]">
          <Code2 className="w-3.5 h-3.5 text-editor-accent" /> {filename} ({lines.length} lines)
        </span>
        <button
          onClick={handleCopy}
          className="px-2.5 py-1 rounded-lg border border-editor-border hover:border-editor-accent/40 bg-editor-hover/30 hover:bg-editor-hover text-[11px] text-editor-muted hover:text-editor-fg transition-all flex items-center gap-1"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied!
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" /> Copy Code
            </>
          )}
        </button>
      </div>

      {/* Code Lines Display */}
      <div className="flex-1 overflow-y-auto p-4 space-y-1">
        {lines.map((line, idx) => (
          <div key={idx} className="flex items-start hover:bg-editor-hover/30 px-2 rounded group">
            <span className="w-10 text-right pr-4 text-editor-muted/50 select-none shrink-0 group-hover:text-editor-muted">
              {idx + 1}
            </span>
            <pre className="flex-1 font-mono whitespace-pre-wrap leading-relaxed text-editor-fg">
              {line || ' '}
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
};
