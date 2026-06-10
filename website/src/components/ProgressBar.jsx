export function ProgressBar({ percentage, size = 'md', color = '#FF9900', showLabel = true }) {
  const heights = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };
  const height = heights[size] || heights.md;

  return (
    <div className="flex items-center gap-3 w-full">
      <div className={`flex-1 bg-gray-700 rounded-full overflow-hidden ${height}`}>
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%`, backgroundColor: color }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-medium text-gray-400 min-w-[36px] text-right">
          {percentage}%
        </span>
      )}
    </div>
  );
}
