import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { copy } from '../copy';
import { useTasks } from '../hooks/useTasks';
import { AddTaskForm } from './AddTaskForm';
import { FilterBar } from './FilterBar';
import { TaskList } from './TaskList';
import type { AuthUser } from '../types';

interface TaskDashboardProps {
  user: AuthUser;
  onSignOut: () => Promise<void>;
}

export function TaskDashboard({ user, onSignOut }: TaskDashboardProps) {
  const {
    tasks,
    allTasks,
    loading,
    addTask,
    toggleTask,
    deleteTask,
    updatePosition,
    filterSettings,
    setFilterSettings,
  } = useTasks(user.id);

  const handleToggle = async (id: string, current: boolean) => {
    try {
      await toggleTask(id, current);
      toast.success(current ? copy.tasks.toasts.uncompleted : copy.tasks.toasts.completed);
    } catch {
      toast.error(copy.tasks.toasts.error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTask(id);
      toast.success(copy.tasks.toasts.deleted);
    } catch {
      toast.error(copy.tasks.toasts.error);
    }
  };

  const handleSignOut = async () => {
    try {
      await onSignOut();
    } catch {
      toast.error(copy.tasks.toasts.error);
    }
  };

  const doneCount = allTasks.filter((t) => t.is_completed).length;
  const firstName = user.email.split('@')[0];

  // Progress percentage
  const progress = allTasks.length > 0 ? (doneCount / allTasks.length) * 100 : 0;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-20 glass border-b border-white/08">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-md shadow-brand-500/30">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <span className="font-semibold tracking-tight">{copy.app.name}</span>
          </div>

          {/* User + sign out */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-brand-500/20 border border-brand-500/30 flex items-center justify-center">
                <span className="text-xs font-semibold text-brand-300">
                  {firstName[0].toUpperCase()}
                </span>
              </div>
              <span className="text-xs text-white/40 max-w-[120px] truncate">{user.email}</span>
            </div>
            <button onClick={handleSignOut} className="btn-ghost text-xs py-1.5 px-3">
              {copy.dashboard.signOutButton}
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <h1 className="text-2xl font-bold tracking-tight">
            {copy.dashboard.greeting(firstName)}
          </h1>

          {/* Progress bar */}
          {allTasks.length > 0 && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-white/40">
                <span>{copy.dashboard.completedCount(doneCount, allTasks.length)}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-1.5 bg-white/08 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-brand-400 to-brand-600 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
              </div>
            </div>
          )}
        </motion.div>

        {/* Add task */}
        <AddTaskForm onAdd={addTask} />

        {/* Filters */}
        <FilterBar
          filterSettings={filterSettings}
          onFilterChange={setFilterSettings}
          taskCount={{ total: allTasks.length, done: doneCount }}
        />

        {/* Task list */}
        {loading ? (
          <div className="py-16 flex justify-center">
            <svg className="w-6 h-6 text-brand-400 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
          </div>
        ) : (
          <TaskList
            tasks={tasks}
            filterSettings={filterSettings}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onReorder={updatePosition}
          />
        )}
      </main>
    </div>
  );
}
