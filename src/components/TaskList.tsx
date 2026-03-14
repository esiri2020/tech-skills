import { AnimatePresence, motion } from 'framer-motion';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import { TaskItem } from './TaskItem';
import { copy } from '../copy';
import type { Task, FilterSettings } from '../types';

interface TaskListProps {
  tasks: Task[];
  filterSettings: FilterSettings;
  onToggle: (id: string, current: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onReorder: (tasks: Task[]) => Promise<void>;
}

export function TaskList({ tasks, filterSettings, onToggle, onDelete, onReorder }: TaskListProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = tasks.findIndex((t) => t.id === active.id);
    const newIndex = tasks.findIndex((t) => t.id === over.id);
    const reordered = arrayMove(tasks, oldIndex, newIndex).map((t, idx) => ({
      ...t,
      position: idx,
    }));
    await onReorder(reordered);
  };

  const emptyMessage =
    filterSettings.view === 'active'
      ? copy.tasks.empty.active
      : filterSettings.view === 'completed'
      ? copy.tasks.empty.completed
      : filterSettings.priority !== 'all'
      ? copy.tasks.empty.filtered
      : copy.tasks.empty.all;

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-2">
          <AnimatePresence mode="popLayout">
            {tasks.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-16 text-center"
              >
                <div className="text-4xl mb-4">✦</div>
                <p className="text-white/30 text-sm max-w-xs mx-auto">{emptyMessage}</p>
              </motion.div>
            ) : (
              tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={onToggle}
                  onDelete={onDelete}
                />
              ))
            )}
          </AnimatePresence>
        </div>
      </SortableContext>
    </DndContext>
  );
}
