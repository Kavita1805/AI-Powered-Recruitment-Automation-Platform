import { useRef, useState, useEffect } from "react";

const API = "http://127.0.0.1:8000";

function App() {
  const [role, setRole] = useState("ml_engineer");
  const [question, setQuestion] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [transcript, setTranscript] = useState("");
  const [recording, setRecording] = useState(false);
  const [ended, setEnded] = useState(false);
  const [aiSpeaking, setAiSpeaking] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  const mediaStreamRef = useRef(null);
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const videoRef = useRef(null);

  /* ---------------- START CAMERA + MIC ---------------- */
  const startMedia = async () => {
    if (mediaStreamRef.current) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      mediaStreamRef.current = stream;
    } catch (err) {
      console.error("Media error:", err);
      alert("Please allow camera and microphone access");
    }
  };

  /* ---------------- ATTACH VIDEO ---------------- */
  useEffect(() => {
    if (!question || !videoRef.current || !mediaStreamRef.current) return;

    videoRef.current.srcObject = mediaStreamRef.current;
    videoRef.current.muted = true;
    videoRef.current.playsInline = true;
    videoRef.current.autoplay = true;

    videoRef.current.play().catch(() => {});
  }, [question]);

  /* ---------------- ENTER TO SUBMIT ---------------- */
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "Enter" && recording) {
        stopRecording();
      }
    };

    window.addEventListener("keydown", handleKeyPress);

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, [recording]);

  /* ---------------- START INTERVIEW ---------------- */
  const startInterview = async () => {
    await startMedia();

    setTranscript("");
    setEnded(false);

    const res = await fetch(`${API}/start-interview?role=${role}`, {
      method: "POST",
    });

    const data = await res.json();

    if (!data?.question) return;

    setQuestion(data.question);
    setAudioUrl(data.audio);
  };

  /* ---------------- PLAY AI AUDIO ---------------- */
  useEffect(() => {
    if (!audioUrl || ended) return;

    const audio = new Audio(audioUrl);

    audio
      .play()
      .then(() => setAiSpeaking(true))
      .catch(() => {});

    audio.onended = () => {
      setAiSpeaking(false);
      startRecording();
    };

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, [audioUrl, ended]);

  /* ---------------- STOP RECORDING ---------------- */
  const stopRecording = () => {
    if (recorderRef.current?.state === "recording") {
      recorderRef.current.stop();
      setRecording(false);
    }
  };

  /* ---------------- RECORD WITH TIMER + SILENCE ---------------- */
  const startRecording = () => {
    if (recording || aiSpeaking || ended) return;

    const stream = mediaStreamRef.current;

    const audioCtx = new AudioContext();

    const source = audioCtx.createMediaStreamSource(stream);

    const analyser = audioCtx.createAnalyser();

    analyser.fftSize = 512;

    source.connect(analyser);

    recorderRef.current = new MediaRecorder(
      new MediaStream(stream.getAudioTracks())
    );

    chunksRef.current = [];
    setRecording(true);

    recorderRef.current.ondataavailable = (e) => {
      if (e.data.size) chunksRef.current.push(e.data);
    };

    recorderRef.current.onstop = () => {
      audioCtx.close();
      processAudio();
    };

    recorderRef.current.start();

    // ---------------- TIMER ----------------
    let seconds = 30;

    setTimeLeft(seconds);

    const countdown = setInterval(() => {
      seconds--;

      setTimeLeft(seconds);

      if (seconds <= 0) {
        clearInterval(countdown);
        stopRecording();
      }
    }, 1000);

    // ---------------- SILENCE DETECTION ----------------
    let silenceStart = null;

    const SILENCE_THRESHOLD = 8;

    const SILENCE_DURATION = 1500;

    const detectSilence = () => {
      if (recorderRef.current?.state !== "recording") return;

      const data = new Uint8Array(analyser.frequencyBinCount);

      analyser.getByteFrequencyData(data);

      const volume =
        data.reduce((a, b) => a + b, 0) / data.length;

      if (volume < SILENCE_THRESHOLD) {
        if (!silenceStart) {
          silenceStart = Date.now();
        }

        if (Date.now() - silenceStart > SILENCE_DURATION) {
          clearInterval(countdown);
          stopRecording();
          return;
        }
      } else {
        silenceStart = null;
      }

      requestAnimationFrame(detectSilence);
    };

    detectSilence();
  };

  /* ---------------- SEND AUDIO ---------------- */
  const processAudio = async () => {
    try {
      const blob = new Blob(chunksRef.current, {
        type: "audio/webm",
      });

      if (!blob.size) return;

      const fd = new FormData();

      fd.append("file", blob);

      // ---------- STT ----------
      const stt = await fetch(`${API}/speech-to-text`, {
        method: "POST",
        body: fd,
      }).then((r) => r.json());

      if (!stt?.text) return;

      setTranscript(stt.text);

      // ---------- AI ----------
      const ai = await fetch(
        `${API}/voice-answer?answer=${encodeURIComponent(
          stt.text
        )}`,
        {
          method: "POST",
        }
      ).then((r) => r.json());

      setQuestion(ai.question);
      setAudioUrl(ai.audio);
      setEnded(ai.ended);
    } catch (err) {
      console.error("Processing error:", err);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "#fff",
        padding: 30,
      }}
    >
      <h2 style={{ marginBottom: 20 }}>
        🎤 AI Mock Interview
      </h2>

      {!question && (
        <>
          <input
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{
              padding: 10,
              borderRadius: 8,
              border: "none",
              width: 250,
            }}
          />

          <br />
          <br />

          <button
            onClick={startInterview}
            style={{
              padding: "12px 20px",
              borderRadius: 10,
              border: "none",
              background: "#2563eb",
              color: "#fff",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            🚀 Start Interview
          </button>
        </>
      )}

      {question && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 20,
          }}
        >
          {/* INTERVIEWER */}
          <div
            style={{
              background: "#020617",
              border: "2px solid #2563eb",
              borderRadius: 16,
              padding: 24,
              minHeight: 500,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                alignSelf: "flex-start",
                color: "#93c5fd",
                fontSize: 14,
              }}
            >
              Interviewer (kavzlol)
            </div>

            <div
              style={{
                width: 120,
                height: 120,
                borderRadius: "50%",
                border: "3px solid #3b82f6",
                overflow: "hidden",
                margin: "20px 0",
              }}
            >
              <img
                src="/kavzlol.png"
                alt="kavzlol"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>

            <p
              style={{
                textAlign: "center",
                fontSize: 16,
                lineHeight: 1.6,
              }}
            >
              {question}
            </p>

            <div
              style={{
                marginTop: 14,
                color: aiSpeaking
                  ? "#22c55e"
                  : "#9ca3af",
              }}
            >
              {aiSpeaking
                ? "🧠 kavzlol speaking..."
                : "⏸ Waiting for your response"}
            </div>

            <div
              style={{
                marginTop: "auto",
                width: "100%",
                borderTop: "1px solid #1e293b",
                paddingTop: 14,
                fontSize: 13,
                color: "#cbd5e1",
              }}
            >
              <b>Interview Guidelines</b>

              <p style={{ marginTop: 8 }}>
                • Please avoid external help
                <br />
                • Press ENTER to submit early
                <br />
                • Silence auto submits answer
              </p>
            </div>
          </div>

          {/* USER */}
          <div
            style={{
              background: "#020617",
              padding: 20,
              borderRadius: 16,
            }}
          >
            <p style={{ marginBottom: 10 }}>👤 You</p>

            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "16 / 9",
                background: "#000",
                borderRadius: 14,
                overflow: "hidden",
              }}
            >
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: "scaleX(-1)",
                }}
              />
            </div>

            <p
              style={{
                marginTop: 14,
                fontSize: 15,
              }}
            >
              {recording
                ? "🎙 Listening..."
                : aiSpeaking
                ? "🧠 Interviewer speaking..."
                : "⏸ Your turn"}
            </p>

            {/* TIMER */}
            {recording && (
              <>
                <p
                  style={{
                    color: "#f87171",
                    fontWeight: "bold",
                    marginTop: 6,
                  }}
                >
                  ⏳ Time Left: {timeLeft}s
                </p>

                <p
                  style={{
                    color: "#94a3b8",
                    fontSize: 13,
                    marginTop: 4,
                  }}
                >
                  Press Enter to submit early
                </p>
              </>
            )}

            {/* TRANSCRIPT */}
            {transcript && (
              <div
                style={{
                  marginTop: 16,
                  background: "#111827",
                  padding: 14,
                  borderRadius: 12,
                }}
              >
                <b>You said:</b>

                <p
                  style={{
                    marginTop: 6,
                    color: "#d1d5db",
                  }}
                >
                  {transcript}
                </p>
              </div>
            )}

            {/* END */}
            {ended && (
              <p
                style={{
                  marginTop: 16,
                  color: "#22c55e",
                  fontWeight: "bold",
                }}
              >
                ✅ Interview Completed
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;