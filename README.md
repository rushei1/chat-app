# Real-Time Chat App

A real-time chat application built with Node.js and Socket.io to demonstrate WebSockets and instant bidirectional communication.

## Problem Statement

Traditional web applications rely on HTTP request-response cycles. For features like chat, notifications, or live updates, this creates problems:

- **Polling** – The client repeatedly asks the server for new data. This wastes bandwidth, increases latency, and doesn't scale well.
- **No push** – The server cannot push data to the client; the client must initiate every request.

**WebSockets** solve this by opening a persistent, full-duplex connection between client and server. Both sides can send data at any time without waiting for a request. Socket.io builds on WebSockets (with fallbacks) to provide a simple, event-based API for real-time features.

## Tech Stack

- **Node.js** – Runtime
- **Express** – HTTP server and static file serving
- **Socket.io** – Real-time, event-based communication over WebSockets
- **Vanilla HTML/CSS/JS** – No frontend framework; focus on WebSocket logic

## Features

- **Real-time messaging** – Send and receive messages instantly via WebSockets
- **User identification** – Enter a username when joining the chat
- **Typing indicators** – See when someone is typing
- **User list** – View all online users in a sidebar
- **Join/leave notifications** – Broadcast when users connect or disconnect
- **Message timestamps** – Local time shown on each message
- **Responsive UI** – Works on desktop and mobile

## How to Run

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the server:

   ```bash
   npm start
   ```

3. Open your browser and go to:

   ```
   http://localhost:3000
   ```

4. Enter a username and start chatting. Open multiple tabs or windows to test real-time behavior.

## Screenshots

### Chat View

![Chat interface with messages](screenshots/screenshot-1.png)

### User List

![Online users sidebar](screenshots/screenshot-2.png)

## Project Structure

```
chat-app/
├── package.json
├── README.md
├── .gitignore
├── server/
│   └── index.js          # Express + Socket.io server
├── public/
│   ├── index.html        # Chat UI
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── client.js     # Socket.io client logic
└── screenshots/          # Screenshots for README
```
