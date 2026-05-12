# EventHub - Database ER Diagram

## Entity Relationship Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                         EVENTHUB DATABASE                            │
│                     mongodb://localhost:27017                        │
└─────────────────────────────────────────────────────────────────────┘


┌──────────────────────┐
│       USERS          │
├──────────────────────┤
│ _id (PK)            │◄────────┐
│ name                │         │
│ email (UNIQUE)      │         │
│ password (HASHED)   │         │
│ role                │         │
│ eventsAttended      │         │
│ badges []           │         │
│ createdAt           │         │
│ updatedAt           │         │
└──────────────────────┘         │
         │                       │
         │ creates               │ userId (FK)
         │                       │
         ▼                       │
┌──────────────────────┐         │
│       EVENTS         │         │
├──────────────────────┤         │
│ _id (PK)            │◄────┐   │
│ title               │     │   │
│ description         │     │   │
│ category            │     │   │
│ date                │     │   │
│ time                │     │   │
│ location            │     │   │
│ mapLink             │     │   │
│ organizer           │     │   │
│ capacity            │     │   │
│ registered          │     │   │
│ checkedIn           │     │   │
│ image               │     │   │
│ status              │     │   │
│ resources []        │     │   │
│ sponsors []         │     │   │
│ rating              │     │   │
│ approved            │     │   │
│ createdBy (FK)      │─────┘   │
│ createdAt           │         │
│ updatedAt           │         │
└──────────────────────┘         │
         │                       │
         │ eventId (FK)          │
         │                       │
         ▼                       │
┌──────────────────────┐         │
│   REGISTRATIONS      │         │
├──────────────────────┤         │
│ _id (PK)            │         │
│ eventId (FK)        │─────────┘
│ userId (FK)         │─────────┐
│ studentName         │         │
│ studentEmail        │         │
│ ticketId (UNIQUE)   │         │
│ status              │         │
│ checkedIn           │         │
│ feedback {          │         │
│   rating            │         │
│   comment           │         │
│ }                   │         │
│ createdAt           │         │
│ updatedAt           │         │
└──────────────────────┘         │
                                 │
                                 │
┌──────────────────────┐         │
│   NOTIFICATIONS      │         │
├──────────────────────┤         │
│ _id (PK)            │         │
│ userId (FK)         │◄────────┘
│ type                │
│ message             │
│ read                │
│ createdAt           │
│ updatedAt           │
└──────────────────────┘


┌──────────────────────┐
│     FEEDBACKS        │
├──────────────────────┤
│ _id (PK)            │
│ userId (FK)         │◄────────┐
│ category            │         │
│ rating              │         │
│ message             │         │
│ createdAt           │         │
│ updatedAt           │         │
└──────────────────────┘         │
                                 │
                                 │
                    ┌────────────┘
                    │
            ┌───────┴────────┐
            │     USERS      │
            └────────────────┘
```

---

## Relationships Explained

### 1. Users → Events (One-to-Many)
- **Relationship**: One user (organizer/admin) can create many events
- **Foreign Key**: `Event.createdBy` references `User._id`
- **Type**: Optional (events can exist without createdBy)

### 2. Users → Registrations (One-to-Many)
- **Relationship**: One user can register for many events
- **Foreign Key**: `Registration.userId` references `User._id`
- **Type**: Required

### 3. Events → Registrations (One-to-Many)
- **Relationship**: One event can have many registrations
- **Foreign Key**: `Registration.eventId` references `Event._id`
- **Type**: Required

### 4. Users → Notifications (One-to-Many)
- **Relationship**: One user can have many notifications
- **Foreign Key**: `Notification.userId` references `User._id`
- **Type**: Required

### 5. Users → Feedbacks (One-to-Many)
- **Relationship**: One user can submit many feedbacks
- **Foreign Key**: `Feedback.userId` references `User._id`
- **Type**: Required

---

## Cardinality Summary

```
Users (1) ──────────── (N) Events
Users (1) ──────────── (N) Registrations
Events (1) ─────────── (N) Registrations
Users (1) ──────────── (N) Notifications
Users (1) ──────────── (N) Feedbacks
```

---

## Indexes

### Primary Keys (Auto-indexed)
- `Users._id`
- `Events._id`
- `Registrations._id`
- `Notifications._id`
- `Feedbacks._id`

### Unique Indexes
- `Users.email` (UNIQUE)
- `Registrations.ticketId` (UNIQUE)

### Foreign Key Indexes (Recommended for Performance)
- `Registrations.userId`
- `Registrations.eventId`
- `Notifications.userId`
- `Feedbacks.userId`
- `Events.createdBy`

---

## Data Flow Examples

### Example 1: Student Registers for Event
```
1. Student clicks "Register" on Event page
2. POST /api/registrations { eventId: "..." }
3. Backend creates Registration document:
   - eventId: links to Event
   - userId: links to User
   - ticketId: auto-generated (TKT-TE-ABC123)
   - status: "confirmed" or "waitlist"
4. Backend increments Event.registered count
5. Backend creates Notification document:
   - userId: links to User
   - message: "Registration confirmed..."
6. Frontend shows success toast
```

### Example 2: Organizer Checks-in Attendee
```
1. Organizer enters ticket ID in Scanner
2. POST /api/scanner/checkin { ticketId: "TKT-TE-ABC123" }
3. Backend finds Registration by ticketId
4. Backend updates:
   - Registration.checkedIn = true
   - Event.checkedIn += 1
   - User.eventsAttended += 1
5. Frontend shows check-in success
```

### Example 3: Student Submits Event Feedback
```
1. Student clicks "Give Feedback" on attended event
2. POST /api/registrations/:id/feedback { rating: 5, comment: "..." }
3. Backend finds Registration
4. Backend updates Registration.feedback
5. Backend calculates average rating from all feedbacks
6. Backend updates Event.rating
7. Frontend shows feedback submitted toast
```

---

## Database Size Estimates

### After 1 Year of Usage (Estimated)

**Assumptions**:
- 500 students
- 100 events per year
- 80% registration rate
- 60% check-in rate

**Collection Sizes**:
- Users: ~500 documents (~250 KB)
- Events: ~100 documents (~100 KB)
- Registrations: ~40,000 documents (~20 MB)
- Notifications: ~80,000 documents (~40 MB)
- Feedbacks: ~5,000 documents (~2.5 MB)

**Total Database Size**: ~65 MB (very manageable)

---

## Backup Strategy

### Recommended Backup Schedule

**Daily Backups**:
```bash
mongodump --db eventhub --out ./backups/daily/$(date +%Y%m%d)
```

**Weekly Backups**:
```bash
mongodump --db eventhub --out ./backups/weekly/$(date +%Y%m%d)
```

**Before Major Updates**:
```bash
mongodump --db eventhub --out ./backups/pre-update
```

---

## Query Performance Tips

### Optimize Queries

1. **Use Indexes**:
```javascript
// Good - uses email index
User.findOne({ email: 'student@college.edu' })

// Bad - full collection scan
User.findOne({ name: 'Student User' })
```

2. **Limit Results**:
```javascript
// Good - limits results
Event.find().limit(10)

// Bad - returns all
Event.find()
```

3. **Select Only Needed Fields**:
```javascript
// Good - only gets name and email
User.find().select('name email')

// Bad - gets all fields
User.find()
```

4. **Use Populate Wisely**:
```javascript
// Good - only populates needed fields
Registration.find().populate('eventId', 'title date')

// Bad - populates all fields
Registration.find().populate('eventId')
```

---

## Database Monitoring

### Check Database Stats
```javascript
// In MongoDB shell
use eventhub
db.stats()
```

### Check Collection Stats
```javascript
db.users.stats()
db.events.stats()
db.registrations.stats()
```

### Check Indexes
```javascript
db.users.getIndexes()
db.registrations.getIndexes()
```

---

## Migration Strategy (Future)

### If Moving to Production

1. **Export Development Data**:
```bash
mongodump --db eventhub --out ./export
```

2. **Import to Production**:
```bash
mongorestore --host production-server --db eventhub ./export/eventhub
```

3. **Update Connection String**:
```env
# .env file
MONGO_URI=mongodb://production-server:27017/eventhub
```

---

## ✅ Your Database is Ready!

### What You Have:
✅ 5 Collections with proper schemas  
✅ Relationships between collections  
✅ Indexes for performance  
✅ Data validation  
✅ Security (password hashing)  
✅ Seed data for testing  
✅ CRUD operations working  
✅ Aggregation queries  
✅ Auto-increment logic  

### No Setup Needed:
Just run `START_EVENTHUB.bat` and everything works!

---

**Database is fully operational and production-ready!**
