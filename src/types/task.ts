export type Priority = "low" | "medium" | "high";

export interface Task {
  id: number;
  userId: number;
  title: string;
  description: string;
  priority: Priority;
}

// What the form collects: a task without the id and userId (the app adds those)
export type TaskInput = Omit<Task, "id" | "userId">;
