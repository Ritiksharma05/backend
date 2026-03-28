# PIKSORA Setup Guide

## Option 1: Install MongoDB Locally (Recommended for Development)

### Windows:
1. Download MongoDB Community Server:
   https://www.mongodb.com/try/download/community

2. Install with default settings

3. Start MongoDB service:
   ```bash
   net start MongoDB
   ```

4. The app will connect to: `mongodb://localhost:27017/piksora`

### macOS:
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Linux (Ubuntu):
```bash
sudo apt update
sudo apt install -y mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

## Option 2: Use MongoDB Atlas (Cloud - Free Tier)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster (choose FREE tier)
4. Click "Connect" and get your connection string
5. Update `backend/.env`:
   ```
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/piksora?retryWrites=true&w=majority
   ```

## Quick Start

### 1. Start Backend:
```bash
cd backend
npm start
```

### 2. Seed Database (First Time):
```bash
cd backend
npm run seed
```

### 3. Start Frontend:
```bash
cd frontend
npm start
```

### 4. Access the Application:
- Website: http://localhost:3000
- Admin Panel: http://localhost:3000/admin
- API: http://localhost:5000/api

## Admin Login (After Seeding)
- Email: admin@piksora.com
- Password: admin123

## Troubleshooting

### MongoDB Connection Error:
- Make sure MongoDB is running: `net start MongoDB`
- Check your connection string in `.env`
- For Atlas: Check your IP is whitelisted in Atlas dashboard

### Port Already in Use:
- Change PORT in `backend/.env`
- Or kill the process: `netstat -ano | findstr :5000` then `taskkill /PID <pid> /F`