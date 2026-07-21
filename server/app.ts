import express from "express";
import cors from "cors";
import analyseRoutes from "./routes/analyseRoutes.js";

const app = express();

// Configure standard middleware
app.use(cors({
  origin: "*", // Allow all origins for the development playground
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));

// Register API Routes
app.use("/api", analyseRoutes);

// Simple healthcheck route
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

export default app;
