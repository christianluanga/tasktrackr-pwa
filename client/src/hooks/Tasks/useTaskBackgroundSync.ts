import { useEffect, useState } from "react";
import { BACKGROUND_SYNC_TYPE } from "../../types/Task";
import { toast } from "sonner";

/**
 * Custom hook to handle background synchronization of tasks.
 * It listens for messages from the service worker via BroadcastChannel
 * and updates the UI accordingly. see `src/custom-sw.ts` for the sw implementation.
 *
 * @param onSyncSuccess - Callback function to call when sync is successful.
 * This function is used to refetch tasks and update the UI.
 */
type OnSyncCallback = () => void;

export const useTaskBackgroundSync = (onSyncSuccess: OnSyncCallback) => {
  useEffect(() => {
    if ("BroadcastChannel" in window) {
      const bc = new BroadcastChannel("tasks-sync-status-channel");

      bc.onmessage = (event) => {
        console.log("Received message from SW:", event.data);
        if (event.data && event.data.type) {
          switch (event.data.type as BACKGROUND_SYNC_TYPE) {
            case "SYNC_EDIT_COMPLETED":
              toast.info("Task edits processed in background. Updating UI...");
              onSyncSuccess();
              break;
            case "SYNC_DELETE_COMPLETED":
              toast.info(
                "Task deletions processed in background. Updating UI..."
              );
              onSyncSuccess();
              break;
            case "EDIT_QUEUE_EMPTY":
              toast.info("All pending edits synced successfully!");
              break;
            case "DELETE_QUEUE_EMPTY":
              toast.info("All pending deletions synced successfully!");
              break;
            case "EDIT_QUEUE_PENDING":
            case "DELETE_QUEUE_PENDING":
              toast.info(
                `Sync attempt completed, but some items still pending: ${event.data.message}`
              );
              onSyncSuccess();
              break;
            default:
              break;
          }
        }
      };

      return () => {
        bc.close();
      };
    } else {
      console.warn(
        "BroadcastChannel not supported by this browser. PWA UI updates after sync may not occur."
      );
    }
  }, [onSyncSuccess]);
};
