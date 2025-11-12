import express from 'express';
import connectDB from './config/db.js';
import authRoutes from "./routes/auth.routes.js";
import filesRoutes from "./routes/file.routes.js";
import userRoutes from './routes/user.routes.js';
import aiRoutes from "./routes/ai.routes.js";
import dotenv from 'dotenv';

dotenv.config(); // Load environment variables

const app = express();

// Middleware to parse JSON and urlencoded bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
connectDB();

// Routes
app.get("/", (req, res) => {
  res.send("Study Gen API is running");
});

app.use('/api/auth', authRoutes);
app.use("/api/files", filesRoutes); // mounted at /api/files
app.use("/api/ai", aiRoutes);
app.use("/api/user", userRoutes);

// Catch 404 for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err); // Log full error to console
  res.status(500).json({ message: err.message || "Internal Server Error" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
