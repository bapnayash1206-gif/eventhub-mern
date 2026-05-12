# EventHub - Quick Start Guide

## 🚀 Starting the Application

### Option 1: Using the Batch File (Easiest)
1. Double-click `START_EVENTHUB.bat`
2. Two terminal windows will open (Backend + Frontend)
3. Wait 10 seconds
4. Open your browser to: **http://localhost:5173**

### Option 2: Manual Start
Open **two separate PowerShell/CMD windows**:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

Then open: **http://localhost:5173**

---

## 🛑 Stopping the Application

### Option 1: Using the Batch File
Double-click `STOP_EVENTHUB.bat`

### Option 2: Manual Stop
- Press `Ctrl+C` in both terminal windows
- Or close the terminal windows

---

## 🔐 Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@college.edu | admin123 |
| **Organizer** | organizer@college.edu | organizer123 |
| **Student** | student@college.edu | student123 |

---

## 🏗️ Tech Stack

### Backend
- Node.js + Express
- MongoDB (localhost:27017)
- JWT Authentication
- Mongoose ODM
- bcryptjs for password hashing

### Frontend
- React 18 + Vite
- React Router v7
- Tailwind CSS v4
- shadcn/ui components
- Axios for API calls
- Recharts for data visualization
- jsPDF for certificate generation

---

## 📁 Project Structure

```
Event Management System using Dashboard/
├── backend/
│   ├── config/          # Database connection
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth & error handling
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API endpoints
│   ├── .env             # Environment variables
│   ├── server.js        # Express server entry
│   └── seed.js          # Database seeder
├── src/
│   ├── app/
│   │   ├── components/  # React components
│   │   ├── lib/         # Auth & API utilities
│   │   ├── pages/       # Application pages
│   │   ├── App.jsx      # Root component
│   │   └── routes.jsx   # React Router config
│   ├── styles/          # CSS files
│   └── main.jsx         # React entry point
├── START_EVENTHUB.bat   # Start script
└── STOP_EVENTHUB.bat    # Stop script
```

---

## 🔧 Troubleshooting

### Port Already in Use Error

**Backend (Port 5000):**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

**Frontend (Port 5173):**
```bash
netstat -ano | findstr :5173
taskkill /PID <PID_NUMBER> /F
```

Or just run `STOP_EVENTHUB.bat`

### Browser Shows Old Cached Version
1. Press `Ctrl + Shift + R` (hard refresh)
2. Or press `Ctrl + Shift + Delete` → Clear cache
3. Or open in Incognito mode

### MongoDB Connection Error
Make sure MongoDB is running:
```bash
mongod --version
```
If not installed, download from: https://www.mongodb.com/try/download/community

---

## 📊 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/me` - Update profile
- `GET /api/auth/leaderboard` - Get student rankings

### Events
- `GET /api/events` - Get all events
- `GET /api/events/stats` - Get dashboard stats
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create event (organizer/admin)
- `PUT /api/events/:id` - Update event (organizer/admin)
- `PUT /api/events/:id/approve` - Approve event (admin)
- `DELETE /api/events/:id` - Delete event (admin)

### Registrations
- `POST /api/registrations` - Register for event (student)
- `GET /api/registrations/me` - Get my registrations
- `POST /api/registrations/:id/feedback` - Submit feedback (student)

### Scanner
- `POST /api/scanner/checkin` - Check-in attendee (organizer/admin)
- `GET /api/scanner/stats` - Get scanner stats (organizer/admin)

### Notifications
- `GET /api/notifications` - Get my notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `PUT /api/notifications/read-all` - Mark all as read

### Feedback
- `POST /api/feedback` - Submit general feedback
- `GET /api/feedback` - Get all feedback (admin)

---

## 🎯 Features by Role

### Student
✅ Browse and search events  
✅ Register for approved events  
✅ View registration status (confirmed/waitlist)  
✅ Check-in at events (via organizer scanner)  
✅ Download PDF certificates for attended events  
✅ Submit event feedback and ratings  
✅ View leaderboard and personal stats  
✅ Receive notifications  
✅ Update profile  

### Organizer
✅ All student features  
✅ Create and manage events  
✅ Scan tickets and check-in attendees  
✅ View event resources and requirements  
✅ Export event reports (CSV)  
✅ View live attendance tracker  
✅ Access scanner statistics  

### Admin
✅ All organizer features  
✅ Approve/reject pending events  
✅ Delete events  
✅ View all feedback submissions  
✅ Full system access  

---

## 🗄️ Database Schema

### Users
- name, email, password (hashed)
- role: student | organizer | admin
- eventsAttended, badges

### Events
- title, description, category, date, time, location
- capacity, registered, checkedIn
- status: upcoming | ongoing | completed
- approved (boolean)
- resources, sponsors, rating

### Registrations
- eventId, userId, ticketId
- status: confirmed | waitlist
- checkedIn (boolean)
- feedback: { rating, comment }

### Notifications
- userId, type, message, read

### Feedbacks
- userId, category, rating, message

---

## 📝 Notes

- All passwords are hashed with bcrypt (12 rounds)
- JWT tokens expire in 7 days
- CORS is configured for localhost:5173, 5174, 5175
- MongoDB runs on default port 27017
- Backend runs on port 5000
- Frontend runs on port 5173 (or 5174 if 5173 is busy)

---

## 🔄 Resetting the Database

To reset and reseed the database:
```bash
cd backend
npm run seed
```

This will:
- Clear all existing data
- Create 3 demo users (admin, organizer, student)
- Create 4 sample events

---

## 📧 Support

For issues or questions, check the troubleshooting section above or review the error logs in the terminal windows.

---

**Built with ❤️ for College Event Management**
