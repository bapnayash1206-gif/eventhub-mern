# EventHub - Database Quick Reference

## ✅ YOU ALREADY HAVE A COMPLETE DATABASE!

Your project has **MongoDB fully integrated** with 5 collections and all CRUD operations working.

---

## 📊 5 Collections

| Collection | Documents | Purpose |
|------------|-----------|---------|
| **users** | 3+ | Store user accounts (student/organizer/admin) |
| **events** | 4+ | Store all events with details |
| **registrations** | 3+ | Store event registrations & tickets |
| **notifications** | 3+ | Store user notifications |
| **feedbacks** | 0+ | Store general feedback |

---

## 🔗 How They Connect

```
USERS ──┬── creates ──► EVENTS
        │
        ├── registers ──► REGISTRATIONS ◄── belongs to ── EVENTS
        │
        ├── receives ──► NOTIFICATIONS
        │
        └── submits ──► FEEDBACKS
```

---

## 📁 Database Files

```
backend/
├── config/db.js           ← MongoDB connection
├── models/
│   ├── User.js           ← User schema
│   ├── Event.js          ← Event schema
│   ├── Registration.js   ← Registration schema
│   ├── Notification.js   ← Notification schema
│   └── Feedback.js       ← Feedback schema
└── seed.js               ← Database seeder
```

---

## 🌱 Seed Database

Reset and populate with demo data:

```bash
cd backend
npm run seed
```

Creates:
- 3 users (admin, organizer, student)
- 4 events (Technical, Cultural, Sports, Workshop)

---

## 🔍 View Your Database

### Option 1: MongoDB Compass (GUI)
1. Download: https://www.mongodb.com/try/download/compass
2. Connect: `mongodb://localhost:27017`
3. Database: `eventhub`

### Option 2: Command Line
```bash
mongosh
use eventhub
db.users.find()
db.events.find()
db.registrations.find()
```

---

## 🔐 Security Features

✅ Passwords hashed with bcrypt (12 rounds)  
✅ Password field never returned in queries  
✅ Email uniqueness enforced  
✅ Ticket ID uniqueness enforced  
✅ Schema validation on all models  

---

## 📈 Sample Data

### User Document
```json
{
  "name": "Student User",
  "email": "student@college.edu",
  "role": "student",
  "eventsAttended": 13,
  "badges": ["Technical Guru"]
}
```

### Event Document
```json
{
  "title": "AI Workshop",
  "category": "Technical",
  "capacity": 100,
  "registered": 77,
  "checkedIn": 1,
  "approved": true
}
```

### Registration Document
```json
{
  "ticketId": "TKT-TE-H06MCG",
  "status": "confirmed",
  "checkedIn": true,
  "feedback": {
    "rating": 5,
    "comment": "Great!"
  }
}
```

---

## 🚀 Database is Working!

When you run `START_EVENTHUB.bat`, you'll see:

```
MongoDB Connected: localhost
Server running on http://localhost:5000
```

This means your database is connected and ready!

---

## 📚 Full Documentation

- **DATABASE_DOCUMENTATION.md** - Complete database guide
- **DATABASE_ER_DIAGRAM.md** - Visual relationships
- **TEST_REPORT.md** - All features tested

---

## ✅ Summary

Your database is:
- ✅ Installed (MongoDB)
- ✅ Connected (via Mongoose)
- ✅ Seeded (demo data ready)
- ✅ Working (all CRUD operations)
- ✅ Secure (password hashing)
- ✅ Validated (schema validation)
- ✅ Indexed (email, ticketId)
- ✅ Production-ready

**No additional setup needed!**
