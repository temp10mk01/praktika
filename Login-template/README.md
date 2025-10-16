# Login Template - Full Stack Authentication System

A complete authentication system built with React, Express.js, and Prisma with SQLite database.

## Tech Stack

### Frontend

- React 
- React Router DOM
- Axios
- SCSS
- Vite

### Backend

- Express.js
- Prisma ORM
- SQLite Database
- JWT (jsonwebtoken)
- bcrypt for password hashing
- CORS enabled

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### 1. Server Setup

```bash
cd server
npm install
```

Create a `.env` file in the server directory:

```env
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
DATABASE_URL="file:./prisma/dev.db"
```

Generate Prisma client and run migrations:

```bash
npx prisma generate
npx prisma migrate dev
```

Start the server:

```bash
npm run dev
```

The server will run on `http://localhost:5000`

### 2. Client Setup

```bash
cd client
npm install
```

Start the development server:

```bash
npm run dev
```

The client will run on `http://localhost:5173`

## Usage

1. **Register**: Create a new account with name, email, and password
2. **Login**: Sign in with your email and password
3. **Dashboard**: Access your protected dashboard after authentication
4. **Logout**: Sign out and return to the login page

## API Endpoints

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires authentication)


## Development

To run both client and server simultaneously:

1. Open two terminal windows
2. In one terminal: `cd server && npm run dev`
3. In another terminal: `cd client && npm run dev`

## Production Deployment

1. Set up proper environment variables
2. Use a production database (PostgreSQL, MySQL, etc.)
3. Set a strong JWT secret
4. Build the client: `npm run build`
5. Serve the built files with your preferred server

## License

MIT License
