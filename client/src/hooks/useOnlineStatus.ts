import { useEffect, useState } from "react";
import { toast } from "sonner";

export const useOnlineStatus = () => {
  const [isOnline, setIsOnline] = useState(true);
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      toast.success("Back online!", {
        duration: 3000,
        position: "top-right",
      });
    };

    const handleOffline = () => {
      setIsOnline(false);
      toast.error("Connection lost.", {
        duration: 5000,
        position: "top-right",
      });
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);
  return isOnline;
};
