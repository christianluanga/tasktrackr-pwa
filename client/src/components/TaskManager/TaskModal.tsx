import Modal from "../Modal";
import TaskForm from "../TaskForm";
import { Task } from "../../types/Task";

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (task: Task | Omit<Task, "id" | "completed">) => void;
  initialTask: Task | null;
}

export const TaskModal: React.FC<TaskModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialTask,
}) => (
  <Modal
    isOpen={isOpen}
    onClose={onClose}
    title={initialTask ? "Edit Task" : "Add New Task"}
  >
    <TaskForm
      onSubmit={async (task) => {
        await onSubmit(task);
        onClose();
      }}
      initialTask={initialTask}
    />
  </Modal>
);
