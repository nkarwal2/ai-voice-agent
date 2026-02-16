import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import speechRoutes from "./routes/speech.js";
import intentRoutes from "./routes/intent.js";
import googleAuthRoutes from "./routes/googleAuth.js";

dotenv.config();
console.log("OPENAI KEY =", process.env.OPENAI_API_KEY);


const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "OK", message: "AI Voice Agent Backend Running" });
});

app.use("/api", speechRoutes);
app.use("/api", intentRoutes);
app.use("/auth", googleAuthRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));
