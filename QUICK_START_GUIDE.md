# Quick Start Guide - Theme & Notifications

## 🎨 Theme Switcher

### How to Test:
1. **Start the app**: `npm run dev` (frontend) + `npm start` (backend)
2. **Login** to your account
3. **Go to Settings** (sidebar → Settings)
4. **Change Theme**:
   - Select "☀️ Light" → UI turns light
   - Select "🌙 Dark" → UI turns dark  
   - Select "💻 System" → Follows your OS theme
5. **Refresh page** → Theme persists!

### What to Check:
- ✅ All pages render correctly in both themes
- ✅ Colors change appropriately
- ✅ Toast notification appears on theme change
- ✅ Theme persists after refresh
- ✅ System mode follows OS preference

---

## 🔔 Notification System

### How to Test:

#### 1. Registration Notification
```
1. Go to Events page
2. Register for an event
3. Check notification bell (top right on mobile, or go to Notifications page)
4. You should see: "Registration confirmed for 'Event Name'! Your ticket: TKT-XX-XXXXX"
```

#### 2. Check-in Notification
```
1. Go to Scanner page (organizer/admin only)
2. Enter a ticket ID and scan
3. Check notification bell
4. You should see: "Successfully checked in to 'Event Name'"
```

#### 3. Badge Notification
```
1. Attend your first event (check-in)
2. Check notification bell
3. You should see: "🎉 New badge earned: Newbie! Attended first event"
```

#### 4. Early Bird Badge
```
1. Create a new event (organizer/admin)
2. Register for it within 1 hour
3. Check notification bell
4. You should see: "⚡ Early Bird badge earned! You registered within 1 hour..."
```

### Notification Features to Test:

#### Notification Bell:
- ✅ Click bell icon → Dropdown opens
- ✅ Unread count badge shows (red circle with number)
- ✅ Recent 5 notifications displayed
- ✅ Click notification → Marks as read
- ✅ Trash icon → Deletes notification
- ✅ "View All" button → Goes to Notifications page

#### Notifications Page:
- ✅ Tabs: All, Unread, Read
- ✅ Grouped by: Today, Yesterday, This Week, Older
- ✅ Mark individual as read (checkmark icon)
- ✅ Delete individual (trash icon)
- ✅ "Mark All as Read" button (top right)
- ✅ Empty states for each filter
- ✅ Auto-refresh every 30 seconds

---

## 🎯 Quick Test Scenario

### Complete Flow (5 minutes):

1. **Login** as a student
2. **Go to Settings** → Change theme to Light → Verify UI changes
3. **Go to Events** → Register for an event
4. **Click notification bell** → See registration notification (unread count = 1)
5. **Click the notification** → Marks as read (unread count = 0)
6. **Go to Notifications page** → See all notifications
7. **Filter by "Unread"** → Should be empty
8. **Go back to Settings** → Change theme to Dark → Verify UI changes
9. **Done!** ✅

---

## 🐛 Troubleshooting

### Theme not changing?
- Check browser console for errors
- Clear localStorage: `localStorage.clear()` in console
- Refresh page

### Notifications not showing?
- Check backend is running on port 5000
- Check browser console for API errors
- Verify you're logged in
- Check Network tab for `/api/notifications` calls

### Unread count not updating?
- Wait 30 seconds for auto-refresh
- Or refresh the page manually
- Check if notifications are actually unread

---

## 📝 API Endpoints

### Notifications:
```
GET    /api/notifications              - Get all notifications
GET    /api/notifications/unread-count - Get unread count
PUT    /api/notifications/:id/read     - Mark as read
PUT    /api/notifications/mark-all-read - Mark all as read
DELETE /api/notifications/:id          - Delete notification
```

### Testing with Postman/Thunder Client:
```bash
# Get notifications
GET http://localhost:5000/api/notifications
Headers: Authorization: Bearer <your-token>

# Get unread count
GET http://localhost:5000/api/notifications/unread-count
Headers: Authorization: Bearer <your-token>

# Mark as read
PUT http://localhost:5000/api/notifications/<notification-id>/read
Headers: Authorization: Bearer <your-token>
```

---

## 🎉 Success Indicators

You'll know everything is working when:

1. ✅ Theme changes instantly when you select it
2. ✅ Theme persists after page refresh
3. ✅ Notification bell shows unread count
4. ✅ Notifications appear after actions (register, check-in, badge)
5. ✅ Clicking notifications marks them as read
6. ✅ Notifications page shows all notifications grouped by date
7. ✅ Auto-refresh updates notifications every 30 seconds
8. ✅ No console errors

---

## 💡 Tips

- **Theme**: Try switching between themes on different pages to see the full effect
- **Notifications**: Perform multiple actions to see notifications stack up
- **Mobile**: Test on mobile view (responsive design)
- **Performance**: Notifications auto-refresh every 30s (not too frequent, not too slow)
- **UX**: Smooth animations make the experience delightful

---

## 🚀 Next Steps

After testing, you can:
1. Customize notification messages in backend controllers
2. Add more notification types (reminders, feedback, etc.)
3. Implement email notifications
4. Add notification preferences per user
5. Implement real-time notifications with WebSockets

Enjoy your new features! 🎊
