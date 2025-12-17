const DEEPGRAM_URL =
  "wss://api.deepgram.com/v1/listen?model=nova-2&punctuate=true";

export function createDeepgramSocket(onTranscript,onOpen) {
  const socket = new WebSocket(DEEPGRAM_URL, [
    "token",
    import.meta.env.VITE_DEEPGRAM_API_KEY,
  ]);
  socket.onopen = () => {
  if (onOpen) onOpen();
};

  socket.onmessage = (message) => {
    const data = JSON.parse(message.data);
    const transcript = data.channel?.alternatives?.[0]?.transcript;
    if (transcript) onTranscript(transcript);
  };

  return socket;
}
