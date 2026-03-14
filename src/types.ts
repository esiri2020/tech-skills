// ============================================================
// Shared TypeScript types — agreed upon by all agents
// ============================================================

export type Priority = 'low' | 'medium' | 'high';

export type FilterView = 'all' | 'active' | 'completed';

export interface Task {
  id: string;
  user_id: string;
  title: string;
  is_completed: boolean;
  priority: Priority;
  due_date: string | null; // ISO timestamp
  position: number;
  created_at: string;
}

export interface NewTask {
  title: string;
  priority: Priority;
  due_date: string | null;
}

export interface FilterSettings {
  view: FilterView;
  priority: Priority | 'all';
}

export interface AuthUser {
  id: string;
  email: string;
}
