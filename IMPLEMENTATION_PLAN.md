# Settings Implementation Plan

## 1. Theme Switcher Implementation

### Frontend Changes:
- **Create ThemeContext** (`src/app/lib/theme.jsx`)
  - Store theme preference in localStorage
  - Apply theme class to document root
  - Support: light, dark, system modes
  - Sync with system preference when "system" is selected

- **Update Settings.jsx**
  - Connect theme selector to ThemeContext
  - Persist theme changes immediately
  - Show current active theme

- **Update App.jsx**
  - Wrap app with ThemeProvider
  - Initialize theme on app load

### Backend Changes:
- **User Model Enhancement** (Optional)
  - Add `preferences` field to store theme, language, notification settings
  - Schema: `preferences: { theme, language, notifications: {...} }`

- **Settings API** (Optional - for cross-device sync)
  - `PUT /api/auth/preferences` - Save user preferences
  - `GET /api/auth/preferences` - Get user preferences

---

## 2. Notification System Implementation

### Backend Implementation:

#### A. Notification API Routes (`backend/routes/notificationRoutes.js`)
- `GET /api/notifications` - Get user notifications (with pagination)
- `GET /api/notifications/unread-count` - Get unread count
- `PUT /api/notifications/:id/read` - Mark as read
- `PUT /api/notifications/mark-all-read` - Mark all as read
- `DELETE /api/notifications/:id` - Delete notification

#### B. Notification Controller (`backend/controllers/notificationController.js`)
- `getNotifications()` - Fetch user notifications with filters
- `getUnreadCount()` - Count unread notifications
- `markAsRead()` - Update read status
- `markAllAsRead()` - Bulk update
- `deleteNotification()` - Remove notification

#### C. Notification Service (`backend/services/notificationService.js`)
- `createNotification(userId, type, message)` - Helper to create notifications
- Auto-create notifications for:
  - Event registration confirmation
  - Event approval/rejection
  - Event reminders (24h before)
  - Check-in confirmation
  - Badge earned
  - Waitlist promotion

#### D. Enhanced Controllers:
- **registrationController.js**: Create notification on registration
- **eventController.js**: Create notification on approval/rejection
- **scannerController.js**: Create notification on check-in + badge earned

### Frontend Implementation:

#### A. Notification Context (`src/app/lib/notifications.jsx`)
- Fetch notifications on app load
- Poll for new notifications every 30 seconds
- Provide: notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification

#### B. Notification Bell Component (`src/app/components/NotificationBell.jsx`)
- Display in Navbar
- Show unread count badge
- Dropdown with recent notifications
- Click to mark as read
- "View All" link to notifications page

#### C. Notifications Page (`src/app/pages/Notifications.jsx`)
- List all notifications with filters (all, unread, read)
- Group by date (Today, Yesterday, This Week, Older)
- Mark as read on view
- Delete individual notifications
- "Mark all as read" button
- Empty state when no notifications

#### D. Settings Integration:
- Save notification preferences to backend
- Control which notification types user receives
- Email notification toggle (future: actual email sending)

---

## 3. Implementation Priority

### Phase 1 (Immediate - Theme):
1. Create ThemeContext
2. Update Settings to use ThemeContext
3. Test theme switching

### Phase 2 (Immediate - Notifications Backend):
1. Create notification routes
2. Create notification controller
3. Create notification service
4. Update existing controllers to create notifications

### Phase 3 (Immediate - Notifications Frontend):
1. Create NotificationContext
2. Create NotificationBell component
3. Add NotificationBell to Navbar
4. Create Notifications page
5. Add route for notifications page

### Phase 4 (Optional Enhancements):
1. Real-time notifications using WebSockets
2. Email notifications using NodeMailer
3. Push notifications using Web Push API
4. Notification sound effects
5. Cross-device preference sync

---

## 4. Database Schema

### User Model Addition:
```javascript
preferences: {
  theme: { type: String, enum: ['light', 'dark', 'system'], default: 'dark' },
  language: { type: String, default: 'en' },
  notifications: {
    email: { type: Boolean, default: true },
    push: { type: Boolean, default: true },
    eventReminders: { type: Boolean, default: true },
    marketing: { type: Boolean, default: false }
  }
}
```

### Notification Model (Already exists):
```javascript
{
  userId: ObjectId,
  type: String, // 'approval', 'waitlist', 'reminder', 'feedback', 'badge', 'checkin'
  message: String,
  read: Boolean,
  metadata: Object, // { eventId, badgeId, etc. }
  createdAt: Date
}
```

---

## 5. Testing Checklist

### Theme:
- [ ] Switch to light mode - verify colors change
- [ ] Switch to dark mode - verify colors change
- [ ] Switch to system - verify follows OS preference
- [ ] Refresh page - verify theme persists
- [ ] Check all pages render correctly in both themes

### Notifications:
- [ ] Register for event - notification created
- [ ] Admin approves event - notification sent to organizer
- [ ] Check-in at event - notification created
- [ ] Earn badge - notification created
- [ ] Click notification bell - dropdown opens
- [ ] Click notification - marks as read
- [ ] View notifications page - all notifications listed
- [ ] Mark all as read - all marked
- [ ] Delete notification - removed from list
- [ ] Unread count updates correctly
