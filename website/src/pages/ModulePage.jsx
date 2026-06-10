import { useState } from 'react';
import { useParams, Link, useOutletContext } from 'react-router-dom';
import { ContentBlock } from '../components/ContentBlock';
import { Checklist } from '../components/Checklist';
import { ResourceCard } from '../components/ResourceCard';
import { ProgressBar } from '../components/ProgressBar';
import { useNotes } from '../hooks/useNotes';
import modules from '../data/modules';
import { phases } from '../data/roadmap';
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  ExternalLink,
  FolderKanban,
  CheckSquare,
  StickyNote,
  Target,
  Clock,
  Layers,
} from 'lucide-react';

const tabs = [
  { id: 'learn', label: 'Learning Content', icon: BookOpen },
  { id: 'resources', label: 'Resources', icon: ExternalLink },
  { id: 'project', label: 'Hands-on Project', icon: FolderKanban },
  { id: 'checklist', label: 'Checklist', icon: CheckSquare },
  { id: 'notes', label: 'Notes', icon: StickyNote },
];

export function ModulePage() {
  const { id } = useParams();
  const { progress } = useOutletContext();
  const { getNote, setNote } = useNotes();
  const [activeTab, setActiveTab] = useState('learn');

  const mod = modules.find((m) => m.id === id);
  const modIndex = modules.findIndex((m) => m.id === id);

  if (!mod) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400">Module not found.</p>
        <Link to="/" className="text-aws-orange hover:underline mt-2 inline-block">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const prevMod = modIndex > 0 ? modules[modIndex - 1] : null;
  const nextMod = modIndex < modules.length - 1 ? modules[modIndex + 1] : null;
  const phase = phases.find((p) => p.id === mod.phase);
  const modProgress = progress.getModuleProgress(mod.id);
  const note = getNote(mod.id);

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <Link to="/" className="hover:text-aws-orange">Dashboard</Link>
        <span>/</span>
        {phase && (
          <>
            <span>Phase {phase.id}: {phase.name}</span>
            <span>/</span>
          </>
        )}
        <span className="text-gray-300">{mod.title}</span>
      </div>

      {/* Header */}
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-2">
          {mod.week && (
            <span className="flex items-center gap-1 text-xs text-gray-400 bg-aws-dark/50 px-2.5 py-1 rounded-full">
              <Clock size={11} /> {mod.week}
            </span>
          )}
          {mod.examDomain && (
            <span className="flex items-center gap-1 text-xs text-gray-400 bg-aws-dark/50 px-2.5 py-1 rounded-full">
              <Target size={11} /> {mod.examDomain}
            </span>
          )}
          {mod.weight && (
            <span className="flex items-center gap-1 text-xs text-aws-orange bg-aws-orange/10 px-2.5 py-1 rounded-full font-medium">
              <Layers size={11} /> {mod.weight}% of exam
            </span>
          )}
        </div>
        <h1 className="text-2xl font-bold text-white">{mod.title}</h1>
        <p className="text-sm text-gray-400 mt-1">{mod.subtitle}</p>
      </div>

      {/* Progress */}
      <div className="p-4 rounded-lg bg-aws-dark/30 border border-gray-700/50">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-300">Module Progress</span>
          <span className="text-sm text-gray-400">{modProgress.completed}/{modProgress.total}</span>
        </div>
        <ProgressBar percentage={modProgress.percentage} color={phase?.color || '#FF9900'} />
      </div>

      {/* Objectives */}
      {mod.objectives && mod.objectives.length > 0 && (
        <div className="p-4 rounded-lg bg-aws-dark/20 border border-gray-700/30">
          <h3 className="text-sm font-semibold text-aws-orange mb-2">Learning Objectives</h3>
          <ul className="space-y-1">
            {mod.objectives.map((obj, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-300">
                <span className="text-aws-orange">→</span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Tabs */}
      <div className="border-b border-gray-700/50">
        <div className="flex gap-1 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-aws-orange text-aws-orange'
                    : 'border-transparent text-gray-400 hover:text-gray-200'
                }`}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'learn' && (
          <div className="space-y-8">
            {mod.sections.map((section, i) => (
              <div key={i}>
                <h2 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded bg-aws-orange/20 text-aws-orange text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  {section.title}
                </h2>
                <ContentBlock content={section.content} />
              </div>
            ))}
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="grid gap-3 sm:grid-cols-2">
            {mod.resources.map((res, i) => (
              <ResourceCard key={i} resource={res} />
            ))}
          </div>
        )}

        {activeTab === 'project' && mod.project && (
          <div className="p-6 rounded-xl bg-aws-dark/30 border border-gray-700/50">
            <h2 className="text-xl font-semibold text-white mb-4">{mod.project.title}</h2>
            <ol className="space-y-3">
              {mod.project.steps.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="w-7 h-7 rounded-full bg-aws-orange/20 text-aws-orange text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-sm text-gray-300 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {activeTab === 'checklist' && (
          <Checklist
            items={mod.checklist}
            isCompleted={progress.isCompleted}
            toggleItem={progress.toggleItem}
          />
        )}

        {activeTab === 'notes' && (
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Personal Notes</h3>
            <textarea
              value={note}
              onChange={(e) => setNote(mod.id, e.target.value)}
              placeholder="Write your notes, observations, and key takeaways here..."
              className="w-full h-80 p-4 bg-aws-dark/50 border border-gray-700/50 rounded-lg text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-aws-orange/50 resize-y font-mono"
            />
            <p className="text-xs text-gray-500 mt-2">Notes are saved automatically to your browser.</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-6 border-t border-gray-700/50">
        {prevMod ? (
          <Link
            to={`/module/${prevMod.id}`}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-aws-dark/30 border border-gray-700/50 text-sm text-gray-300 hover:text-aws-orange hover:border-aws-orange/30 transition-colors"
          >
            <ChevronLeft size={16} />
            <div>
              <div className="text-xs text-gray-500">Previous</div>
              <div>{prevMod.title}</div>
            </div>
          </Link>
        ) : (
          <div />
        )}
        {nextMod ? (
          <Link
            to={`/module/${nextMod.id}`}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-aws-dark/30 border border-gray-700/50 text-sm text-gray-300 hover:text-aws-orange hover:border-aws-orange/30 transition-colors text-right"
          >
            <div>
              <div className="text-xs text-gray-500">Next</div>
              <div>{nextMod.title}</div>
            </div>
            <ChevronRight size={16} />
          </Link>
        ) : (
          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-aws-orange/20 text-aws-orange text-sm font-medium hover:bg-aws-orange/30 transition-colors"
          >
            Back to Dashboard
          </Link>
        )}
      </div>
    </div>
  );
}
