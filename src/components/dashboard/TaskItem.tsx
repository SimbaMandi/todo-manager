import type { Priority, Task } from "../../types/task";

const badgeStyles: Record<Priority, string> = {
  low: "bg-green-100 text-green-700",
  medium: "bg-yellow-100 text-yellow-700",
  high: "bg-red-100 text-red-700",
};

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
}

export default function TaskItem({ task, onEdit }: TaskItemProps) {
  return (
    <li className="flex items-start justify-between gap-4 rounded-xl bg-white p-4 shadow">
      <div>
        <div className="flex items-center gap-2">
          <h3 className="font-medium text-gray-800">{task.title}</h3>
          <span className={`rounded-full px-2 py-0.5 text-xs ${badgeStyles[task.priority]}`}>
            {task.priority}
          </span>
        </div>
        {task.description && (
          <p className="mt-1 text-sm text-gray-600">{task.description}</p>
        )}
      </div>
      <button
        onClick={() => onEdit(task)}
        className="rounded-lg border border-indigo-600 px-3 py-1 text-sm text-indigo-600 hover:bg-indigo-50"
      >
        Edit
      </button>
    </li>
  );
}
