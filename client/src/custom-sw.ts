import { clientsClaim } from "workbox-core";
import { Queue } from "workbox-background-sync";
import { precacheAndRoute, cleanupOutdatedCaches } from "workbox-precaching";
import { registerRoute } from "workbox-routing";
import { NetworkFirst, NetworkOnly } from "workbox-strategies";
import { BACKGROUND_SYNC_TYPE } from "./types/Task";

declare let self: ServiceWorkerGlobalScope;
const bc = new BroadcastChannel("tasks-sync-status-channel");

const editQueue = new Queue("edit-task-queue", {
  onSync: async ({ queue }) => {
    try {
      await queue.replayRequests();
      bc.postMessage({
        type: "SYNC_EDIT_COMPLETED" as BACKGROUND_SYNC_TYPE,
        message: "Edit sync completed successfully!",
      });
    } catch (error) {
      // Much more could be done here, like retry logic or more detailed error handling
      // but for now, I'll just log the error
      console.error("Error replaying edit queue:", error);
    }
  },
});

const deleteQueue = new Queue("delete-task-queue", {
  onSync: async ({ queue }) => {
    try {
      await queue.replayRequests();
      bc.postMessage({
        type: "SYNC_DELETE_COMPLETED" as BACKGROUND_SYNC_TYPE,
        message: "Delete sync completed successfully!",
      });
    } catch (error) {
      console.error("Error replaying delete queue:", error);
    }
  },
});

// Immediately activate this SW
//@ts-ignore
self.skipWaiting();
clientsClaim();

// Precache assets injected by Vite
precacheAndRoute(self.__WB_MANIFEST);

// Clean old cache
cleanupOutdatedCaches();

// Cache GET requests to /api/tasks
registerRoute(
  ({ url }) => url.pathname.startsWith("/api/tasks"),
  new NetworkFirst({
    cacheName: "tasks-api-cache",
    networkTimeoutSeconds: 3,
    plugins: [],
  })
);

// Sync edit (PUT) requests
registerRoute(
  ({ url, request }) =>
    url.pathname.startsWith("/api/tasks") && request.method === "PUT",
  new NetworkOnly({
    plugins: [
      {
        fetchDidFail: async ({ request }) => {
          await editQueue.pushRequest({ request });
        },
      },
    ],
  }),
  "PUT"
);

// Sync delete (DELETE) requests
registerRoute(
  ({ url, request }) =>
    url.pathname.startsWith("/api/tasks") && request.method === "DELETE",
  new NetworkOnly({
    plugins: [
      {
        fetchDidFail: async ({ request }) => {
          await deleteQueue.pushRequest({ request });
        },
      },
    ],
  }),
  "DELETE"
);
