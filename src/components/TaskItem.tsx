import { motion } from 'framer-motion';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { format, isToday, isTomorrow, isPast } from 'date-fns';
import { copy } from '../copy';
import type { Task } from '../types';

const priorityBadge: Record<Task['priority'], string> = {
  low: 'badge-low',
  medium: 'badge-medium',
  high: 'badge-high',
};

interface TaskItemProps {
  task: Task;
  onToggle: (id: string, current: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

function formatDueDate(dateStr: string): { label: string; urgent: boolean } {
  const d = new Date(dateStr);
  if (isToday(d)) return { label: 'Today', urgent: true };
  if (isTomorrow(d)) return { label: 'Tomorrow', urgent: false };
  if (isPast(d)) return { label: `Overdue · ${format(d, 'MMM d')}`, urgent: true };
  return { label: format(d, 'MMM d'), urgent: false };
}

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  const due = task.due_date ? formatDueDate(task.due_date) : null;

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className={`group glass rounded-xl px-4 py-3.5 flex items-center gap-3 hover:bg-white/07 transition-all duration-200 ${
        task.is_completed ? 'opacity-60' : ''
      }`}
    >
      {/* Drag handle */}
      <button
        {...attributes}
        {...listeners}
        className="shrink-0 text-white/20 hover:text-white/50 cursor-grab active:cursor-grabbing touch-none p-0.5 -ml-1"
        aria-label="Drag to reorder"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M7 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm6 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM7 8a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm6 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm-6 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm6 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" />
        </svg>
      </button>

      {/* Checkbox */}
      <button
        onClick={() => onToggle(task.id, task.is_completed)}
        aria-label={task.is_completed ? copy.tasks.markIncomplete : copy.tasks.markComplete}
        className="shrink-0"
      >
        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
          task.is_completed
            ? 'bg-brand-500 border-brand-500'
            : 'border-white/25 hover:border-brand-400'
        }`}>
          {task.is_completed && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          )}
        </div>
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium truncate leading-snug ${
          task.is_completed ? 'line-through text-white/40' : 'text-white'
        }`}>
          {task.title}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <span className={priorityBadge[task.priority]}>{copy.tasks.priorities[task.priority]}</span>
          {due && (
            <span className={`text-xs ${due.urgent ? 'text-red-400' : 'text-white/35'}`}>
              {due.label}
            </span>
          )}
        </div>
      </div>

      {/* Delete */}
      <button
        onClick={() => onDelete(task.id)}
        aria-label={copy.tasks.deleteButton}
        className="shrink-0 p-1.5 rounded-lg text-white/20 hover:text-red-400 hover:bg-red-400/10 opacity-0 group-hover:opacity-100 transition-all duration-200"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
        </svg>
      </button>
    </motion.div>
  );
}
