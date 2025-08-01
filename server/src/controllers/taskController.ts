import { Request, Response } from "express";
import Task from "../models/Task";

// GET all tasks
export const getAllTasks = async (_req: Request, res: Response) => {
  try {
    const tasks = await Task.find({ deleted: false }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err });
  }
};

// GET single task
export const getTaskById = async (req: Request, res: Response) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err });
  }
};

// CREATE task
export const createTask = async (req: Request, res: Response) => {
  try {
    const task = new Task(req.body);
    const saved = await task.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err });
  }
};

// UPDATE task
export const updateTask = async (req: Request, res: Response) => {
  try {
    const updated = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: "Task not found" });
    console.log("✅✅✅ Updated task:", updated);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err });
  }
};

// DELETE task
export const deleteTask = async (req: Request, res: Response) => {
  try {
    const deleted = await Task.findByIdAndUpdate(req.params.id, {
      deleted: true,
    });
    if (!deleted) return res.status(404).json({ error: "Task not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err });
  }
};
