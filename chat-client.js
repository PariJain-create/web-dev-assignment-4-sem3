// Terminal chat client.  Usage: node chat-client.js <email> <password> [room]
const readline = require('readline');
const { io } = require('socket.io-client');

const [email, password, room = 'general'] = process.argv.slice(2);
const URL = 'http://localhost:5000';

async function main() {
  if (!email || !password) {
    return console.log('Usage: node chat-client.js <email> <password> [room]');
  }

  const res = await fetch(`${URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const body = await res.json();
  if (!res.ok) return console.log(body.message);

  const socket = io(URL, { auth: { token: body.token } });
  const input = readline.createInterface({ input: process.stdin, output: process.stdout });

  socket.on('connect', () => {
    socket.emit('joinRoom', room);
    console.log(`Joined ${room}. Type a message and press Enter.`);
  });
  socket.on('notice', (text) => console.log(`* ${text}`));
  socket.on('chatMessage', (m) => console.log(`[${m.room}] ${m.user}: ${m.text}`));
  socket.on('connect_error', (err) => console.log(err.message));

  input.on('line', (text) => socket.emit('chatMessage', { room, text }));
  input.on('close', () => socket.close());
}

main().catch((err) => console.log(`Could not connect: ${err.message}`));
