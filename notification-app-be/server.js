const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const notificationsRoute = require("./routes/notifications");

app.use("/api/notifications", notificationsRoute);

app.listen(3000, () => {
  console.log("Backend running on port 3000");
});