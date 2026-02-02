const socket = io();

const usernameModal = document.getElementById('username-modal');
const app = document.getElementById('app');
const usernameForm = document.getElementById('username-form');
const usernameInput = document.getElementById('username-input');
const messageForm = document.getElementById('message-form');
const messageInput = document.getElementById('message-input');
const messagesEl = document.getElementById('messages');
const typingIndicator = document.getElementById('typing-indicator');
const userListEl = document.getElementById('user-list');
const userCountEl = document.getElementById('user-count');
const connectionStatus = document.getElementById('connection-status');

let currentUsername = '';

// Username flow
usernameForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = usernameInput.value.trim();
  if (name) {
    currentUsername = name;
    socket.emit('user joined', name);
    usernameModal.classList.add('hidden');
    app.classList.remove('hidden');
    messageInput.focus();
  }
});

// Connection status
socket.on('connect', () => {
  connectionStatus.classList.add('connected');
  connectionStatus.classList.remove('disconnected');
});

socket.on('disconnect', () => {
  connectionStatus.classList.remove('connected');
  connectionStatus.classList.add('disconnected');
});

// Send message
messageForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = messageInput.value.trim();
  if (msg) {
    socket.emit('chat message', msg);
    messageInput.value = '';
    socket.emit('stop typing');
  }
});

// Typing (debounced)
let typingTimeout;
messageInput.addEventListener('input', () => {
  clearTimeout(typingTimeout);
  socket.emit('typing');
  typingTimeout = setTimeout(() => {
    socket.emit('stop typing');
  }, 500);
});

// Receive messages
socket.on('chat message', (data) => {
  appendMessage(data.username, data.message, data.timestamp, data.username === currentUsername);
});

// User joined/left notifications
socket.on('user joined', (data) => {
  appendNotification(`${data.username} joined the chat`);
});

socket.on('user left', (data) => {
  appendNotification(`${data.username} left the chat`);
});

// User list
socket.on('user list', (users) => {
  userListEl.innerHTML = '';
  userCountEl.textContent = users.length;
  users.forEach((u) => {
    const li = document.createElement('li');
    li.textContent = u;
    userListEl.appendChild(li);
  });
});

// Typing indicator
let typingUsers = new Set();
socket.on('typing', (data) => {
  typingUsers.add(data.username);
  updateTypingIndicator();
});

socket.on('stop typing', (data) => {
  typingUsers.delete(data.username);
  updateTypingIndicator();
});

function updateTypingIndicator() {
  if (typingUsers.size === 0) {
    typingIndicator.classList.add('hidden');
    typingIndicator.textContent = '';
  } else {
    const names = Array.from(typingUsers);
    typingIndicator.textContent =
      names.length === 1
        ? `${names[0]} is typing...`
        : `${names.join(', ')} are typing...`;
    typingIndicator.classList.remove('hidden');
  }
}

function appendMessage(username, text, timestamp, isOwn) {
  const div = document.createElement('div');
  div.className = `message ${isOwn ? 'own' : 'other'}`;
  const time = timestamp ? new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
  div.innerHTML = `
    <div class="username">${escapeHtml(username)}</div>
    <div class="text">${escapeHtml(text)}</div>
    <div class="timestamp">${time}</div>
  `;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function appendNotification(text) {
  const div = document.createElement('div');
  div.className = 'notification';
  div.textContent = text;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
