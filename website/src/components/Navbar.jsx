import { Menu, RotateCcw } from 'lucide-react';

export function Navbar({ overallProgress, onMenuClick, onReset }) {
  return (
    <header className="sticky top-0 z-30 bg-aws-darkest/90 backdrop-blur-sm border-b border-gray-700/50">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-1.5 rounded-lg hover:bg-gray-700/50 text-gray-400"
          >
            <Menu size={20} />
          </button>
          <div className="hidden sm:flex items-center gap-3">
            <span className="text-sm text-gray-400">Overall Progress</span>
            <div className="w-48 h-2 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-aws-orange transition-all duration-500"
                style={{ width: `${overallProgress.percentage}%` }}
              />
            </div>
            <span className="text-sm font-medium text-aws-orange">
              {overallProgress.percentage}%
            </span>
            <span className="text-xs text-gray-500">
              ({overallProgress.completed}/{overallProgress.total})
            </span>
          </div>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-gray-400 hover:text-white hover:bg-gray-700/50 transition-colors"
          title="Reset all progress"
        >
          <RotateCcw size={12} />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>
    </header>
  );
}
