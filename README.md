# Secure Connect and Communication Platform (Lab 4)

## Run
    npm install
    npm start

`.env` me `JWT_SECRET` aur admin password apne hisaab se badal lo (admin account pehli start par banta hai).

## API (base: http://localhost:5000)
| Method | Route | Access |
|---|---|---|
| POST | /api/auth/signup | public |
| POST | /api/auth/login | public |
| GET | /api/auth/profile | logged in |
| GET | /api/auth/users | admin only (RBAC) |
| GET, POST | /api/notes | logged in (own notes) |
| GET, PUT, DELETE | /api/notes/:id | owner only |

Token: `Authorization: Bearer <token>` header, ya login ke baad milne wali `token` cookie.

## Postman bodies
Signup: `{ "username": "victor", "email": "victor@example.com", "password": "123456" }`
Login:  `{ "email": "victor@example.com", "password": "123456" }`
Note:   `{ "title": "My First Note", "content": "This is my first note of web dev -III" }`

Bina token wala screenshot lene ke liye Postman ki Cookies se `token` delete karo.

## Chat
Do alag users signup karo, phir do terminals me:

    node chat-client.js victor@example.com 123456
    node chat-client.js rohan@example.com 123456

## Data
`data.json` me save hota hai (assignment "any preferred database" allow karta hai).
