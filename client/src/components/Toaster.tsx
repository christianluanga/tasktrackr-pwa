import { toast } from "sonner";
import { Task } from "../types/Task";

export const actionTextMap = {
  add: {
    verb: "add",
    past: "added",
    progressive: "adding",
  },
  edit: {
    verb: "edit",
    past: "edited",
    progressive: "editing",
  },
  delete: {
    verb: "delete",
    past: "deleted",
    progressive: "deleting",
  },
} as const;

type ActionType = keyof typeof actionTextMap;

export const toaster = ({
  isOnline,
  task,
  action,
}: {
  isOnline: boolean;
  task: Task | null;
  action: ActionType;
}) => {
  const { verb, past, progressive } = actionTextMap[action];

  const type = task ? "success" : isOnline ? "error" : "warning";
  const message = task
    ? `Task successfully ${past}`
    : isOnline
    ? `Failed to ${verb} task`
    : `You are offline, task ${progressive} failed`;

  const description = task
    ? `Task has been ${past} successfully.`
    : isOnline
    ? `There was an error ${progressive} the task. Please try again later.`
    : `We'll try to auto-save when you're back online.`;

  toast[type](message, {
    duration: 5000,
    description,
  });
};
