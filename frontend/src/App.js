import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || "http://localhost:5000";


export default function App() {
  const [tokens, setTokens] = useState(null);
  const [transcript, setTranscript] = useState("");
  const [reply, setReply] = useState("");
  const [recording, setRecording] = useState(false);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  useEffect(() => {
    const url = new URL(window.location.href);
    const access_token = url.searchParams.get("access_token");
    const refresh_token = url.searchParams.get("refresh_token");

    if (access_token) {
      setTokens({ access_token, refresh_token });
      setReply("✅ Google account connected successfully.");
    }
  }, []);

  const connectGoogle = () => {
    window.location.href = `${BACKEND_URL}/auth/google`;
  };

  const startRecording = async () => {
    setReply("");
    setTranscript("");
    audioChunksRef.current = [];

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mediaRecorder = new MediaRecorder(stream, {
      mimeType: "audio/webm;codecs=opus",
    });

    mediaRecorder.ondataavailable = (event) => {
      audioChunksRef.current.push(event.data);
    };

    mediaRecorder.onstop = async () => {
      const audioBlob = new Blob(audioChunksRef.current, {
        type: "audio/webm",
      });

      const formData = new FormData();
      formData.append("audio", audioBlob, "voice.webm");

      const sttRes = await axios.post(
        `${BACKEND_URL}/api/speech-to-text`,
        formData,
      );
      setTranscript(sttRes.data.text);

      if (!tokens?.access_token) {
        setReply("⚠️ Please connect Google first.");
        return;
      }

      const scheduleRes = await axios.post(`${BACKEND_URL}/api/schedule`, {
        text: sttRes.data.text,
        access_token: tokens.access_token,
        refresh_token: tokens.refresh_token,
      });

      setReply(scheduleRes.data.reply);
    };

    mediaRecorderRef.current = mediaRecorder;
    mediaRecorder.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setRecording(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>AI Voice Agent Demo</h1>
        <p style={styles.subtitle}>Voice → Intent → Google Calendar Event</p>

        <button style={styles.googleBtn} onClick={connectGoogle}>
          Connect Google Calendar
        </button>

        <div style={{ height: 20 }} />

        {!recording ? (
          <button style={styles.micBtn} onClick={startRecording}>
            🎤 Start Talking
          </button>
        ) : (
          <button style={styles.stopBtn} onClick={stopRecording}>
            ⏹ Stop Recording
          </button>
        )}

        <div style={styles.box}>
          <h3 style={styles.h3}>Transcript</h3>
          <p style={styles.text}>{transcript || "..."}</p>
        </div>

        <div style={styles.box}>
          <h3 style={styles.h3}>Agent Reply</h3>
          <p style={styles.text}>{reply || "..."}</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    background: "#ffffff",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: 650,
    border: "1px solid #ddd",
    borderRadius: 18,
    padding: 30,
    background: "#fff",
    boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
  },
  title: {
    margin: 0,
    fontSize: 34,
  },
  subtitle: {
    marginTop: 8,
    color: "#666",
  },
  googleBtn: {
    width: "100%",
    padding: "14px 18px",
    borderRadius: 12,
    border: "1px solid #ddd",
    background: "#f7f7f7",
    cursor: "pointer",
    fontSize: 16,
  },
  micBtn: {
    width: "100%",
    padding: "14px 18px",
    borderRadius: 12,
    border: "none",
    background: "#1a73e8",
    color: "#fff",
    cursor: "pointer",
    fontSize: 16,
  },
  stopBtn: {
    width: "100%",
    padding: "14px 18px",
    borderRadius: 12,
    border: "none",
    background: "#d93025",
    color: "#fff",
    cursor: "pointer",
    fontSize: 16,
  },
  box: {
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    border: "1px solid #eee",
    background: "#fafafa",
  },
  h3: {
    margin: 0,
    fontSize: 16,
    color: "#444",
  },
  text: {
    marginTop: 10,
    marginBottom: 0,
    color: "#111",
  },
};
