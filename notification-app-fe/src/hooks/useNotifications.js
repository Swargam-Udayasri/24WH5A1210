import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";
import { Log } from "../utils/logger";

export function useNotifications(page, filter) {
  const [notifications, setNotifications] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);

        const data = await fetchNotifications(page, filter);

        setNotifications(data.notifications ?? []);
        setTotal(data.total ?? data.notifications?.length ?? 0);
        setError(null);

        await Log("frontend", "info", "hook", "Notifications loaded");
      } catch (err) {
        setError(err.message || "Something went wrong");

        await Log("frontend", "error", "hook", "Hook failed");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [page, filter]);

  const totalPages = Math.ceil(total / 10) || 1;

  return {
    notifications,
    total,
    totalPages,
    loading,
    error,
  };
}