const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, '..', 'public')));

// Store connected users: socketId -> { username }
const users = new Map();

io.on('connection', (socket) => {
  // User joins - prompt for username (handled client-side, then emitted)
  socket.on('user joined', (username) => {
    const trimmed = (username || 'Anonymous').trim().slice(0, 30);
    users.set(socket.id, trimmed);
    socket.username = trimmed;

    // Broadcast to others
    socket.broadcast.emit('user joined', { username: trimmed });
    // Send current user list to the new user
    socket.emit('user list', Array.from(users.values()));
    // Broadcast updated list to all
    io.emit('user list', Array.from(users.values()));
  });

  socket.on('chat message', (message) => {
    const username = users.get(socket.id) || 'Anonymous';
    const data = {
      username,
      message: (message || '').trim().slice(0, 1000),
      timestamp: new Date().toISOString(),
    };
    if (data.message) {
      io.emit('chat message', data);
    }
  });

  socket.on('typing', () => {
    const username = users.get(socket.id) || 'Anonymous';
    socket.broadcast.emit('typing', { username });
  });

  socket.on('stop typing', () => {
    const username = users.get(socket.id) || 'Anonymous';
    socket.broadcast.emit('stop typing', { username });
  });

  socket.on('disconnect', () => {
    const username = users.get(socket.id);
    users.delete(socket.id);
    if (username) {
      io.emit('user left', { username });
      io.emit('user list', Array.from(users.values()));
    }
  });
});

server.listen(PORT, () => {
  console.log(`Chat server running at http://localhost:${PORT}`);
});
