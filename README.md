# REST API Backend System

A simple Node.js REST API backend using Express, MongoDB, and JWT authentication.

## Features

- User authentication and authorization
- Product management
- Cart and order handling
- Address management
- MongoDB via Mongoose

## Getting Started

### Prerequisites

- Node.js 18 or newer
- MongoDB connection URI

### Install dependencies

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root with values like:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/yourdbname
JWT_SECRET=your_jwt_secret
```

### Run the server

```bash
npm start
```

## Project Structure

- `server.js` - application entry point
- `config/db.js` - MongoDB connection setup
- `controllers/` - request handlers
- `routes/` - API routes
- `models/` - Mongoose models
- `middleware/` - request middleware

## Notes

- This app uses ES modules (`type": "module"` in `package.json`).
- Do not commit sensitive values such as `.env` or `node_modules`.
