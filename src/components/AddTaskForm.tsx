import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { copy } from '../copy';
import type { NewTask, Priority } from '../types';

const PRIORITIES: Priority[] = ['low', 'medium', 'high'];

const priorityColors: Record<Priority, string> = {
  low: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/30',
  medium: 'bg-amber-500/20 text-amber-300 border-amber-500/30 hover:bg-amber-500/30',
  high: 'bg-red-500/20 text-red-300 border-red-500/30 hover:bg-red-500/30',
};

const activePriorityColors: Record<Priority, string> = {
  low: 'bg-emerald-500/40 text-emerald-200 border-emerald-400/60',
  medium: 'bg-amber-500/40 text-amber-200 border-amber-400/60',
  high: 'bg-red-500/40 text-red-200 border-red-400/60',
};

interface AddTaskFormProps {
  onAdd: (task: NewTask) => Promise<void>;
}

export function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    try {
      await onAdd({
        title: title.trim(),
        priority,
        due_date: dueDate ? new Date(dueDate).toISOString() : null,
      });
      setTitle('');
      setDueDate('');
      toast.success(copy.tasks.toasts.added);
    } catch {
      toast.error(copy.tasks.toasts.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-5 space-y-4"
    >
      {/* Title Input */}
      <div className="flex gap-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={copy.tasks.addPlaceholder}
          className="input flex-1"
          disabled={loading}
        />
        <motion.button
          type="submit"
          disabled={loading || !title.trim()}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-primary shrink-0"
        >
          {loading ? (
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          )}
          <span className="hidden sm:inline">{loading ? copy.tasks.addButtonLoading : copy.tasks.addButton}</span>
        </motion.button>
      </div>

      {/* Options Row */}
      <div className="flex flex-wrap gap-3 items-center">
        {/* Priority */}
        <div className="flex items-center gap-1.5">
          {PRIORITIES.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriority(p)}
              className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all duration-150 capitalize ${
                priority === p ? activePriorityColors[p] : priorityColors[p]
              }`}
            >
              {copy.tasks.priorities[p]}
            </button>
          ))}
        </div>

        {/* Due date */}
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="input !py-1.5 !px-3 text-xs w-auto"
          min={new Date().toISOString().split('T')[0]}
        />
      </div>
    </motion.form>
  );
}
