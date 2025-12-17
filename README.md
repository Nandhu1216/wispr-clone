# Wispr Flow – Voice to Text (Desktop App)

This project is a functional clone of **Wispr Flow**, focused on the **core voice-to-text workflow** rather than UI polish.  
It demonstrates real-time speech recognition in a cross-platform desktop application.

---

## 🎯 Goal of the Project

- Build a **desktop voice input tool**
- Convert speech to text in **near real time**
- Focus on **functionality, workflow, and clean architecture**
- Avoid over-engineering or heavy UI styling

---

## 🛠 Tech Stack

- **Tauri** – Cross-platform desktop framework (Windows, macOS, Linux)
- **React + Vite** – Frontend UI and state management
- **Deepgram** – Real-time speech-to-text API
- **Web APIs** – MediaRecorder & WebSocket

---

## ✨ Features Implemented

- Push-to-talk style recording (state-driven toggle)
- Microphone access and audio capture
- Audio streamed in **250ms chunks**
- Real-time transcription using Deepgram
- Visual feedback for recording state
- Clean separation of concerns

---

## 🧠 How It Works

1. User clicks **Start Talking**
2. App opens a WebSocket connection to Deepgram
3. Once the socket is ready, microphone recording starts
4. Audio is captured using `MediaRecorder`
5. Audio is sent in **small time-based chunks (250ms)** to Deepgram
6. Deepgram processes the stream and returns transcription
7. Transcribed text is displayed instantly in the UI
8. Clicking **Stop** cleanly ends the session

---

## 🗂 Architecture & Separation of Concerns

The codebase is intentionally simple and modular:

- `App.jsx`  
  Handles UI, application state, and coordinates the workflow

- `audio.js`  
  Responsible only for microphone access and audio chunking

- `deepgram.js`  
  Manages the WebSocket connection and transcription handling

This structure keeps responsibilities clear and makes the application easy to understand and maintain.

---

## 🚧 Key Engineering Challenge

The main challenge was coordinating **asynchronous audio streaming** with the **Deepgram WebSocket lifecycle**.

Audio chunks must only be sent **after** the WebSocket connection is fully established.  
Starting audio too early results in dropped data and no transcription.

This was solved by:
- Waiting for the WebSocket `onopen` event
- Starting microphone capture only after the connection is ready
- Using a state-driven recording toggle instead of unreliable mouse-hold events in a desktop WebView

---

## ▶️ Running the App Locally

### Prerequisites
- Node.js
- Rust
- Tauri CLI
- Deepgram API key

### Setup

Create a `.env` file in the project root:

```env
VITE_DEEPGRAM_API_KEY=your_api_key_here
