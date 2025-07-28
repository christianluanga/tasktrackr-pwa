import React from "react";
import { Task } from "../types/Task";

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onEdit,
  onDelete,
  onToggle,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-white p-4 rounded-lg shadow-sm mb-3 border border-gray-200">
      <div className="flex-1">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
          />
          <h3
            className={`text-lg font-semibold ${
              task.completed ? "text-gray-400 line-through" : "text-gray-800"
            }`}
          >
            {task.title}
          </h3>
        </div>
        <p
          className={`text-sm ${
            task.completed ? "text-gray-400" : "text-gray-500"
          }`}
        >
          {task.description}
        </p>
        <p className="text-xs text-gray-400 mt-1">
          {task.completed ? "✅ Completed" : "🕒 In Progress"}
        </p>
      </div>
      <div className="flex gap-4 mt-3 sm:mt-0 sm:ml-4">
        <button
          onClick={() => onEdit(task)}
          className="text-sm text-blue-500 hover:underline cursor-pointer"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="text-sm text-red-500 hover:underline cursor-pointer"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
