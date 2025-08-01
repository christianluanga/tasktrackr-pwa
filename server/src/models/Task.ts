import { Schema, model } from "mongoose";

export interface ITask {
  id?: string;
  completed: boolean;
  deleted?: boolean;
  description?: string;
  title: string;
}

const taskSchema = new Schema<ITask>(
  {
    id: { type: Schema.Types.ObjectId, auto: true },
    title: { type: String, required: true },
    description: { type: String },
    completed: { type: Boolean, default: false },
    deleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Task = model<ITask>(
  "Task",
  taskSchema.set("toJSON", {
    virtuals: true,
    versionKey: false,
    transform: (_, ret) => {
      ret.id = ret._id.toString();
      delete (ret as any)._id;
    },
  })
);
export default Task;
