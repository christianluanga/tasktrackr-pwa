export interface Task {
  id?: number | string;
  title: string;
  description: string;
  completed?: boolean;
}

export interface ToastProps {
  type: "success" | "error" | "warning" | "info";
  message: string;
  options?: {
    duration?: number;
    description?: string;
  };
}

export type ID = number | string;
export type BACKGROUND_SYNC_TYPE =
  | "SYNC_DELETE_COMPLETED"
  | "SYNC_EDIT_COMPLETED"
  | "EDIT_QUEUE_EMPTY"
  | "DELETE_QUEUE_EMPTY"
  | "EDIT_QUEUE_PENDING"
  | "DELETE_QUEUE_PENDING";
