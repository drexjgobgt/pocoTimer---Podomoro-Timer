# 🐱 PocaTimer - Cute Pomodoro Timer

A delightful and productive Pomodoro timer application featuring Poca the Cat! Built with React, Tailwind CSS, Node.js, Express, and MongoDB.

![PocaTimer](https://img.shields.io/badge/Status-Complete-success)
![React](https://img.shields.io/badge/React-18-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen)
![PWA](https://img.shields.io/badge/PWA-Enabled-purple)

## ✨ Features

### 🎯 Core Features
- **Pomodoro Timer** - 25/5/15 minute focus/break sessions with visual progress ring
- **Smart Reminders** - Browser notifications to keep you on track
- **Calendar View** - Productivity heatmap showing your study sessions
- **Daily Motivation** - Inspiring quotes to keep you motivated
- **Streak Tracker** - Track your consistency with achievement badges

### 🎨 Design
- Cute pastel color theme (pink, purple, blue, mint)
- Glassmorphism effects for modern UI
- Smooth animations and transitions
- Fully responsive (mobile, tablet, desktop)
- Animated mascot (Poca the Cat) 🐱

### 🔊 Sound Effects
- Different sounds for focus vs break completion
- Volume control
- Mute toggle button

### 📱 PWA Support
- Install to home screen
- Offline functionality
- Service worker caching
- Background sync (when online)

### 🔐 Backend Features
- User authentication (JWT)
- Data sync across devices
- MongoDB database
- RESTful API

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd pocatimer
```

2. **Install Frontend Dependencies**
```bash
cd client
npm install
```

3. **Install Backend Dependencies**
```bash
cd ../server
npm install
```

4. **Configure Environment Variables**

Create `.env` file in `server/` directory:
```env
MONGODB_URI=mongodb://localhost:27017/pocatimer
JWT_SECRET=your_secret_key_here
PORT=3000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

5. **Start MongoDB**
```bash
# If using local MongoDB
mongod
```

6. **Start Backend Server**
```bash
cd server
npm run dev
```

7. **Start Frontend**
```bash
cd client
npm run dev
```

8. **Open Browser**
```
http://localhost:5173
```

## 📁 Project Structure

```
pocatimer/
├── client/                 # React frontend
│   ├── public/
│   │   ├── sounds/        # Sound effects
│   │   ├── icons/         # PWA icons
│   │   ├── manifest.json  # PWA manifest
│   │   └── service-worker.js
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── context/       # State management
│   │   ├── utils/         # Helper functions
│   │   └── index.css      # Global styles
│   └── package.json
├── server/                # Express backend
│   ├── config/           # Database config
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── middleware/       # Auth middleware
│   ├── server.js         # Main server file
│   └── package.json
└── README.md
```

## 🎯 Usage

### Timer
1. Click **Start** to begin a 25-minute focus session
2. Timer will automatically switch to break mode
3. Complete 4 focus sessions for a long break

### Reminders
1. Click **Add Reminder** button
2. Fill in title, description, time
3. Choose repeat option (none, daily, weekly)
4. Get browser notifications at scheduled time

### Calendar
- View your productivity heatmap
- See session statistics
- Track daily progress

### Streak Tracker
- Maintain daily streaks
- Unlock achievement badges
- View total sessions and longest streak

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Sessions
- `POST /api/sessions` - Create session (protected)
- `GET /api/sessions` - Get user sessions (protected)
- `GET /api/sessions/stats` - Get statistics (protected)

### Reminders
- `POST /api/reminders` - Create reminder (protected)
- `GET /api/reminders` - Get reminders (protected)
- `PUT /api/reminders/:id` - Update reminder (protected)
- `DELETE /api/reminders/:id` - Delete reminder (protected)

### Streaks
- `GET /api/streaks` - Get streak data (protected)
- `POST /api/streaks/achievement` - Unlock achievement (protected)

## 🎨 Color Palette

```css
Poca Pink:   #FF75A0 → #B34060
Poca Purple: #B499FF → #7847B3
Poca Blue:   #38BDF8 → #0C4A6E
Poca Mint:   #2DD4BF → #134E4A
Poca Peach:  #FB923C → #7C2D12
```

## 🛠️ Technologies

### Frontend
- React 18
- Vite
- Tailwind CSS 3
- React Router DOM
- Context API
- Service Worker API

### Backend
- Node.js
- Express
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- CORS

## 📝 Notes

### Sound Files
The placeholder sound files need to be replaced with actual MP3 files. You can:
- Use free sounds from [Freesound.org](https://freesound.org/)
- Create custom sounds
- Use notification sounds from your system

### PWA Icons
Generate PWA icons in various sizes (72x72, 96x96, 128x128, 144x144, 152x152, 192x192, 384x384, 512x512) and place them in `client/public/icons/`.

### MongoDB
- For local development: Install MongoDB locally
- For production: Use MongoDB Atlas (cloud)

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd client
npm run build
# Deploy dist/ folder
```

### Backend (Heroku/Railway)
```bash
cd server
# Set environment variables
# Deploy server.js
```

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT License

## 🐱 About Poca

Poca is your friendly study companion who:
- Changes mood based on your activity
- Provides motivational support
- Celebrates your achievements
- Keeps you company during study sessions

---

**Made with 💖 and ☕ by PocaTimer Team**

Enjoy your productive study sessions! 🎯✨
