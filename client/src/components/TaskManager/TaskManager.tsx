import { useState } from "react";
import { useGetTasks } from "../../hooks";
import TaskList from "../TaskList";
import { TaskHeader } from "./TaskHeader";
import { TaskModal } from "./TaskModal";
import { OfflineBanner } from "../OfflineBanner";
import { Task } from "../../types/Task";
import { useTaskHandlers } from "./useTaskHandlers";
import { useTaskBackgroundSync } from "../../hooks/Tasks/useTaskBackgroundSync";
import { Loading } from "../Loading";

const TaskManager = () => {
  const { loading, tasks, setTasks, refetch } = useGetTasks();
  useTaskBackgroundSync(refetch);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const { addTask, updateTask, deleteTask, toggleTask } =
    useTaskHandlers(setTasks);

  const handleAdd = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  if (loading) return <Loading />;

  return (
    <div className="p-4 max-w-md mx-auto">
      <TaskHeader onAdd={handleAdd} />
      <OfflineBanner />
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={editingTask ? updateTask : addTask}
        initialTask={editingTask}
      />
      <TaskList
        tasks={tasks}
        onEdit={handleEdit}
        onDelete={deleteTask}
        onToggle={toggleTask}
      />
    </div>
  );
};

export default TaskManager;
