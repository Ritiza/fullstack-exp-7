// server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "http://localhost:3000", methods: ["GET", "POST"] }
});

app.get('/', (req, res) => { res.send("Chat server running"); });

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('chatMessage', (data) => {
        io.emit('chatMessage', data); // broadcast to all clients
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

server.listen(4000, () => {
    console.log('Server listening on port 4000');
});
