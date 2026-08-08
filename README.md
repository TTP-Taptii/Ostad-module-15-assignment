# User Session API (Module 15 Assignment)

A Node.js + Express.js project demonstrating **JWT Authentication**, **HTTP Only Cookies**, and **Redis** for session/token handling and temporary note storage.

> Note: MongoDB/Mongoose is **not** used. The user is hardcoded as instructed.

## 🛠️ Tech Stack
- Node.js
- Express.js
- JWT (jsonwebtoken)
- Redis (redis npm package)
- cookie-parser
- dotenv

## 📁 Folder Structure
```
user-session-api/
├── app.js
├── package.json
├── .env.example
├── config/
│   └── redisClient.js
├── controllers/
│   ├── authController.js
│   ├── dashboardController.js
│   └── noteController.js
├── middleware/
│   └── authMiddleware.js
├── routes/
│   ├── indexRoute.js
│   ├── authRoute.js
│   ├── dashboardRoute.js
│   └── noteRoute.js
└── utils/
    └── generateTokens.js
```

## ⚙️ Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd user-session-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Copy `.env.example` to `.env` and adjust values if needed:
   ```bash
   cp .env.example .env
   ```

4. **Make sure Redis is running locally**

   Using Docker (easiest way):
   ```bash
   docker run -d --name redis -p 6379:6379 redis
   ```
   Or install Redis directly: https://redis.io/docs/latest/operate/oss_and_stack/install/install-redis/

5. **Start the server**
   ```bash
   npm start
   ```
   or with auto-restart during development:
   ```bash
   npm run dev
   ```

   The server will run on `http://localhost:5000` (or the `PORT` set in `.env`).

## 🔑 Hardcoded Credentials
```
username: student
password: 123456
```

## 📡 API Endpoints

### 1. Welcome Route
`GET /`
```json
{
  "success": true,
  "message": "Welcome to User Session API"
}
```

### 2. Login
`POST /api/login`

Body:
```json
{
  "username": "student",
  "password": "123456"
}
```

Response:
```json
{
  "success": true,
  "message": "Login successful.",
  "accessToken": "<JWT_ACCESS_TOKEN>"
}
```
- The Refresh Token is set as an **HTTP Only Cookie** (`refreshToken`).
- The Access Token is returned in the JSON response — use it in the `Authorization: Bearer <token>` header for protected routes.

### 3. Dashboard (Protected)
`GET /api/dashboard`

Header:
```
Authorization: Bearer <accessToken>
```

Response:
```json
{
  "success": true,
  "message": "Welcome to your dashboard."
}
```

### 4. Save a Note (Protected)
`POST /api/note`

Header:
```
Authorization: Bearer <accessToken>
```

Body:
```json
{
  "note": "Learn Express.js middleware."
}
```

- Stored in Redis with a **10 minute (600 seconds)** expiration.

### 5. View Saved Note (Protected)
`GET /api/note`

Header:
```
Authorization: Bearer <accessToken>
```

Response (if found):
```json
{
  "success": true,
  "note": "Learn Express.js middleware."
}
```

Response (if expired/not found):
```json
{
  "success": false,
  "message": "No note found. It may have expired or was never saved."
}
```

### 6. Delete Note (Protected)
`DELETE /api/note`

Header:
```
Authorization: Bearer <accessToken>
```

Response:
```json
{
  "success": true,
  "message": "Note deleted successfully."
}
```

### 7. Logout
`POST /api/logout`

Clears the `refreshToken` HTTP Only cookie.

Response:
```json
{
  "success": true,
  "message": "Logout successful. Refresh token cleared."
}
```

## 🧪 Testing with cURL

```bash
# Login (save cookies to a file to preserve the refresh token)
curl -c cookies.txt -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"student","password":"123456"}'

# Copy the accessToken from the response, then:
curl http://localhost:5000/api/dashboard \
  -H "Authorization: Bearer <accessToken>"

# Save a note
curl -X POST http://localhost:5000/api/note \
  -H "Authorization: Bearer <accessToken>" \
  -H "Content-Type: application/json" \
  -d '{"note":"Learn Express.js middleware."}'

# Get the note
curl http://localhost:5000/api/note \
  -H "Authorization: Bearer <accessToken>"

# Delete the note
curl -X DELETE http://localhost:5000/api/note \
  -H "Authorization: Bearer <accessToken>"

# Logout
curl -b cookies.txt -X POST http://localhost:5000/api/logout
```

You can also import these endpoints into **Postman** or **Thunder Client**.
