import { useOutletContext, Link } from 'react-router-dom';
import { phases, examDomains, tips, timeCommitment, certificationInfo } from '../data/roadmap';
import modules from '../data/modules';
import { ProgressBar } from '../components/ProgressBar';
import { CheckCircle2, Circle } from 'lucide-react';

export function RoadmapPage() {
  const { progress } = useOutletContext();

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Learning Roadmap</h1>
        <p className="text-gray-400 text-sm">
          A structured {certificationInfo.totalWeeks}-week plan to pass the AIP-C01 exam
        </p>
      </div>

      {/* Time Commitment */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Time Commitment Guide</h2>
        <div className="overflow-x-auto rounded-lg border border-gray-700/50">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-aws-dark/60">
                <th className="px-4 py-3 text-left text-aws-orange font-semibold">Schedule</th>
                <th className="px-4 py-3 text-left text-aws-orange font-semibold">Hours/Day</th>
                <th className="px-4 py-3 text-left text-aws-orange font-semibold">Weekly Total</th>
                <th className="px-4 py-3 text-left text-aws-orange font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody>
              {timeCommitment.map((tc, i) => (
                <tr key={i} className="border-t border-gray-700/50">
                  <td className="px-4 py-3 text-white">{tc.schedule}</td>
                  <td className="px-4 py-3 text-gray-300">{tc.hoursPerDay}</td>
                  <td className="px-4 py-3 text-gray-300">{tc.weeklyTotal}</td>
                  <td className="px-4 py-3 text-gray-400">{tc.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Timeline */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-6">10-Week Timeline</h2>
        <div className="space-y-6">
          {phases.map((phase) => {
            const phaseProgress = progress.getPhaseProgress(phase.id);
            const phaseModules = modules.filter((m) => m.phase === phase.id);
            return (
              <div key={phase.id} className="relative pl-8">
                {/* Timeline line */}
                <div
                  className="absolute left-3 top-0 bottom-0 w-0.5"
                  style={{ backgroundColor: phase.color }}
                />
                <div
                  className="absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ backgroundColor: phase.color }}
                >
                  {phase.id}
                </div>

                <div className="p-4 rounded-xl bg-aws-dark/30 border border-gray-700/50">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-base font-semibold text-white">{phase.name}</h3>
                    <span className="text-xs text-gray-400 bg-gray-700/50 px-2 py-0.5 rounded-full">
                      Week {phase.weeks}
                    </span>
                    <span className="text-xs text-gray-400">
                      {phase.duration}
                    </span>
                    <span className="ml-auto text-sm">
                      <span className={phaseProgress.percentage === 100 ? 'text-green-400' : 'text-aws-orange'}>
                        {phaseProgress.percentage}%
                      </span>
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mb-3">{phase.description}</p>
                  <ProgressBar percentage={phaseProgress.percentage} size="sm" color={phase.color} />

                  <div className="mt-4 space-y-2">
                    {phaseModules.map((mod) => {
                      const modProgress = progress.getModuleProgress(mod.id);
                      const allDone = modProgress.percentage === 100;
                      return (
                        <Link
                          key={mod.id}
                          to={`/module/${mod.id}`}
                          className="flex items-center gap-3 p-2.5 rounded-lg bg-aws-darkest/50 hover:bg-aws-darkest transition-colors"
                        >
                          {allDone ? (
                            <CheckCircle2 size={16} className="text-green-400 flex-shrink-0" />
                          ) : (
                            <Circle size={16} className="text-gray-500 flex-shrink-0" />
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="text-sm text-gray-200">{mod.title}</div>
                            <div className="text-xs text-gray-500">{mod.subtitle}</div>
                          </div>
                          <div className="text-xs text-gray-400 flex-shrink-0">
                            {modProgress.completed}/{modProgress.total}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Exam Domains */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Exam Domains & Weightings</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {examDomains.map((domain) => (
            <div key={domain.id} className="p-4 rounded-xl bg-aws-dark/30 border border-gray-700/50">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl font-bold text-aws-orange">{domain.weight}%</span>
                <span className="text-xs text-gray-400">of exam</span>
              </div>
              <h3 className="text-sm font-medium text-white mb-1">
                Domain {domain.id}
              </h3>
              <p className="text-xs text-gray-400 mb-2">{domain.name}</p>
              <p className="text-xs text-gray-500">{domain.keyServices}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tips for Success */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Tips for Success</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {tips.map((tip, i) => (
            <div key={i} className="p-4 rounded-lg bg-aws-dark/30 border border-gray-700/50">
              <h3 className="text-sm font-semibold text-aws-orange mb-1">{tip.title}</h3>
              <p className="text-xs text-gray-300">{tip.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
