import express from "express";
import path from "path";
import multer from "multer";
import fs from "fs";
import { openai } from "../services/openai.js";

const router = express.Router();
const upload = multer({
  dest: "uploads/",
  fileFilter: (req, file, cb) => {
    cb(null, true);
  }
});


router.post("/speech-to-text", upload.single("audio"), async (req, res) => {
  try {
    console.log("File received:", req.file);

    if (!req.file) {
      return res.status(400).json({ error: "No audio uploaded" });
    }

    const newPath = req.file.path + ".webm";
    fs.renameSync(req.file.path, newPath);

    const transcription = await openai.audio.transcriptions.create({
      file: fs.createReadStream(newPath),
      model: "whisper-1"
    });

    fs.unlinkSync(newPath);

    return res.json({ text: transcription.text });
  } catch (err) {
    console.log("Whisper ERROR FULL:", err);
      console.log("Error Code:", err.code);
      console.log("Error Status:", err.status);
      console.log("Error Type:", err.type);
    return res.status(500).json({ 
      error: err.message, 
      code: err.code, 
      status: err.status 
    });
  }
});


export default router;
