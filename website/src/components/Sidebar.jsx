import { NavLink } from 'react-router-dom';
import {
  Home,
  Map,
  BookOpen,
  Layers,
  Cpu,
  Shield,
  Zap,
  ClipboardCheck,
  GraduationCap,
  Server,
  Brain,
  Target,
  ExternalLink,
  X,
} from 'lucide-react';
import modules from '../data/modules';
import { phases } from '../data/roadmap';

const moduleIcons = {
  'aws-prerequisites': Server,
  'genai-fundamentals': Brain,
  'fm-integration-vector-stores': Layers,
  'prompt-engineering-retrieval': Target,
  'implementation-integration': Cpu,
  'agentic-ai-enterprise': Zap,
  'safety-security-governance': Shield,
  'optimization-monitoring': Zap,
  'testing-validation-troubleshooting': ClipboardCheck,
  'practice-exams-review': GraduationCap,
  'exam-day-prep': GraduationCap,
};

export function Sidebar({ getModuleProgress, isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-aws-darker border-r border-gray-700/50 z-50 overflow-y-auto transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 border-b border-gray-700/50">
          <div className="flex items-center justify-between">
            <NavLink to="/" onClick={onClose} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-aws-orange flex items-center justify-center">
                <BookOpen size={16} className="text-white" />
              </div>
              <div>
                <h1 className="text-sm font-bold text-white">AIP-C01</h1>
                <p className="text-xs text-gray-400">Study Platform</p>
              </div>
            </NavLink>
            <button onClick={onClose} className="lg:hidden p-1 text-gray-400 hover:text-white">
              <X size={20} />
            </button>
          </div>
        </div>

        <nav className="p-3 space-y-1">
          <NavLink
            to="/"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive ? 'bg-aws-orange/10 text-aws-orange' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
              }`
            }
          >
            <Home size={16} />
            Dashboard
          </NavLink>
          <NavLink
            to="/roadmap"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive ? 'bg-aws-orange/10 text-aws-orange' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
              }`
            }
          >
            <Map size={16} />
            Roadmap
          </NavLink>
          <NavLink
            to="/resources"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive ? 'bg-aws-orange/10 text-aws-orange' : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
              }`
            }
          >
            <ExternalLink size={16} />
            Resources
          </NavLink>
        </nav>

        <div className="px-3 pb-4">
          {phases.map((phase) => {
            const phaseModules = modules.filter((m) => m.phase === phase.id);
            return (
              <div key={phase.id} className="mb-3">
                <div className="flex items-center gap-2 px-3 py-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: phase.color }} />
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Phase {phase.id} — {phase.name}
                  </span>
                </div>
                {phaseModules.map((mod) => {
                  const Icon = moduleIcons[mod.id] || BookOpen;
                  const progress = getModuleProgress(mod.id);
                  return (
                    <NavLink
                      key={mod.id}
                      to={`/module/${mod.id}`}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-2.5 px-3 py-2 ml-2 rounded-lg text-sm transition-colors ${
                          isActive
                            ? 'bg-aws-orange/10 text-aws-orange'
                            : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'
                        }`
                      }
                    >
                      <Icon size={14} className="flex-shrink-0" />
                      <span className="flex-1 truncate text-xs">{mod.title}</span>
                      {progress.percentage > 0 && (
                        <span
                          className={`text-xs font-medium flex-shrink-0 ${
                            progress.percentage === 100 ? 'text-green-400' : 'text-aws-orange'
                          }`}
                        >
                          {progress.percentage}%
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            );
          })}
        </div>
      </aside>
    </>
  );
}
