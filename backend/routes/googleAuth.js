import express from "express";
import { getGoogleAuthUrl, getGoogleClient } from "../auth/googleAuth.js";

const router = express.Router();

router.get("/google", (req, res) => {
  const url = getGoogleAuthUrl();
  res.redirect(url);
});

router.get("/google/callback", async (req, res) => {
  try {
    const code = req.query.code;
    const client = getGoogleClient();

    const { tokens } = await client.getToken(code);

    // DEMO: redirect back to frontend with tokens
    const redirectUrl = `${process.env.FRONTEND_URL}/oauth-success?access_token=${tokens.access_token}&refresh_token=${tokens.refresh_token}`;
    res.redirect(redirectUrl);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

export default router;
