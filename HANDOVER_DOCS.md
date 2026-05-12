# EventHub Modernization - Handover Documentation

This document serves as a comprehensive minute-to-minute reference for the next AI model or developer taking over the EventHub project. It details the exact architecture, the recent UI overhauls, the database schemas, and the precise state of the current "Event Creation" bug.

## 1. Project Overview & Architecture
EventHub is a legacy college event management system that has recently been modernized into a premium, state-of-the-art web application.
- **Frontend**: React (Vite), Tailwind CSS (custom dark-mode glassmorphism), Framer Motion (animations), Recharts (dashboard stats), Lucide-React (icons). Runs on port `5174`.
- **Backend**: Node.js, Express, Mongoose, JWT Authentication, Multer (for image uploads). Runs on port `5000`.
- **Database Environment**: Due to severe local disk space constraints on the host machine, the backend is configured (`backend/config/db.js`) to automatically fall back to `mongodb-memory-server` if a persistent local MongoDB connection fails. This memory database automatically seeds `admin`, `organizer`, and `student` accounts on startup.

## 2. Recent Major Implementations
1. **Premium Design System**: Complete overhaul in `src/styles/theme.css` featuring deep dark palettes (`#0a0e1a`), neon accents, floating aurora orbs, and glassmorphism UI cards.
2. **Animation Engine**: Centralized Framer Motion logic in `src/app/lib/animations.js` for staggered page loads and micro-interactions.
3. **QR Tickets & Certificates**: Integrated `qrcode` and `jspdf` for digital ticket generation and PDF participation certificates.
4. **Scanner Module**: Built a real-time event check-in scanner (`Scanner.jsx`) with live counter updates and `canvas-confetti` success animations.

## 3. The Current Bug: "Failed to Create Event"
The user has reported that creating an event from the Organizer Dashboard (`Events.jsx` UI) is failing. 

### What has been investigated & fixed so far:
1. **Missing Schema Field**: The Mongoose `Event` schema strictly requires the `organizer` field (`{ type: String, required: true }`). The frontend payload was previously missing this. We updated the `Events.jsx` state and UI form to include an "Organizer / Club" input field, and it is now injected into the API payload.
2. **Nodemon Crash Loop on Upload**: When the user uploaded an image in the UI, `multer` saved it to `backend/uploads/`. Because `nodemon` was watching all files, the new image triggered a complete server restart mid-request, instantly destroying the memory database and causing a `500 Internal Server Error`. We fixed this by updating `backend/package.json` to use `"dev": "nodemon --ignore uploads/ server.js"`.
3. **API Level Success**: A programmatic Node script (`scratch/test_event.js`) successfully logged in as an organizer and posted a valid payload to `/api/events`, receiving a `201 Created` response. **The API and Backend are functioning perfectly.**

### Where the Next Model Should Look:
Since the API works programmatically but fails in the React UI, the bug is isolated entirely within the `Events.jsx` frontend implementation. Specifically, look into the `handleCreateEvent` function in `src/app/pages/Events.jsx`. 
*Possible culprits:*
- The `FormData` construction for `multer` image uploads might be malformed, causing the `/upload` endpoint to reject the request before it even reaches the `/events` endpoint.
- If the user leaves the image input empty, `imageFile` is null, but the UI might be failing to correctly bypass the `FormData` upload block.
- A silent failure or uncaught promise in `api.post('/events', payload)`.
- The local environment is frequently running out of disk space (dropping to <100MB), which causes the `mongodb-memory-server` to crash with `Mongod internal error (fassert() failure)`. Ensure disk space is monitored.

## 4. Key Files to Reference
- **Frontend Event Logic**: `src/app/pages/Events.jsx` (Contains the creation form, state, and `handleCreateEvent` submit function).
- **Backend API**: `backend/routes/events.js` and `backend/controllers/eventController.js` (Handles the creation and validation).
- **Image Uploads**: `backend/routes/upload.js` (Multer configuration).
- **Database Schema**: `backend/models/Event.js`.
- **API Client**: `src/app/lib/api.js` (Axios configuration pointing to `http://localhost:5000/api`).

## 5. Next Steps for the AI Model
1. Open `src/app/pages/Events.jsx` and add `console.log(err.response?.data)` inside the `catch` block of `handleCreateEvent`.
2. Ask the user to reproduce the error in the browser and provide the exact error message from the browser console.
3. Verify the `multer` upload logic in `Events.jsx` correctly handles both "Image uploaded" and "No image uploaded" states.
4. Ensure the user has at least 1GB of free disk space, as `mongodb-memory-server` will fatally crash without it.
