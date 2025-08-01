import {
  useAddTask,
  useDeleteTask,
  useUpdateTask,
  useOnlineStatus,
} from "../../hooks";
import { Task, ID } from "../../types/Task";
import { toaster } from "../Toaster";

export const useTaskHandlers = (
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>
) => {
  const isOnline = useOnlineStatus();
  const { add: addTaskAPI } = useAddTask();
  const { update: updateTaskAPI } = useUpdateTask();
  const { delete: deleteTaskAPI } = useDeleteTask();

  const addTask = async (task: Omit<Task, "id" | "completed">) => {
    const newTask = await addTaskAPI(task.title, task.description);
    setTasks((prev) => [newTask, ...prev]);
  };

  const updateTask = async (task: Task) => {
    const updated = await updateTaskAPI(task);
    if (updated) {
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
    }
    toaster({ task: updated, action: "edit", isOnline });
  };

  const deleteTask = async (task: Task) => {
    const success = await deleteTaskAPI(task.id!);
    if (success) {
      setTasks((prev) => prev.filter((t) => t.id !== task.id));
    }
    toaster({ task, action: "delete", isOnline });
  };

  const toggleTask = async (task: Task) => {
    const updated = await updateTaskAPI({
      ...task,
      completed: !task.completed,
    });
    if (updated) {
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
    }
  };

  return { addTask, updateTask, deleteTask, toggleTask };
};
