import { motion, AnimatePresence } from 'framer-motion';
import { copy } from '../copy';
import type { FilterSettings, Priority } from '../types';

interface FilterBarProps {
  filterSettings: FilterSettings;
  onFilterChange: (f: FilterSettings) => void;
  taskCount: { total: number; done: number };
}

const VIEWS = ['all', 'active', 'completed'] as const;
const PRIORITIES = ['all', 'low', 'medium', 'high'] as const;

const priorityDots: Record<string, string> = {
  low: 'bg-emerald-400',
  medium: 'bg-amber-400',
  high: 'bg-red-400',
};

export function FilterBar({ filterSettings, onFilterChange, taskCount }: FilterBarProps) {
  const setView = (view: FilterSettings['view']) =>
    onFilterChange({ ...filterSettings, view });
  const setPriority = (priority: FilterSettings['priority']) =>
    onFilterChange({ ...filterSettings, priority });

  const isFiltered = filterSettings.view !== 'all' || filterSettings.priority !== 'all';

  return (
    <div className="flex flex-col gap-3">
      {/* Stats + clear */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-white/40">
          {copy.dashboard.completedCount(taskCount.done, taskCount.total)}
        </p>
        <AnimatePresence>
          {isFiltered && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={() => onFilterChange({ view: 'all', priority: 'all' })}
              className="text-xs text-brand-400 hover:text-brand-300 transition-colors"
            >
              {copy.tasks.clearFilters}
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* View pills */}
      <div className="flex items-center gap-1 p-1 bg-white/04 rounded-xl overflow-x-auto">
        {VIEWS.map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 ${
              filterSettings.view === v
                ? 'bg-white/10 text-white shadow-sm'
                : 'text-white/40 hover:text-white/70'
            }`}
          >
            {copy.tasks.filters[v]}
          </button>
        ))}
      </div>

      {/* Priority pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {PRIORITIES.map((p) => (
          <button
            key={p}
            onClick={() => setPriority(p as Priority | 'all')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border transition-all duration-200 ${
              filterSettings.priority === p
                ? 'bg-white/12 border-white/20 text-white'
                : 'border-white/08 text-white/40 hover:text-white/70 hover:border-white/15'
            }`}
          >
            {p !== 'all' && (
              <span className={`w-1.5 h-1.5 rounded-full ${priorityDots[p]}`} />
            )}
            {p === 'all' ? 'All priorities' : copy.tasks.priorities[p as Priority]}
          </button>
        ))}
      </div>
    </div>
  );
}
