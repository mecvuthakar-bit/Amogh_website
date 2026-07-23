import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import responseRoutes from "./routes/response.routes.js";
import { notFound, errorHandler } from "./middleware/error.middleware.js";

const app = express();

const allowedOrigins = (
  process.env.FRONTEND_URL || "http://localhost:5175"
)
  .split(",")
  .map((origin) => origin.trim());

app.use(helmet());

app.use(
  cors({
    origin(origin, callback) {
      // Browser ke bina Postman/server requests allow hongi
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Origin is not allowed by CORS"));
    },
    methods: ["GET", "POST"],
  })
);

app.use(express.json({ limit: "30kb" }));
app.use(express.urlencoded({ extended: true, limit: "30kb" }));
app.use(morgan("dev"));

// Backend root route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Still Us backend is running ❤️",
  });
});

// Backend health-check route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Still Us API is healthy",
  });
});

// Response API routes
app.use("/api/responses", responseRoutes);

// Error middleware hamesha routes ke baad
app.use(notFound);
app.use(errorHandler);

export default app;