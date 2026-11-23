import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import type { Task, TaskInput } from "../types/task";

const TASKS_KEY = "app_tasks";

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(TASKS_KEY);
    return raw ? (JSON.parse(raw) as Task[]) : [];
  } catch {
    return [];
  }
}

export function useTasks() {
  const { currentUser } = useAuth();
  const [allTasks, setAllTasks] = useState<Task[]>(loadTasks);

  const save = (updated: Task[]) => {
    setAllTasks(updated);
    localStorage.setItem(TASKS_KEY, JSON.stringify(updated));
  };

  // Each user only sees their own tasks
  const tasks = allTasks.filter((t) => t.userId === currentUser?.id);

  const addTask = (data: TaskInput) => {
    if (!currentUser) return;
    save([...allTasks, { id: Date.now(), userId: currentUser.id, ...data }]);
  };

  const updateTask = (id: number, data: TaskInput) => {
    save(allTasks.map((t) => (t.id === id ? { ...t, ...data } : t)));
  };

  return { tasks, addTask, updateTask };
}
