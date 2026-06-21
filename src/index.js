require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const authRoutes = require("./routes/authRoutes");
const gameAccountRoutes = require("./routes/gameAccountRoutes");
const matchRoutes = require("./routes/matchRoutes");

const app = express();
app.use(helmet());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/auth", authRoutes);
app.use("/accounts", gameAccountRoutes);
app.use("/matches", matchRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`),
);
