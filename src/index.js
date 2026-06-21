require("dotenv").config();
const express = require("express");
const authRoutes = require("./routes/authRoutes");
const gameAccountRoutes = require("./routes/gameAccountRoutes");
const matchRoutes = require("./routes/matchRoutes");

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/auth", authRoutes);
app.use("/accounts", gameAccountRoutes);
app.use("/matches", matchRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`),
);
