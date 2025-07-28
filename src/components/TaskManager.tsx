import React, { useState } from "react";
import TaskList from "./TaskList";
import { Task } from "../types/Task";
import { tasks as data } from "./data";
import TaskForm from "./TaskForm";
import Modal from "./Modal";

const TaskManager = () => {
  const [tasks, setTasks] = useState<Task[]>(data);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const nextId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
  const addTask = (task: Omit<Task, "id" | "completed">) => {
    const newTask: Task = { ...task, id: nextId, completed: false };
    setTasks((prev) => [newTask, ...prev]);
    setIsModalOpen(false);
  };

  const editTask = (updatedTask: Task) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold text-gray-800">TaskTrackr</h1>
        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600 transition-colors"
        >
          Add Task
        </button>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTask ? "Edit Task" : "Add New Task"}
      >
        <TaskForm
          onSubmit={editingTask ? editTask : addTask}
          initialTask={editingTask}
          id={editingTask ? editingTask.id : nextId}
        />
      </Modal>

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
