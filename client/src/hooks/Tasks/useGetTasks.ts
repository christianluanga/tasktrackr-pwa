import { getTasks } from "../../api/tasks";
import { Task } from "../../types/Task";
import { useEffect, useState, useCallback } from "react";

export const useGetTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    console.log(`Fetching tasks from server... ${new Date().toTimeString()}`);
    setLoading(true);
    try {
      const fetchedTasks = await getTasks();
      setTasks(fetchedTasks);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return { tasks, setTasks, loading, error, refetch: fetchTasks };
};
