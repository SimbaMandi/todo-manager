export type Priority = "low" | "medium" | "high";

export interface Task {
  id: number;
  userId: number;
  title: string;
  description: string;
  priority: Priority;
}

export type TaskInput = Omit<Task, "id" | "userId">;
