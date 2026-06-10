import { ExternalLink } from 'lucide-react';

const categoryColors = {
  Documentation: 'bg-blue-500/20 text-blue-300',
  Course: 'bg-purple-500/20 text-purple-300',
  Workshop: 'bg-green-500/20 text-green-300',
  Blog: 'bg-amber-500/20 text-amber-300',
  Official: 'bg-orange-500/20 text-orange-300',
  'Practice Exam': 'bg-red-500/20 text-red-300',
  'Study Guide': 'bg-cyan-500/20 text-cyan-300',
  Tools: 'bg-emerald-500/20 text-emerald-300',
  Guide: 'bg-indigo-500/20 text-indigo-300',
  Community: 'bg-pink-500/20 text-pink-300',
};

export function ResourceCard({ resource }) {
  const colorClass = categoryColors[resource.category] || 'bg-gray-500/20 text-gray-300';

  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-start gap-3 p-4 rounded-lg bg-aws-dark/50 border border-gray-700/50 hover:border-aws-orange/50 transition-all group"
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-medium text-white group-hover:text-aws-orange transition-colors">
            {resource.name}
          </span>
          <ExternalLink size={12} className="text-gray-500 group-hover:text-aws-orange flex-shrink-0" />
        </div>
        <p className="text-xs text-gray-400 mb-2">{resource.description}</p>
        <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${colorClass}`}>
          {resource.category}
        </span>
      </div>
    </a>
  );
}
