# EventHub - MERN Stack Architecture

## ✅ YES! This Project Uses the MERN Stack

**MERN** = **M**ongoDB + **E**xpress + **R**eact + **N**ode.js

---

## 🎯 What is MERN Stack?

MERN is a popular full-stack JavaScript framework consisting of four technologies:

```
┌─────────────────────────────────────────────────────────────┐
│                      MERN STACK                              │
├─────────────────────────────────────────────────────────────┤
│  M  │  MongoDB      │  Database (NoSQL)                     │
│  E  │  Express.js   │  Backend Framework                    │
│  R  │  React        │  Frontend Library                     │
│  N  │  Node.js      │  JavaScript Runtime                   │
└─────────────────────────────────────────────────────────────┘
```

---

## 📊 MERN Stack in Your Project

### **M** - MongoDB (Database Layer)

**Location**: `backend/models/` + MongoDB Server

**What it does**:
- Stores all data (users, events, registrations, notifications, feedbacks)
- NoSQL database (document-based)
- Flexible schema with Mongoose ODM

**In Your Project**:
```javascript
// backend/models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String
});

module.exports = mongoose.model('User', userSchema);
```

**Files**:
- `backend/config/db.js` - MongoDB connection
- `backend/models/*.js` - 5 Mongoose schemas
- Database: `mongodb://localhost:27017/eventhub`

**Collections**:
- users
- events
- registrations
- notifications
- feedbacks

---

### **E** - Express.js (Backend Framework)

**Location**: `backend/server.js` + `backend/routes/` + `backend/controllers/`

**What it does**:
- Handles HTTP requests (GET, POST, PUT, DELETE)
- Routes API endpoints
- Middleware for authentication & error handling
- Connects frontend to database

**In Your Project**:
```javascript
// backend/server.js
const express = require('express');
const app = express();

app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/registrations', registrationRoutes);

app.listen(5000, () => console.log('Server running on port 5000'));
```

**Files**:
- `backend/server.js` - Express app setup
- `backend/routes/*.js` - 6 route files
- `backend/controllers/*.js` - 6 controller files
- `backend/middleware/*.js` - Auth & error handling

**API Endpoints**: 25+ RESTful endpoints

---

### **R** - React (Frontend Library)

**Location**: `src/app/` + `src/main.jsx`

**What it does**:
- Builds user interface
- Handles user interactions
- Manages application state
- Communicates with backend via API calls

**In Your Project**:
```javascript
// src/app/App.jsx
import { RouterProvider } from 'react-router-dom';
import { AuthProvider } from './lib/auth.jsx';

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
```

**Files**:
- `src/app/App.jsx` - Root component
- `src/app/pages/*.jsx` - 8 page components
- `src/app/components/*.jsx` - 50+ UI components
- `src/app/lib/auth.jsx` - Auth context
- `src/app/lib/api.js` - Axios API client

**Pages**: Dashboard, Events, Scanner, Leaderboard, Notifications, Profile, Settings, Feedback

---

### **N** - Node.js (JavaScript Runtime)

**Location**: Backend runtime environment

**What it does**:
- Runs JavaScript on the server
- Executes Express.js backend
- Handles asynchronous operations
- Manages npm packages

**In Your Project**:
```json
// backend/package.json
{
  "name": "eventhub-backend",
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^8.3.4",
    "jsonwebtoken": "^9.0.2",
    "bcryptjs": "^2.4.3"
  }
}
```

**Runtime**: Node.js v20.20.0

**Package Manager**: npm

**Scripts**:
- `npm run dev` - Start development server
- `npm run seed` - Seed database

---

## 🔄 MERN Stack Data Flow

### Request Flow (Frontend → Backend → Database)

```
┌──────────────┐
│   REACT      │  User clicks "Register for Event"
│  (Frontend)  │
└──────┬───────┘
       │ HTTP POST /api/registrations
       │ { eventId: "..." }
       ▼
┌──────────────┐
│   EXPRESS    │  Route: POST /api/registrations
│  (Backend)   │  Controller: registerForEvent()
└──────┬───────┘
       │ Mongoose query
       │ Registration.create({ ... })
       ▼
┌──────────────┐
│   MONGODB    │  Insert document into registrations collection
│  (Database)  │  Generate unique ticket ID
└──────┬───────┘
       │ Return saved document
       ▼
┌──────────────┐
│   EXPRESS    │  Send response
│  (Backend)   │  { success: true, registration: {...} }
└──────┬───────┘
       │ HTTP 201 Created
       ▼
┌──────────────┐
│   REACT      │  Update UI
│  (Frontend)  │  Show success toast
└──────────────┘
```

---

## 🏗️ MERN Architecture in Your Project

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT SIDE (Browser)                     │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              REACT (Port 5173)                       │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐          │   │
│  │  │Dashboard │  │  Events  │  │ Scanner  │  ...     │   │
│  │  └──────────┘  └──────────┘  └──────────┘          │   │
│  │                                                       │   │
│  │  ┌─────────────────────────────────────────┐        │   │
│  │  │  Axios API Client (HTTP Requests)       │        │   │
│  │  └─────────────────────────────────────────┘        │   │
│  └─────────────────────────────────────────────────────┘   │
│                           │                                  │
│                           │ HTTP/REST API                    │
│                           │ (JSON)                           │
└───────────────────────────┼──────────────────────────────────┘
                            │
┌───────────────────────────┼──────────────────────────────────┐
│                    SERVER SIDE (Node.js)                     │
├───────────────────────────┼──────────────────────────────────┤
│                           ▼                                  │
│  ┌─────────────────────────────────────────────────────┐   │
│  │           EXPRESS.JS (Port 5000)                     │   │
│  │  ┌──────────────────────────────────────────────┐   │   │
│  │  │  Middleware (CORS, Auth, Error Handler)      │   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  │  ┌──────────────────────────────────────────────┐   │   │
│  │  │  Routes (auth, events, registrations, etc)   │   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  │  ┌──────────────────────────────────────────────┐   │   │
│  │  │  Controllers (Business Logic)                │   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  │  ┌──────────────────────────────────────────────┐   │   │
│  │  │  Mongoose Models (Schema Definitions)        │   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────┘   │
│                           │                                  │
│                           │ Mongoose ODM                     │
│                           │                                  │
└───────────────────────────┼──────────────────────────────────┘
                            │
┌───────────────────────────┼──────────────────────────────────┐
│                    DATABASE LAYER                            │
├───────────────────────────┼──────────────────────────────────┤
│                           ▼                                  │
│  ┌─────────────────────────────────────────────────────┐   │
│  │         MONGODB (Port 27017)                         │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐          │   │
│  │  │  users   │  │  events  │  │  regs    │  ...     │   │
│  │  └──────────┘  └──────────┘  └──────────┘          │   │
│  │                                                       │   │
│  │  Database: eventhub                                  │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 💻 MERN Stack Code Examples from Your Project

### 1. MongoDB (Database)

```javascript
// backend/models/Event.js
const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, enum: ['Technical', 'Cultural', 'Sports', 'Workshop'] },
  capacity: { type: Number, required: true },
  registered: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);
```

### 2. Express (Backend API)

```javascript
// backend/routes/events.js
const express = require('express');
const router = express.Router();
const { getEvents, createEvent } = require('../controllers/eventController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, getEvents);
router.post('/', protect, authorize('organizer', 'admin'), createEvent);

module.exports = router;
```

```javascript
// backend/controllers/eventController.js
const Event = require('../models/Event');

const getEvents = async (req, res) => {
  const events = await Event.find();
  res.json({ success: true, events });
};

const createEvent = async (req, res) => {
  const event = await Event.create(req.body);
  res.status(201).json({ success: true, event });
};
```

### 3. React (Frontend)

```javascript
// src/app/pages/Events.jsx
import { useState, useEffect } from 'react';
import api from '../lib/api';

export default function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      const res = await api.get('/events');
      setEvents(res.data.events);
    };
    fetchEvents();
  }, []);

  return (
    <div>
      {events.map(event => (
        <div key={event._id}>{event.title}</div>
      ))}
    </div>
  );
}
```

### 4. Node.js (Runtime)

```javascript
// backend/server.js
require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

connectDB(); // Connect to MongoDB

const app = express();
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/events', require('./routes/events'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

---

## 🔗 How MERN Components Communicate

### Example: User Login Flow

1. **React (Frontend)**:
```javascript
const login = async (email, password) => {
  const res = await api.post('/auth/login', { email, password });
  return res.data;
};
```

2. **Express (Backend Route)**:
```javascript
router.post('/login', login);
```

3. **Express (Backend Controller)**:
```javascript
const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  // ... validation logic
  res.json({ success: true, token, user });
};
```

4. **MongoDB (Database)**:
```javascript
User.findOne({ email: 'student@college.edu' })
// Returns user document from database
```

---

## 📦 MERN Stack Dependencies

### Backend (Node.js + Express + MongoDB)
```json
{
  "dependencies": {
    "express": "^4.18.2",        // E - Express framework
    "mongoose": "^8.3.4",        // M - MongoDB ODM
    "jsonwebtoken": "^9.0.2",    // JWT authentication
    "bcryptjs": "^2.4.3",        // Password hashing
    "cors": "^2.8.5",            // Cross-origin requests
    "dotenv": "^16.4.5"          // Environment variables
  }
}
```

### Frontend (React)
```json
{
  "dependencies": {
    "react": "18.3.1",           // R - React library
    "react-dom": "18.3.1",       // React DOM
    "react-router-dom": "^7.14.2", // Routing
    "axios": "latest",           // HTTP client (connects to Express)
    "recharts": "2.15.2"         // Charts
  }
}
```

---

## 🚀 MERN Stack Advantages in Your Project

### 1. **Single Language (JavaScript)**
- Frontend: JavaScript (React)
- Backend: JavaScript (Node.js)
- Database queries: JavaScript (Mongoose)
- Easy to learn and maintain

### 2. **JSON Everywhere**
- MongoDB stores JSON documents
- Express sends/receives JSON
- React works with JSON
- No data conversion needed

### 3. **Fast Development**
- Reusable components (React)
- RESTful API (Express)
- Flexible schema (MongoDB)
- Large ecosystem (npm)

### 4. **Scalable**
- React: Component-based architecture
- Express: Middleware pattern
- MongoDB: Horizontal scaling
- Node.js: Non-blocking I/O

### 5. **Active Community**
- Millions of npm packages
- Extensive documentation
- Large developer community
- Regular updates

---

## 📊 MERN vs Other Stacks

| Stack | Frontend | Backend | Database |
|-------|----------|---------|----------|
| **MERN** | React | Express + Node.js | MongoDB |
| MEAN | Angular | Express + Node.js | MongoDB |
| MEVN | Vue | Express + Node.js | MongoDB |
| LAMP | PHP | Apache + PHP | MySQL |
| Django | Django Templates | Django + Python | PostgreSQL |

**Your project uses MERN** ✅

---

## 🎯 MERN Stack File Structure in Your Project

```
Event Management System using Dashboard/
│
├── backend/                    # E + N (Express + Node.js)
│   ├── models/                # M (MongoDB schemas)
│   │   ├── User.js
│   │   ├── Event.js
│   │   ├── Registration.js
│   │   ├── Notification.js
│   │   └── Feedback.js
│   ├── routes/                # E (Express routes)
│   ├── controllers/           # E (Express controllers)
│   ├── middleware/            # E (Express middleware)
│   ├── config/
│   │   └── db.js             # M (MongoDB connection)
│   └── server.js             # E + N (Express app)
│
└── src/                       # R (React)
    ├── app/
    │   ├── pages/            # R (React pages)
    │   ├── components/       # R (React components)
    │   ├── lib/
    │   │   ├── auth.jsx      # R (React context)
    │   │   └── api.js        # R → E (Axios connects React to Express)
    │   ├── App.jsx           # R (React root)
    │   └── routes.jsx        # R (React Router)
    └── main.jsx              # R (React entry)
```

---

## ✅ MERN Stack Checklist in Your Project

### MongoDB ✅
- [x] MongoDB installed and running
- [x] Mongoose ODM integrated
- [x] 5 collections created
- [x] Schemas defined with validation
- [x] Indexes created
- [x] Relationships established
- [x] Seed data available

### Express ✅
- [x] Express server running on port 5000
- [x] 25+ RESTful API endpoints
- [x] Middleware (CORS, Auth, Error handling)
- [x] Routes organized by feature
- [x] Controllers with business logic
- [x] JWT authentication
- [x] Role-based authorization

### React ✅
- [x] React 18 with hooks
- [x] 8 main pages
- [x] 50+ reusable components
- [x] React Router for navigation
- [x] Context API for state management
- [x] Axios for API calls
- [x] Responsive design
- [x] Loading states & error handling

### Node.js ✅
- [x] Node.js v20 runtime
- [x] npm package manager
- [x] Environment variables (.env)
- [x] Development scripts
- [x] Production build ready
- [x] Error handling
- [x] Async/await patterns

---

## 🎓 Learning Resources for MERN Stack

### Official Documentation
- **MongoDB**: https://docs.mongodb.com/
- **Express**: https://expressjs.com/
- **React**: https://react.dev/
- **Node.js**: https://nodejs.org/docs/

### Your Project as Learning Material
- Study `backend/server.js` for Express setup
- Study `src/app/pages/*.jsx` for React patterns
- Study `backend/models/*.js` for MongoDB schemas
- Study `backend/controllers/*.js` for business logic

---

## 🚀 Summary

### Your Project is a Complete MERN Stack Application

✅ **M** - MongoDB (5 collections, fully integrated)  
✅ **E** - Express.js (25+ API endpoints, middleware)  
✅ **R** - React (8 pages, 50+ components)  
✅ **N** - Node.js (Runtime environment)  

### Additional Technologies
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **shadcn/ui** - UI components

### Architecture
- **Frontend**: React (Port 5173)
- **Backend**: Express + Node.js (Port 5000)
- **Database**: MongoDB (Port 27017)
- **Communication**: RESTful API (JSON)

---

**Your project is a production-ready MERN stack application!** 🎉
