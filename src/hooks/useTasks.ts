import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import type { Task, NewTask, FilterSettings } from '../types';

/**
 * useTasks — Manages all task data and CRUD operations.
 * Exposes: { tasks, loading, addTask, toggleTask, deleteTask, updatePosition, filterSettings, setFilterSettings }
 */
export function useTasks(userId: string | undefined) {
  const [allTasks, setAllTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterSettings, setFilterSettings] = useState<FilterSettings>({
    view: 'all',
    priority: 'all',
  });

  // Fetch tasks on mount / userId change
  useEffect(() => {
    if (!userId) {
      setAllTasks([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const fetchTasks = async () => {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .eq('user_id', userId)
        .order('position', { ascending: true });

      if (!error && data) {
        setAllTasks(data as Task[]);
      }
      setLoading(false);
    };

    fetchTasks();

    // Real-time subscription
    const channel = supabase
      .channel(`tasks:${userId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'tasks', filter: `user_id=eq.${userId}` },
        () => { fetchTasks(); }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [userId]);

  // Derived filtered task list
  const tasks = allTasks.filter((task) => {
    const viewMatch =
      filterSettings.view === 'all' ||
      (filterSettings.view === 'active' && !task.is_completed) ||
      (filterSettings.view === 'completed' && task.is_completed);

    const priorityMatch =
      filterSettings.priority === 'all' || task.priority === filterSettings.priority;

    return viewMatch && priorityMatch;
  });

  const addTask = useCallback(
    async (newTask: NewTask) => {
      if (!userId) return;
      const maxPosition = allTasks.reduce((max, t) => Math.max(max, t.position), -1);
      const { error } = await supabase.from('tasks').insert({
        ...newTask,
        user_id: userId,
        position: maxPosition + 1,
      });
      if (error) throw error;
    },
    [userId, allTasks]
  );

  const toggleTask = useCallback(async (id: string, current: boolean) => {
    const { error } = await supabase
      .from('tasks')
      .update({ is_completed: !current })
      .eq('id', id);
    if (error) throw error;
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    const { error } = await supabase.from('tasks').delete().eq('id', id);
    if (error) throw error;
  }, []);

  const updatePosition = useCallback(
    async (reorderedTasks: Task[]) => {
      // Optimistic update
      setAllTasks((prev) => {
        const ids = new Set(reorderedTasks.map((t) => t.id));
        const others = prev.filter((t) => !ids.has(t.id));
        return [...reorderedTasks, ...others].sort((a, b) => a.position - b.position);
      });

      // Persist to Supabase
      const updates = reorderedTasks.map((task, idx) => ({
        id: task.id,
        position: idx,
      }));

      for (const update of updates) {
        await supabase.from('tasks').update({ position: update.position }).eq('id', update.id);
      }
    },
    []
  );

  return { tasks, allTasks, loading, addTask, toggleTask, deleteTask, updatePosition, filterSettings, setFilterSettings };
}
