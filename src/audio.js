export async function startAudioRecording(onChunk) {
  // 1️⃣ Request microphone access
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

  // 2️⃣ Create MediaRecorder from the mic stream
  const recorder = new MediaRecorder(stream);

  // 3️⃣ Whenever an audio chunk is available, send it out
  recorder.ondataavailable = (event) => {
    if (event.data && event.data.size > 0) {
      onChunk(event.data);
    }
  };

  // 4️⃣ Start recording and emit chunks every 250ms
  recorder.start(250);

  // 5️⃣ Return recorder + stream so caller can stop them
  return { recorder, stream };
}
