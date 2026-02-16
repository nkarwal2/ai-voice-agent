import express from "express";
import { parseIntent } from "../utils/intentParser.js";
import { getGoogleClient } from "../auth/googleAuth.js";
import { createGoogleCalendarEvent } from "../services/googleCalendar.js";

const router = express.Router();

router.post("/schedule", async (req, res) => {
  try {
    const { text, access_token, refresh_token } = req.body;

    if (!text) return res.status(400).json({ error: "Missing text" });
    if (!access_token) return res.status(400).json({ error: "Missing access_token" });

    const intent = await parseIntent(text);

    const client = getGoogleClient();
    client.setCredentials({
      access_token,
      refresh_token
    });

    const event = await createGoogleCalendarEvent(client, intent);

    return res.json({
      reply: "✅ Event created successfully in Google Calendar",
      intent,
      event
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
