import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const corsOptions = {
  origin: "https://ai-student-assistant-ruby.vercel.app",
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());

import aiRoutes from "./routes/ai.routes.js";
app.use("/api/ai", aiRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
