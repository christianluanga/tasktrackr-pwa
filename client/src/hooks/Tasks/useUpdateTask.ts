import { updateTask } from "../../api/tasks";
import { Task } from "../../types/Task";

export const useUpdateTask = () => {
  const update = async (task: Task) => {
    const updated = await updateTask(task);
    return updated;
  };

  return { update };
};
