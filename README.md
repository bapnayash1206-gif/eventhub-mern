# 🎉 EventHub - Event Management System

A full-stack event management platform built with the MERN stack, featuring real-time attendance tracking, gamification badges, QR code scanning, and comprehensive analytics.

## 🌐 Live Demo

- **Frontend:** [Coming Soon - Deploy to Vercel]
- **Backend API:** [Coming Soon - Deploy to Vercel]

## 📸 Screenshots

[Add screenshots of your application here]

## ✨ Features

### 👥 User Roles
- **Students** - Register for events, check-in with QR codes, earn badges
- **Organizers** - Create and manage events, scan QR codes, track attendance
- **Admins** - Full system control, user management, analytics dashboard

### 🎯 Core Features
- **Event Management** - Create, edit, approve, and manage events
- **QR Code Check-in** - Fast attendance tracking with QR code scanning
- **Real-time Dashboard** - Live attendance tracking and analytics
- **Gamification System** - 12 unique badges across 3 categories
- **Notification System** - Real-time notifications for registrations and check-ins
- **Feedback System** - Collect and analyze event feedback
- **Leaderboard** - Competitive rankings based on participation
- **Profile Management** - User profiles with badge showcase
- **Dark/Light Theme** - Customizable UI theme with system preference detection

### 🏆 Badge System
- **Attendance Badges:** Newbie, Regular, Enthusiast, Legend
- **Category Badges:** Tech Guru, Culture Star, Sports Champion, Workshop Master
- **Special Badges:** Early Bird, Streak Master, Feedback Hero, VIP

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **Recharts** - Data visualization
- **Motion** - Animations
- **React Router** - Navigation

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Multer** - File uploads

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or pnpm

## 🚀 Local Installation

### 1. Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/eventhub-mern.git
cd eventhub-mern
```

### 2. Setup Backend

```bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Edit .env with your MongoDB connection string
# MONGO_URI=mongodb://localhost:27017/eventhub
# JWT_SECRET=your_secret_key

# Seed database with initial data
npm run seed

# Start backend server
npm run dev
```

Backend runs on `http://localhost:5000`

### 3. Setup Frontend

```bash
# From project root
npm install

# Start frontend development server
npm run dev
```

Frontend runs on `http://localhost:5173`

## 🔑 Default Login Credentials

### Admin
- Email: `admin@college.edu`
- Password: `admin123`

### Organizer
- Email: `organizer@college.edu`
- Password: `organizer123`

### Student
- Email: `student@college.edu`
- Password: `student123`

## 📁 Project Structure

```
eventhub-mern/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Auth & error handling
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── services/        # Business logic (badges)
│   ├── uploads/         # File uploads
│   └── server.js        # Express server
├── src/
│   ├── app/
│   │   ├── components/  # React components
│   │   ├── lib/         # Utilities (auth, api, theme)
│   │   ├── pages/       # Page components
│   │   ├── App.jsx      # Main app component
│   │   └── routes.jsx   # Route definitions
│   └── styles/          # Global styles
├── .gitignore
├── vercel.json          # Vercel deployment config
└── package.json
```

## 🌐 Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions on deploying to Vercel and MongoDB Atlas.

### Quick Deploy Steps:
1. Create MongoDB Atlas cluster
2. Push code to GitHub
3. Deploy backend to Vercel
4. Deploy frontend to Vercel
5. Configure environment variables

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
ALLOWED_ORIGINS=http://localhost:5173,https://your-frontend.vercel.app
```

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:5000
```

## 📊 Database Schema

### Collections:
- **users** - User accounts, badges, stats
- **events** - Event details, capacity, attendance
- **registrations** - User event registrations
- **notifications** - User notifications
- **feedback** - Event feedback and ratings

## 🎨 Features Showcase

### Dashboard
- Real-time attendance tracking
- Event statistics with charts
- Upcoming events list
- Badge showcase

### Event Management
- Create/edit events with rich details
- Image uploads
- Capacity management
- Approval workflow (admin)

### QR Code System
- Generate unique QR codes per registration
- Fast mobile scanning
- Instant check-in confirmation
- Badge awarding on check-in

### Gamification
- Automatic badge awarding
- 12 unique achievement badges
- Streak tracking
- Leaderboard rankings

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Your Name - [GitHub Profile](https://github.com/YOUR_USERNAME)

## 🙏 Acknowledgments

- Design inspiration from Figma community
- shadcn/ui for beautiful components
- MongoDB Atlas for cloud database
- Vercel for hosting platform

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Built with ❤️ using MERN Stack**
