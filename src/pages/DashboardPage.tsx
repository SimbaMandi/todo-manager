import { useState } from "react";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import TaskForm from "../components/dashboard/TaskForm";
import TaskList from "../components/dashboard/TaskList";
import { useTasks } from "../hooks/useTasks";
import type { Task, TaskInput } from "../types/task";

export default function DashboardPage() {
  // The hook is called once here, then passed down, so form and list share one copy
  const { tasks, addTask, updateTask } = useTasks();
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleSubmit = (data: TaskInput) => {
    if (editingTask) {
      updateTask(editingTask.id, data);
      setEditingTask(null);
    } else {
      addTask(data);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      <main className="mx-auto max-w-2xl space-y-8 p-6">
        <TaskForm
          key={editingTask?.id ?? "new"}
          editingTask={editingTask}
          onSubmit={handleSubmit}
          onCancelEdit={() => setEditingTask(null)}
        />
        <TaskList tasks={tasks} onEdit={setEditingTask} />
      </main>
    </div>
  );
}
