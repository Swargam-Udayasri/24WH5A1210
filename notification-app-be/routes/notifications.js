const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  const data = [
    {
      id: 1,
      type: "Placement",
      message: "Amazon hiring"
    },
    {
      id: 2,
      type: "Event",
      message: "Hackathon event"
    },
    {
      id: 3,
      type: "Result",
      message: "Semester results published"
    }
  ];

  res.json(data);
});

module.exports = router;