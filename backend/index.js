import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

let waiting = null;

io.on('connection', (socket) => {
  console.log('connected', socket.id);

  socket.on('find', () => {
    console.log('find received from', socket.id);
    if (waiting && waiting !== socket.id) {
      const room = `room_${waiting}_${socket.id}`;
      socket.join(room);
      io.sockets.sockets.get(waiting)?.join(room);

      io.to(room).emit('matched', { roomId: room, peers: [waiting, socket.id] });
      waiting = null;
      console.log('paired', room);
    } else {
      waiting = socket.id;
      socket.emit('waiting');
      console.log('waiting set to', waiting);
    }
  });

  socket.on('message', (payload) => {
    if (!payload || !payload.roomId) return;
    socket.to(payload.roomId).emit('message', { 
      text: payload.text, 
      from: socket.id, 
      ts: Date.now() 
    });
  });

  socket.on('leave', (roomId) => {
    socket.leave(roomId);
    socket.to(roomId).emit('partner_left');
  });

  socket.on('disconnect', () => {
    console.log('disconnect', socket.id);

    if (waiting === socket.id) waiting = null;

    for (const room of socket.rooms) {
      if (room.startsWith('room_')) {
        socket.to(room).emit('partner_left');
      }
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log('Server listening on', PORT));
