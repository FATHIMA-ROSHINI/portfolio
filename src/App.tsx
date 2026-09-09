import { useState, useEffect } from 'react';
import type { 
  ThemeName, 
  ViewMode, 
  ActiveSidebarTab, 
  FileItem, 
  Project, 
  TerminalLog, 
  ThreeDConfig 
} from './types/portfolio';
import { INITIAL_FILES, PROJECTS, PERSONAL_INFO } from './data/portfolioData';
import { Background3D } from './components/Background3D';
import { HeaderBar } from './components/HeaderBar';
import { ActivityBar } from './components/ActivityBar';
import { FileExplorer } from './components/FileExplorer';
import { EditorTabs } from './components/EditorTabs';
import { CodeViewer } from './components/CodeViewer';
import { TerminalPanel } from './components/TerminalPanel';
import { StatusBar } from './components/StatusBar';
import { ProjectModal } from './components/ProjectModal';
import { CommandPaletteModal } from './components/CommandPaletteModal';

// Rendered Views
import { OverviewView } from './components/RenderedViews/OverviewView';
import { AboutView } from './components/RenderedViews/AboutView';
import { SkillsView } from './components/RenderedViews/SkillsView';
import { ProjectsView } from './components/RenderedViews/ProjectsView';
import { ExperienceView } from './components/RenderedViews/ExperienceView';
import { CertificatesView } from './components/RenderedViews/CertificatesView';
import { ContactView } from './components/RenderedViews/ContactView';
import { TerminalView } from './components/RenderedViews/TerminalView';

import { audioEngine } from './utils/audio';
import confetti from 'canvas-confetti';

export function App() {
  // Theme & 3D Config
  const [theme, setTheme] = useState<ThemeName>('vscode-dark');
  const [soundMuted, setSoundMuted] = useState(false);
  const [threeDConfig, setThreeDConfig] = useState<ThreeDConfig>({
    enabled: true,
    shape: 'icosahedron',
    speed: 1,
    particleDensity: 'high',
    colorMode: 'theme',
    cameraAnimation: true,
    interactiveMouse: true
  });

  // Editor Layout State
  const [files] = useState<FileItem[]>(INITIAL_FILES);
  const [openFileIds, setOpenFileIds] = useState<string[]>(['overview', 'aboutme', 'projects', 'skills']);
  const [activeFileId, setActiveFileId] = useState<string>('overview');
  const [viewMode, setViewMode] = useState<ViewMode>('rendered');

  // Sidebar & Bottom Panel
  const [activeSidebarTab, setActiveSidebarTab] = useState<ActiveSidebarTab>('explorer');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [isTerminalOpen, setIsTerminalOpen] = useState<boolean>(false);

  // Modals & Project detail
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);

  // Terminal Logs
  const [terminalLogs, setTerminalLogs] = useState<TerminalLog[]>([
    {
      id: 'init-1',
      type: 'system',
      content: 'Fathima Roshini Editor Engine v3.4.0 Initialized.',
      timestamp: new Date().toLocaleTimeString()
    },
    {
      id: 'init-2',
      type: 'success',
      content: 'Three.js 3D WebGL background initialized. Type "help" in shell for commands.',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);

  // Sync theme to root html element attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // File Handlers
  const handleOpenFile = (fileId: string) => {
    if (!openFileIds.includes(fileId)) {
      setOpenFileIds(prev => [...prev, fileId]);
    }
    setActiveFileId(fileId);
  };

  const handleCloseTab = (fileId: string) => {
    if (openFileIds.length <= 1) return; // Keep at least 1 tab open
    const newOpen = openFileIds.filter(id => id !== fileId);
    setOpenFileIds(newOpen);
    if (activeFileId === fileId) {
      setActiveFileId(newOpen[newOpen.length - 1]);
    }
  };

  const activeFile = files.find(f => f.id === activeFileId) || files[0];
  const openFiles = files.filter(f => openFileIds.includes(f.id));

  // Shell Command Processor
  const handleExecuteCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    const parts = trimmed.split(' ');
    const mainCmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ').toLowerCase();

    // Log input command
    const newLogs: TerminalLog[] = [
      ...terminalLogs,
      {
        id: `cmd-${Date.now()}`,
        type: 'input',
        content: trimmed,
        timestamp: new Date().toLocaleTimeString()
      }
    ];

    let outputText = '';
    let logType: TerminalLog['type'] = 'output';

    switch (mainCmd) {
      case 'help':
        outputText = `Available Portfolio Commands:
• help           : Show this help command list
• ls             : List all files in portfolio workspace
• cat <filename> : Open and view file content (e.g., cat AboutMe.ts)
• clear          : Clear terminal history
• about          : View summary bio for Fathima Roshini
• skills         : Print core technical skill proficiencies
• projects       : List featured software engineering projects
• contact        : Print contact info & links
• theme <name>   : Switch theme (vscode-dark, cyber-neon, dracula, synthwave, obsidian-gold)
• 3d toggle      : Toggle 3D WebGL background scene ON/OFF
• 3d shape <type>: Change 3D geometry shape (icosahedron, torusKnot, crystalGrid, constellation, globe)
• sudo hire      : Trigger high-priority recruitment protocol 🎉
• matrix         : Enter matrix digital stream mode
• date           : Show current local time
• whoami         : Display active session user profile`;
        break;

      case 'ls':
        outputText = files.map(f => `📄 ${f.name.padEnd(20)} [${f.description}]`).join('\n');
        break;

      case 'cat':
        if (!arg) {
          outputText = 'Usage: cat <filename> (e.g. cat AboutMe.ts)';
          logType = 'error';
        } else {
          const matched = files.find(f => f.name.toLowerCase() === arg || f.id.toLowerCase() === arg);
          if (matched) {
            handleOpenFile(matched.id);
            outputText = `Opened tab [${matched.name}]. File preview rendered.`;
            logType = 'success';
          } else {
            outputText = `Error: File "${arg}" not found. Type "ls" to list files.`;
            logType = 'error';
          }
        }
        break;

      case 'clear':
        setTerminalLogs([]);
        return;

      case 'about':
        handleOpenFile('aboutme');
        outputText = `${PERSONAL_INFO.name} — ${PERSONAL_INFO.title}\n${PERSONAL_INFO.bio}\nLocation: ${PERSONAL_INFO.location}`;
        break;

      case 'skills':
        handleOpenFile('skills');
        outputText = `Skills overview loaded. React, Next.js, TypeScript, Three.js, Node.js, Python, PostgreSQL, REST APIs.`;
        break;

      case 'projects':
        handleOpenFile('projects');
        outputText = PROJECTS.map(p => `• [${p.title}] — ${p.description}`).join('\n');
        break;

      case 'contact':
        handleOpenFile('contact');
        outputText = `Email: ${PERSONAL_INFO.email}\nGitHub: ${PERSONAL_INFO.github}\nLinkedIn: ${PERSONAL_INFO.linkedin}`;
        break;

      case 'theme':
        if (['vscode-dark', 'cyber-neon', 'one-dark', 'dracula', 'synthwave', 'obsidian-gold'].includes(arg)) {
          setTheme(arg as ThemeName);
          outputText = `Theme switched to "${arg}".`;
          logType = 'success';
        } else {
          outputText = `Invalid theme. Available: vscode-dark, cyber-neon, one-dark, dracula, synthwave, obsidian-gold.`;
          logType = 'error';
        }
        break;

      case '3d':
        if (arg === 'toggle') {
          setThreeDConfig(prev => ({ ...prev, enabled: !prev.enabled }));
          outputText = `3D Background toggled.`;
          logType = 'success';
        } else if (arg.startsWith('shape ')) {
          const s = arg.replace('shape ', '');
          if (['icosahedron', 'torusKnot', 'crystalGrid', 'particleConstellation', 'wireframeGlobe'].includes(s)) {
            setThreeDConfig(prev => ({ ...prev, shape: s as ThreeDConfig['shape'] }));
            outputText = `3D geometry shape set to "${s}".`;
            logType = 'success';
          } else {
            outputText = `Available shapes: icosahedron, torusKnot, crystalGrid, particleConstellation, wireframeGlobe`;
            logType = 'error';
          }
        } else {
          outputText = `Usage: 3d toggle | 3d shape <shape_name>`;
        }
        break;

      case 'sudo':
        if (arg === 'hire') {
          audioEngine.playSuccess();
          confetti({
            particleCount: 150,
            spread: 90,
            origin: { y: 0.5 }
          });
          outputText = `🎉 RECRUITMENT PROTOCOL ENGAGED!
Fathima Roshini status set to [HIRED]!
Sending direct notification to ${PERSONAL_INFO.email}... Thank you for your consideration!`;
          logType = 'success';
        } else {
          outputText = `Permission denied: sudo ${arg}. Try "sudo hire".`;
          logType = 'error';
        }
        break;

      case 'matrix':
        outputText = `01000110 01000001 01010100 01001000 01001001 01001101 01000001\n01010010 01001111 01010011 01001000 01001001 01001110 01001001\nMatrix rain simulation active. Decoding quantum developer interface...`;
        logType = 'system';
        break;

      case 'date':
        outputText = new Date().toString();
        break;

      case 'whoami':
        outputText = `User: Guest Visitor (@portfolio-guest)\nPermissions: Read, Execute, Interactive Explorer`;
        break;

      default:
        outputText = `Command not recognized: "${trimmed}". Type "help" for available commands.`;
        logType = 'error';
        break;
    }

    setTerminalLogs([
      ...newLogs,
      {
        id: `out-${Date.now()}`,
        type: logType,
        content: outputText,
        timestamp: new Date().toLocaleTimeString()
      }
    ]);
  };

  // Helper to render appropriate tab content
  const renderTabContent = (fileId: string) => {
    switch (fileId) {
      case 'overview':
        return <OverviewView onOpenFile={handleOpenFile} onExecuteCommand={handleExecuteCommand} />;
      case 'aboutme':
        return <AboutView />;
      case 'skills':
        return <SkillsView />;
      case 'projects':
        return <ProjectsView onSelectProject={setSelectedProject} />;
      case 'experience':
        return <ExperienceView />;
      case 'certificates':
        return <CertificatesView />;
      case 'contact':
        return <ContactView />;
      case 'terminal':
        return <TerminalView logs={terminalLogs} onExecuteCommand={handleExecuteCommand} onClearLogs={() => setTerminalLogs([])} />;
      default:
        return <OverviewView onOpenFile={handleOpenFile} onExecuteCommand={handleExecuteCommand} />;
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden flex flex-col bg-editor-bg text-editor-fg font-body">
      {/* 3D WebGL Background Canvas */}
      <Background3D theme={theme} config={threeDConfig} />

      {/* Top IDE Header Bar */}
      <HeaderBar
        currentFilePath={activeFile.path}
        theme={theme}
        onThemeChange={setTheme}
        soundMuted={soundMuted}
        onToggleSound={() => {
          const next = !soundMuted;
          setSoundMuted(next);
          audioEngine.setMuted(next);
        }}
        threeDConfig={threeDConfig}
        onToggle3D={() => setThreeDConfig(prev => ({ ...prev, enabled: !prev.enabled }))}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onToggleTerminal={() => setIsTerminalOpen(!isTerminalOpen)}
      />

      {/* Main Workspace Row */}
      <div className="flex-1 flex overflow-hidden relative z-10">
        {/* Left Activity Icon Bar */}
        <ActivityBar
          activeTab={activeSidebarTab}
          onTabChange={(tab) => {
            if (activeSidebarTab === tab && isSidebarOpen) {
              setIsSidebarOpen(false);
            } else {
              setActiveSidebarTab(tab);
              setIsSidebarOpen(true);
            }
          }}
          onOpenFile={handleOpenFile}
          onToggleTerminal={() => setIsTerminalOpen(!isTerminalOpen)}
        />

        {/* Collapsible File Explorer Sidebar */}
        <FileExplorer
          files={files}
          activeFileId={activeFileId}
          onOpenFile={handleOpenFile}
          isOpen={isSidebarOpen && activeSidebarTab === 'explorer'}
        />

        {/* Main Editor Center Workspace */}
        <main className="flex-1 flex flex-col overflow-hidden bg-editor-bg/80 backdrop-blur-sm relative">
          {/* File Tabs Bar */}
          <EditorTabs
            openFiles={openFiles}
            activeFileId={activeFileId}
            onSelectTab={setActiveFileId}
            onCloseTab={handleCloseTab}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />

          {/* Main View Area */}
          <div className="flex-1 overflow-y-auto relative">
            {viewMode === 'rendered' && renderTabContent(activeFile.id)}

            {viewMode === 'code' && (
              <CodeViewer code={activeFile.rawCode} filename={activeFile.name} />
            )}

            {viewMode === 'split' && (
              <div className="h-full grid lg:grid-cols-2 divide-x divide-editor-border/80 overflow-hidden">
                <div className="h-full overflow-y-auto">
                  <CodeViewer code={activeFile.rawCode} filename={activeFile.name} />
                </div>
                <div className="h-full overflow-y-auto">
                  {renderTabContent(activeFile.id)}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Bottom Collapsible Terminal Shell */}
      <TerminalPanel
        logs={terminalLogs}
        onExecuteCommand={handleExecuteCommand}
        onClearLogs={() => setTerminalLogs([])}
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        theme={theme}
        onThemeChange={setTheme}
        threeDConfig={threeDConfig}
        onThreeDConfigChange={(part) => setThreeDConfig(prev => ({ ...prev, ...part }))}
      />

      {/* IDE Bottom Status Bar */}
      <StatusBar
        activeFile={activeFile}
        soundMuted={soundMuted}
        onToggleTerminal={() => setIsTerminalOpen(!isTerminalOpen)}
      />

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        files={files}
        onOpenFile={handleOpenFile}
        onExecuteCommand={handleExecuteCommand}
        onThemeChange={setTheme}
      />
    </div>
  );
}

export default App;
