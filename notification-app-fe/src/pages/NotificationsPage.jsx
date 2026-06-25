import { useState, useEffect } from "react";
import {
  Alert,
  Badge,
  Box,
  CircularProgress,
  Divider,
  Pagination,
  Stack,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

import { NotificationCard } from "../components/NotificationCard";
import { NotificationFilter } from "../components/NotificationFilter";
import { useNotifications } from "../hooks/useNotifications";
import { Log } from "../utils/logger";

export function NotificationsPage() {
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [viewedIds, setViewedIds] = useState([]);
  const [selectedNotification, setSelectedNotification] = useState(null);

  const { notifications, totalPages, loading, error } =
    useNotifications(page, filter);

  useEffect(() => {
    Log("frontend", "info", "page", "Notifications page loaded");
  }, []);

  const unreadCount = notifications.filter(
    (n) => !viewedIds.includes(n.ID)
  ).length;

  const handleFilterChange = (newFilter) => {
    Log("frontend", "info", "component", "Filter changed");
    setFilter(newFilter || "All");
    setPage(1);
  };

  const handlePageChange = (_, newPage) => {
    Log("frontend", "info", "page", `Page changed to ${newPage}`);
    setPage(newPage);
  };

  const markAsViewed = (notification) => {
    if (!viewedIds.includes(notification.ID)) {
      setViewedIds([...viewedIds, notification.ID]);
    }

    setSelectedNotification(notification);

    Log(
      "frontend",
      "info",
      "component",
      `Viewed notification ${notification.ID}`
    );
  };

  const handleClose = () => {
    setSelectedNotification(null);
  };

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", px: 2, py: 4 }}>
      <Stack direction="row" alignItems="center" spacing={1.5} mb={3}>
        <Badge badgeContent={unreadCount} color="primary" max={99}>
          <NotificationsIcon sx={{ fontSize: 28 }} />
        </Badge>

        <Typography variant="h4" fontWeight={700}>
          Notifications
        </Typography>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      <Box sx={{ mb: 3 }}>
        <NotificationFilter
          value={filter}
          onChange={handleFilterChange}
        />
      </Box>

      {loading && (
        <Box display="flex" justifyContent="center" py={6}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">
          Failed to load notifications: {error}
        </Alert>
      )}

      {!loading && !error && notifications.length === 0 && (
        <Alert severity="info">No notifications found</Alert>
      )}

      {!loading && !error && notifications.length > 0 && (
        <Stack spacing={2}>
          {notifications.map((n) => (
            <NotificationCard
              key={n.ID}
              notification={n}
              viewed={viewedIds.includes(n.ID)}
              onView={() => markAsViewed(n)}
            />
          ))}
        </Stack>
      )}

      {!loading && totalPages > 1 && (
        <Box display="flex" justifyContent="center" mt={4}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            shape="rounded"
          />
        </Box>
      )}

      <Dialog
        open={Boolean(selectedNotification)}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Notification Details</DialogTitle>

        <DialogContent>
          {selectedNotification && (
            <>
              <Typography sx={{ mb: 2 }}>
                <b>Type:</b> {selectedNotification.Type}
              </Typography>

              <Typography sx={{ mb: 2 }}>
                <b>Message:</b> {selectedNotification.Message}
              </Typography>

              <Typography>
                <b>Time:</b> {selectedNotification.Timestamp}
              </Typography>
            </>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}