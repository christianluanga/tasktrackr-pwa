import { deleteTask } from "../../api/tasks";
import { ID } from "../../types/Task";

export const useDeleteTask = () => {
  const remove = async (id: ID) => {
    return await deleteTask(id);
  };

  return { delete: remove };
};
