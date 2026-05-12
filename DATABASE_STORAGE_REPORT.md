# 💾 MongoDB Database - Data Storage Report

**Database Name**: `eventhub`  
**Type**: MongoDB (Local - Permanent Storage)  
**Location**: `mongodb://localhost:27017/eventhub`

---

## ✅ YES, ALL USER INFORMATION IS BEING SAVED!

When your backend server is running, **ALL data is automatically saved to MongoDB** including:

---

## 📊 DATABASE COLLECTIONS & DATA SAVED

### 1. 👥 **USERS Collection** (All User Details)

**What Gets Saved:**

| Field | Type | Description | Example |
|-------|------|-------------|---------|
| **_id** | ObjectId | Unique user ID | `69ef6ffa6cf8cbe1b31ad4dc` |
| **name** | String | Full name | `"John Doe"` |
| **email** | String | Email address (unique) | `"john@college.edu"` |
| **password** | String | Encrypted password (bcrypt) | `"$2a$12$..."` (hashed) |
| **role** | String | User role | `"student"`, `"organizer"`, or `"admin"` |
| **eventsAttended** | Number | Events attended count | `13` |
| **badges** | Array | Achievement badges | `["Technical Guru", "Cultural Star"]` |
| **createdAt** | Date | Account creation date | `2024-12-15T10:30:00Z` |
| **updatedAt** | Date | Last update date | `2024-12-20T14:45:00Z` |

**Example User Document:**
```json
{
  "_id": "69ef6ffa6cf8cbe1b31ad4dc",
  "name": "Student User",
  "email": "student@college.edu",
  "password": "$2a$12$hashed_password_here",
  "role": "student",
  "eventsAttended": 13,
  "badges": ["Technical Guru", "Cultural Star"],
  "createdAt": "2024-12-15T10:30:00.000Z",
  "updatedAt": "2024-12-20T14:45:00.000Z"
}
```

**Current Users in Database:**
1. ✅ Admin User (`admin@college.edu`)
2. ✅ Event Organizer (`organizer@college.edu`)
3. ✅ Student User (`student@college.edu`)
4. ✅ All new signups (e.g., `teststudent1777548437519@test.com`)

---

### 2. 🎉 **EVENTS Collection** (All Event Details)

**What Gets Saved:**

| Field | Type | Description |
|-------|------|-------------|
| **_id** | ObjectId | Unique event ID |
| **title** | String | Event name |
| **description** | String | Event description |
| **category** | String | Technical/Cultural/Sports/Workshop |
| **date** | String | Event date |
| **time** | String | Event time |
| **location** | String | Venue location |
| **mapLink** | String | Google Maps link |
| **organizer** | String | Organizer name |
| **capacity** | Number | Maximum attendees |
| **registered** | Number | Current registrations |
| **checkedIn** | Number | Checked-in count |
| **image** | String | Event image URL |
| **status** | String | upcoming/ongoing/completed |
| **resources** | Array | Required resources |
| **sponsors** | Array | Event sponsors |
| **rating** | Number | Event rating (1-5) |
| **approved** | Boolean | Admin approval status |
| **createdBy** | ObjectId | Creator user ID |
| **createdAt** | Date | Creation timestamp |
| **updatedAt** | Date | Last update timestamp |

**Example Event Document:**
```json
{
  "_id": "69ef6ffa6cf8cbe1b31ad4dd",
  "title": "AI & Machine Learning Workshop",
  "description": "Hands-on workshop covering AI fundamentals",
  "category": "Technical",
  "date": "2026-04-25",
  "time": "10:00 AM",
  "location": "Computer Science Block - Room 301",
  "mapLink": "https://maps.google.com/?q=CS+Block",
  "organizer": "Tech Club",
  "capacity": 100,
  "registered": 75,
  "checkedIn": 0,
  "image": "https://images.unsplash.com/photo-...",
  "status": "upcoming",
  "resources": ["Projector", "Mic", "Whiteboard"],
  "sponsors": ["TechCorp", "AI Foundation"],
  "approved": true,
  "createdBy": "69ef6ffa6cf8cbe1b31ad4db",
  "createdAt": "2024-12-10T08:00:00.000Z",
  "updatedAt": "2024-12-15T12:30:00.000Z"
}
```

---

### 3. 🎫 **REGISTRATIONS Collection** (Event Registrations)

**What Gets Saved:**

| Field | Type | Description |
|-------|------|-------------|
| **_id** | ObjectId | Unique registration ID |
| **eventId** | ObjectId | Reference to Event |
| **userId** | ObjectId | Reference to User |
| **studentName** | String | Student's name |
| **studentEmail** | String | Student's email |
| **ticketId** | String | Unique QR code ticket ID |
| **status** | String | confirmed/waitlist |
| **checkedIn** | Boolean | Check-in status |
| **feedback.rating** | Number | Event rating (1-5) |
| **feedback.comment** | String | Feedback comment |
| **createdAt** | Date | Registration timestamp |
| **updatedAt** | Date | Last update timestamp |

**Example Registration Document:**
```json
{
  "_id": "69ef6ffa6cf8cbe1b31ad4de",
  "eventId": "69ef6ffa6cf8cbe1b31ad4dd",
  "userId": "69ef6ffa6cf8cbe1b31ad4dc",
  "studentName": "Student User",
  "studentEmail": "student@college.edu",
  "ticketId": "TKT-1234567890",
  "status": "confirmed",
  "checkedIn": false,
  "feedback": {
    "rating": 5,
    "comment": "Great workshop!"
  },
  "createdAt": "2024-12-15T09:00:00.000Z",
  "updatedAt": "2024-12-20T16:00:00.000Z"
}
```

---

### 4. 🔔 **NOTIFICATIONS Collection** (User Notifications)

**What Gets Saved:**
- Notification ID
- User ID (recipient)
- Title
- Message
- Type (info/success/warning)
- Read status
- Timestamp

---

### 5. 💬 **FEEDBACKS Collection** (Event Feedback)

**What Gets Saved:**
- Feedback ID
- Event ID
- User ID
- Rating (1-5 stars)
- Comment
- Timestamp

---

## 🔐 SECURITY FEATURES

### Password Storage:
- ❌ **NOT stored in plain text**
- ✅ **Encrypted using bcrypt** (12 rounds)
- ✅ Example: `$2a$12$K8Xz...` (irreversible hash)

### Data Validation:
- ✅ Email must be unique
- ✅ Email format validated
- ✅ Password minimum 6 characters
- ✅ Required fields enforced
- ✅ Role validation (student/organizer/admin only)

---

## 📈 DATA PERSISTENCE

### When Data is Saved:

| Action | What Gets Saved | Collection |
|--------|----------------|------------|
| **User Signup** | Name, email, password (hashed), role | `users` |
| **User Login** | Updates lastLogin timestamp | `users` |
| **Create Event** | All event details, creator ID | `events` |
| **Register for Event** | Registration details, ticket ID | `registrations` |
| **Check-in** | Updates checkedIn status | `registrations` |
| **Submit Feedback** | Rating, comment | `feedbacks` |
| **Profile Update** | Updated name, email | `users` |
| **Event Approval** | Updates approved status | `events` |

---

## 💾 DATA RETENTION

**Storage Type**: Permanent (Disk-based)

- ✅ Data survives server restarts
- ✅ Data survives computer restarts
- ✅ Data is stored on your hard drive
- ✅ Data persists until manually deleted

**Location**: 
- Windows: `C:\Program Files\MongoDB\Server\{version}\data\`
- Or custom path configured in MongoDB

---

## 🔍 WHAT YOU CAN SEE IN DATABASE

### Using MongoDB Compass (GUI):
1. Download: https://www.mongodb.com/try/download/compass
2. Connect to: `mongodb://localhost:27017`
3. Open database: `eventhub`
4. View collections: `users`, `events`, `registrations`, etc.

### Using MongoDB Shell:
```bash
mongosh
use eventhub
db.users.find()           # See all users
db.events.find()          # See all events
db.registrations.find()   # See all registrations
```

---

## 📊 CURRENT DATA STATUS

Based on your system:

### Users Saved:
- ✅ 1 Admin account
- ✅ 1 Organizer account
- ✅ 1 Student account (seed data)
- ✅ 2+ Test accounts (from signup tests)
- ✅ Any new signups you create

### Events Saved:
- ✅ 1 Seed event (AI & ML Workshop)
- ✅ Any events created by organizers

### Registrations Saved:
- ✅ All student event registrations
- ✅ Ticket IDs for QR codes
- ✅ Check-in status

---

## ✅ SUMMARY

### What Gets Saved:
1. ✅ **User Details**: Name, email, password (encrypted), role, badges, events attended
2. ✅ **Event Details**: Title, description, date, time, location, capacity, registrations
3. ✅ **Registrations**: Student registrations with unique ticket IDs
4. ✅ **Feedback**: Ratings and comments
5. ✅ **Notifications**: User notifications
6. ✅ **Timestamps**: Creation and update times for everything

### Data Security:
- ✅ Passwords encrypted (bcrypt)
- ✅ Unique constraints (no duplicate emails)
- ✅ Validation on all fields
- ✅ Role-based access control

### Data Persistence:
- ✅ Permanent storage (not temporary)
- ✅ Survives restarts
- ✅ Stored on disk
- ✅ Can be backed up

---

## 🎯 CONCLUSION

**YES! ALL user information and system data is being saved permanently in MongoDB!**

Every action (signup, login, event creation, registration, check-in, feedback) is automatically saved to the database and persists permanently.

---

**To verify your data**, start the backend server and use MongoDB Compass or the MongoDB shell to browse your `eventhub` database collections.
