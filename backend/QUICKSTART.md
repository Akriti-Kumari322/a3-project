# Backend Server - Quick Start Guide

## Prerequisites
1. **Node.js** (v14 or higher) - Download from https://nodejs.org/
2. **MongoDB** - Download from https://www.mongodb.com/try/download/community

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start MongoDB
Make sure MongoDB is running on your system:
- **Windows**: MongoDB should start automatically after installation
- **Mac/Linux**: Run `mongod` in terminal

### 3. Start the Server

**Development mode (recommended):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on http://localhost:5000

## Verify Server is Running

Open your browser and visit:
- http://localhost:5000/api/health
- http://localhost:5000/api/test

You should see JSON responses confirming the server is running.

## Common Issues & Solutions

### Issue: "npm: command not found"
**Solution:** Install Node.js from https://nodejs.org/

### Issue: "MongoDB connection error"
**Solution:** 
1. Make sure MongoDB is installed
2. Start MongoDB service:
   - Windows: Check Services app for "MongoDB Server"
   - Mac: `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`

### Issue: Port 5000 already in use
**Solution:** Change PORT in .env file to another port (e.g., 5001)

### Issue: Email service errors
**Solution:** Email errors won't stop the server. Update EMAIL_* variables in .env if you want email functionality.

## Environment Variables

Edit `.env` file to configure:
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for authentication
- `EMAIL_*` - Email service configuration (optional)

## API Endpoints

- `GET /api/health` - Health check
- `POST /api/contact` - Submit contact form
- `POST /api/careers/apply` - Submit job application
- `POST /api/services/request` - Request a service
- `POST /api/admin/login` - Admin login
- `POST /api/employee/login` - Employee login

## Creating Admin Account

Run this command to create an admin account:
```bash
node scripts/createAdmin.js
```

## Need Help?

Check the logs in the terminal for detailed error messages.
