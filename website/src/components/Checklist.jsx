import { CheckCircle2, Circle } from 'lucide-react';

export function Checklist({ items, isCompleted, toggleItem }) {
  if (!items || items.length === 0) return null;

  const completedCount = items.filter((item) => isCompleted(item.id)).length;
  const percentage = Math.round((completedCount / items.length) * 100);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Milestone Checklist</h3>
        <span className="text-sm text-gray-400">
          {completedCount}/{items.length} completed
        </span>
      </div>
      <div className="h-2 bg-gray-700 rounded-full mb-6 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${percentage}%`,
            backgroundColor: percentage === 100 ? '#10b981' : '#FF9900',
          }}
        />
      </div>
      <div className="space-y-2">
        {items.map((item) => {
          const done = isCompleted(item.id);
          return (
            <button
              key={item.id}
              onClick={() => toggleItem(item.id)}
              className={`w-full flex items-start gap-3 p-3 rounded-lg text-left transition-all
                ${done
                  ? 'bg-green-500/10 border border-green-500/20'
                  : 'bg-aws-dark/50 border border-gray-700/50 hover:border-gray-600'
                }`}
            >
              {done ? (
                <CheckCircle2 size={20} className="text-green-400 flex-shrink-0 mt-0.5" />
              ) : (
                <Circle size={20} className="text-gray-500 flex-shrink-0 mt-0.5" />
              )}
              <span
                className={`text-sm leading-relaxed ${
                  done ? 'text-gray-400 line-through' : 'text-gray-200'
                }`}
              >
                {item.text}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
