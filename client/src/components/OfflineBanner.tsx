import { useOnlineStatus } from "../hooks";

export const OfflineBanner: React.FC<{ text?: string }> = ({ text }) => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="bg-yellow-100 text-yellow-800 p-3 rounded mb-4 text-sm">
      {text ||
        "You're offline. We'll try to save your changes when you're back online — but it isn't guaranteed."}
    </div>
  );
};
