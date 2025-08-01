import { Task, ID } from "../types/Task";

const API_BASE = "http://localhost:3001/api";

const GET_TASKS_ENDPOINT = `${API_BASE}/tasks`;
const ADD_TASK_ENDPOINT = `${API_BASE}/tasks`;
const UPDATE_TASK_ENDPOINT = (id: ID) => `${API_BASE}/tasks/${id}`;
const DELETE_TASK_ENDPOINT = (id: ID) => `${API_BASE}/tasks/${id}`;
const TOGGLE_TASK_COMPLETION_ENDPOINT = (id: ID) =>
  `${API_BASE}/tasks/${id}/toggle`;

export const getTasks = async (): Promise<Task[]> => {
  const res = await fetch(GET_TASKS_ENDPOINT);
  if (!res.ok)
    throw new Error("Failed to fetch tasks", { cause: res.statusText });
  return res.json();
};

export const addTask = async (
  title: string,
  description = ""
): Promise<Task> => {
  const res = await fetch(ADD_TASK_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description }),
  });

  if (!res.ok) throw new Error("Failed to add task");
  return res.json();
};

export const updateTask = async (task: Task): Promise<Task | null> => {
  try {
    const res = await fetch(UPDATE_TASK_ENDPOINT(task.id as ID), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(task),
    });

    if (!res.ok) return null;

    return await res.json();
  } catch (err) {
    return null;
  }
};

export const deleteTask = async (id: ID): Promise<boolean> => {
  try {
    const res = await fetch(DELETE_TASK_ENDPOINT(id), {
      method: "DELETE",
    });

    if (!res.ok) return false;

    return true;
  } catch (err) {
    return false;
  }
};

export const toggleTaskCompletion = async (id: ID): Promise<Task | null> => {
  try {
    const res = await fetch(TOGGLE_TASK_COMPLETION_ENDPOINT(id), {
      method: "PATCH",
    });

    if (!res.ok) return null;

    return await res.json();
  } catch (err) {
    return null;
  }
};
