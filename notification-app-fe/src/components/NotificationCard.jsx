import { Card, CardContent, Typography, Chip, Stack } from "@mui/material";

export function NotificationCard({ notification, viewed, onView }) {
  return (
    <Card
      onClick={onView}
      sx={{
        mb: 2,
        border: viewed ? "1px solid gray" : "2px solid blue",
        backgroundColor: viewed ? "#f5f5f5" : "#ffffff",
        cursor: "pointer",
      }}
    >
      <CardContent>
        <Stack direction="row" justifyContent="space-between" mb={1}>
          <Typography variant="h6">{notification.Type}</Typography>

          <Chip label={notification.Type} color="primary" size="small" />
        </Stack>

        <Typography>{notification.Message}</Typography>

        <Typography variant="body2" color="text.secondary">
          {notification.Timestamp}
        </Typography>
      </CardContent>
    </Card>
  );
}