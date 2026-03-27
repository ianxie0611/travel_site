const express = require("express");
const app = express();

app.use(express.static("public"));

app.get("/api/route", (req, res) => {
  const from = req.query.from;
  const to = req.query.to;

  res.json({
    message: `Route from ${from} to ${to} found`
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});