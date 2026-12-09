import express from "express";
import cors from "cors";
import eventRoutes from "./routes/event-routes.js";
import authRoutes from "./routes/auth-routes.js";
const app = express();
const allowedOrigin = process.env.CORS_ORIGIN;
app.use(cors({ origin: allowedOrigin ? [allowedOrigin] : false }));
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    time: new Date().toISOString(),
    student: "2321032050",
  });
});

app.use("/events", eventRoutes);
app.use("/auth", authRoutes);
app.use((req, res) => { 
  res.status(404).json({ error: { message: "Route not found" } });
});

app.use((err, req, res, next) => { 
  console.error(err.message);
  res.status(500).json({ error: { message: "Server error" } });
});

export default app;