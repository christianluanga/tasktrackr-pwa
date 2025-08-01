import { addTask } from "../../api/tasks";
import { Task } from "../../types/Task";

export const useAddTask = () => {
  const add = async (title: string, description?: string) => {
    const newTask = await addTask(title, description);
    return newTask;
  };

  return { add };
};
