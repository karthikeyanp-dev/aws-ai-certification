import { useOutletContext, Link } from 'react-router-dom';
import { ProgressRing } from '../components/ProgressRing';
import { ProgressBar } from '../components/ProgressBar';
import { phases, examDomains, certificationInfo, holyTrinity } from '../data/roadmap';
import modules from '../data/modules';
import { BookOpen, Clock, Target, Award, ChevronRight } from 'lucide-react';

export function Dashboard() {
  const { progress } = useOutletContext();
  const overall = progress.getOverallProgress();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">
          AWS Certified Generative AI Developer
        </h1>
        <p className="text-gray-400">
          {certificationInfo.code} — {certificationInfo.name}
        </p>
        <div className="flex flex-wrap gap-4 mt-4">
          <span className="flex items-center gap-1.5 text-xs text-gray-400 bg-aws-dark/50 px-3 py-1.5 rounded-full">
            <Clock size={12} /> {certificationInfo.totalWeeks} weeks
          </span>
          <span className="flex items-center gap-1.5 text-xs text-gray-400 bg-aws-dark/50 px-3 py-1.5 rounded-full">
            <BookOpen size={12} /> {certificationInfo.totalHours} hours
          </span>
          <span className="flex items-center gap-1.5 text-xs text-gray-400 bg-aws-dark/50 px-3 py-1.5 rounded-full">
            <Target size={12} /> {certificationInfo.passingScore} passing
          </span>
          <span className="flex items-center gap-1.5 text-xs text-gray-400 bg-aws-dark/50 px-3 py-1.5 rounded-full">
            <Award size={12} /> {certificationInfo.cost}
          </span>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="flex flex-col sm:flex-row items-center gap-6 p-6 rounded-xl bg-aws-dark/30 border border-gray-700/50">
        <ProgressRing percentage={overall.percentage} size={140} />
        <div className="flex-1 text-center sm:text-left">
          <h2 className="text-xl font-semibold text-white mb-1">Your Progress</h2>
          <p className="text-gray-400 text-sm mb-3">
            {overall.completed} of {overall.total} milestones completed
          </p>
          <div className="flex flex-wrap gap-2">
            {overall.percentage === 0 && (
              <span className="text-sm text-gray-300">Start your journey — pick a module from the sidebar!</span>
            )}
            {overall.percentage > 0 && overall.percentage < 50 && (
              <span className="text-sm text-aws-orange">Great start! Keep building momentum.</span>
            )}
            {overall.percentage >= 50 && overall.percentage < 100 && (
              <span className="text-sm text-blue-400">Past the halfway mark! You're doing great.</span>
            )}
            {overall.percentage === 100 && (
              <span className="text-sm text-green-400">All milestones complete! You're exam-ready!</span>
            )}
          </div>
        </div>
      </div>

      {/* Phase Cards */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Learning Phases</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase) => {
            const phaseProgress = progress.getPhaseProgress(phase.id);
            const phaseModules = modules.filter((m) => m.phase === phase.id);
            return (
              <div
                key={phase.id}
                className="p-4 rounded-xl bg-aws-dark/30 border border-gray-700/50 hover:border-gray-600/50 transition-colors"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: phase.color }} />
                  <span className="text-xs font-semibold text-gray-400 uppercase">
                    Phase {phase.id}
                  </span>
                  <span className="text-xs text-gray-500 ml-auto">Week {phase.weeks}</span>
                </div>
                <h3 className="text-sm font-semibold text-white mb-1">{phase.name}</h3>
                <p className="text-xs text-gray-400 mb-3">{phase.description}</p>
                <ProgressBar percentage={phaseProgress.percentage} size="sm" color={phase.color} />
                <div className="mt-3 space-y-1">
                  {phaseModules.map((mod) => (
                    <Link
                      key={mod.id}
                      to={`/module/${mod.id}`}
                      className="flex items-center gap-2 text-xs text-gray-400 hover:text-aws-orange transition-colors"
                    >
                      <ChevronRight size={10} />
                      <span className="truncate">{mod.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Exam Domains */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Exam Domains & Weightings</h2>
        <div className="space-y-3">
          {examDomains.map((domain) => (
            <div
              key={domain.id}
              className="flex items-center gap-4 p-3 rounded-lg bg-aws-dark/30 border border-gray-700/50"
            >
              <div className="w-12 text-center">
                <span className="text-lg font-bold text-aws-orange">{domain.weight}%</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-white truncate">
                  Domain {domain.id}: {domain.name}
                </h3>
                <p className="text-xs text-gray-400">{domain.keyServices}</p>
              </div>
              <div className="w-24">
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-aws-orange"
                    style={{ width: `${domain.weight}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Holy Trinity */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-lg font-semibold text-white">The Holy Trinity</h2>
          <span className="text-xs text-gray-400 bg-aws-orange/10 text-aws-orange px-2 py-0.5 rounded-full">
            ~80% of exam content
          </span>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {Object.entries(holyTrinity).map(([key, item]) => (
            <div
              key={key}
              className="p-4 rounded-xl bg-aws-dark/30 border border-aws-orange/20"
            >
              <h3 className="text-sm font-bold text-aws-orange mb-3">{item.name}</h3>
              <ul className="space-y-1.5">
                {item.points.map((point, i) => (
                  <li key={i} className="flex gap-2 text-xs text-gray-300">
                    <span className="text-aws-orange">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Start */}
      <div className="p-6 rounded-xl bg-gradient-to-br from-aws-orange/10 to-transparent border border-aws-orange/20">
        <h2 className="text-lg font-semibold text-white mb-3">Quick Start Guide</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { step: '1', text: 'Start with AWS Prerequisites', module: 'aws-prerequisites' },
            { step: '2', text: 'Learn Bedrock Platform', module: 'genai-fundamentals' },
            { step: '3', text: 'Build a RAG Pipeline', module: 'fm-integration-vector-stores' },
            { step: '4', text: 'Build a Bedrock Agent', module: 'implementation-integration' },
            { step: '5', text: 'Add Safety with Guardrails', module: 'safety-security-governance' },
            { step: '6', text: 'Take Practice Exams', module: 'practice-exams-review' },
          ].map((item) => (
            <Link
              key={item.step}
              to={`/module/${item.module}`}
              className="flex items-center gap-3 p-3 rounded-lg bg-aws-dark/30 hover:bg-aws-dark/50 transition-colors"
            >
              <span className="w-7 h-7 rounded-full bg-aws-orange/20 text-aws-orange text-xs font-bold flex items-center justify-center flex-shrink-0">
                {item.step}
              </span>
              <span className="text-sm text-gray-200">{item.text}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
