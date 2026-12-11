const { port } = require('./config/env');
const http = require('http');
const express = require('express');
const { Server } = require('socket.io');

const authRoutes = require('./routes/authRoutes');
const noteRoutes = require('./routes/noteRoutes');
const { seedAdmin } = require('./controllers/authController');
const setupChat = require('./sockets/chat');

const app = express();
const server = http.createServer(app);

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? 'Server error' : 'Invalid request' });
});

setupChat(new Server(server));

seedAdmin().then(() => {
  server.listen(port, () => console.log(`[server] listening on http://localhost:${port}`));
});
