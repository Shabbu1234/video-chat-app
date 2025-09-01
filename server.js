// Step 1: Zaroori libraries ko import karna
const express = require('express');
const http = require('http');
const { Server } = require("socket.io");

// Step 2: Server setup karna
const app = express(); // Express app banana
const server = http.createServer(app); // Express app se ek HTTP server banana
const io = new Server(server); // Socket.IO ko HTTP server se jodna

const PORT = 3000; // Humara server is port par chalega

// Step 3: Frontend files ko serve karna
// Yeh line Express ko batati hai ki 'public' folder me rakhi files ko browser me dikhana hai
app.use(express.static('public'));

// Step 4: Socket.IO connection ko handle karna
io.on('connection', (socket) => {
  // Jab bhi koi naya user website kholega, yeh message terminal me dikhega
  console.log(`User connected: ${socket.id}`);

  // Jab user website band karega
  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });

  // Aage ka WebRTC logic yahan aayega...
});

// Step 5: Server ko start karna
server.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});