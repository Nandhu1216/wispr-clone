import { useRef, useState } from "react";
import { createDeepgramSocket } from "./deepgram";
import { startAudioRecording } from "./audio";
import "./App.css";

function App() {
  const [status, setStatus] = useState("Idle");
  const [text, setText] = useState("");
  const [isRecording, setIsRecording] = useState(false);

  const socketRef = useRef(null);
  const recorderRef = useRef(null);
  const streamRef = useRef(null);


  const startRecording = async () => {
  if (isRecording) return;

  setText("");
  setIsRecording(true);
  setStatus("Listening...");

  socketRef.current = createDeepgramSocket(
    (t) => setText((prev) => prev + " " + t),

    // ✅ AUDIO STARTS ONLY AFTER SOCKET IS OPEN
    async () => {
      const { recorder, stream } = await startAudioRecording((chunk) => {
        if (socketRef.current?.readyState === WebSocket.OPEN) {
          socketRef.current.send(chunk);
        }
      });

      recorderRef.current = recorder;
      streamRef.current = stream;
    }
  );
};


  const stopRecording = () => {
  // Stop recorder safely
  if (recorderRef.current?.state !== "inactive") {
    recorderRef.current.stop();
  }

  // Release microphone completely
  streamRef.current?.getTracks().forEach((track) => track.stop());

  // Close Deepgram socket
  socketRef.current?.close();

  // 🔥 RESET everything
  recorderRef.current = null;
  streamRef.current = null;
  socketRef.current = null;

  setIsRecording(false);
  setStatus("Stopped");
};



  return (
    <div className="container">
      <h2>Wispr Flow Clone</h2>

      <button
        className={isRecording ? "recording" : ""}
        onMouseDown={startRecording}
        onMouseUp={stopRecording}
        onMouseLeave={stopRecording}
      >
        🎙 Hold to Talk
      </button>

      <p>Status: {status}</p>

      <textarea value={text} readOnly />
    </div>
  );
}

export default App;
