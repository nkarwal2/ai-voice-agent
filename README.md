# AI Voice Agent Demo (Working Prototype)

This project includes:

✅ Working Google OAuth Routes  
✅ Voice input (browser mic)  
✅ Whisper STT (speech-to-text)  
✅ GPT intent extraction  
✅ Real Google Calendar event creation  

---

## 1) Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Backend will run at:
http://localhost:5000

---

## 2) Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs at:
http://localhost:3000

---

## 3) How Demo Works

1. Click **Connect Google Calendar**
2. Login using your Google account
3. Return to UI (tokens are passed automatically)
4. Click **Start Talking**
5. Speak: "Schedule meeting tomorrow 4 PM"
6. Stop recording
7. Event will be created in Google Calendar

---

## Notes
- This is a demo prototype. Tokens are passed via URL for speed.
- For production: store tokens securely in DB + sessions.
