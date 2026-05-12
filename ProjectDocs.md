# EventHub: Complete Project Documentation

## 1. Project Overview
EventHub is a modern, comprehensive Event Management System designed for college environments. It features a complete role-based access control (RBAC) system with tailored dashboards, automated ticket generation, a robust check-in scanner module, and gamification elements like leaderboards and reward points.

## 2. Core Entities and Database Models

*   **Users (`User.js`)**: 
    *   Fields: `name`, `email`, `password` (bcrypt hashed), `role`, `eventsAttended`, `badges`.
    *   Roles: `student`, `organizer`, `admin`.
*   **Events (`Event.js`)**:
    *   Fields: `title`, `description`, `category` (Technical, Cultural, Sports, Workshop), `date`, `time`, `location`, `mapLink`, `organizer`, `capacity`, `registered`, `checkedIn`, `status` (upcoming, ongoing, completed), `rating`, `approved`, etc.
*   **Registrations (`Registration.js`)**:
    *   Fields: `eventId`, `userId`, `ticketId` (Unique Auto-generated, e.g., TKT-TE-A3F2B1), `status` (confirmed, waitlist), `checkedIn` (boolean), `feedback`.

## 3. Detailed Role-Based Workflows ("Minute-to-Minute")

### 🎓 STUDENT
**The Attendee Experience**
*   **Discovery & Registration**: Students browse approved events, filter by categories, and register with a single click. Upon registration, a unique alphanumeric `ticketId` is generated. If the event is full, they are placed on a waitlist.
*   **Tickets & Status**: Students can view their specific QR/Text tickets on their dashboard along with real-time status (Confirmed/Waitlist). 
*   **Attendance & Rewards (Gamification)**: When a student attends an event and their ticket is scanned, their personal `eventsAttended` counter is incremented. This feeds directly into a global leaderboard. Students earn badges (e.g., Gold, Silver, Bronze) based on their participation.
*   **Post-Event**: After check-in and event completion, students can download a beautifully designed PDF certificate and submit a 5-star rating + text feedback which dynamically updates the event's overall rating.
*   **Profile & Settings**: Students can update their personal information, view earned badges in a showcase grid, track their recent registrations, and manage preferences (Themes, Notifications, Language, Security).

### 📋 ORGANIZER
**The Creator & Manager Experience**
*   **Event Creation**: Organizers can create detailed event listings including required resources (projector, mics), capacity, date/time, and sponsor lists. (Note: Created events must be approved by an Admin before becoming visible to students).
*   **Scanner Module & Check-in**: The core of the Organizer's physical presence. They have access to a real-time scanner where they input/scan the student's `ticketId`. 
    *   *Validation Check*: The system verifies if the ticket is valid, invalid, or already checked in.
    *   *State Mutation*: Successful scans trigger a database transaction that marks the registration as `checkedIn: true`, increments the event's `checkedIn` count, and updates the student's `eventsAttended` (rewarding points).
*   **Real-time Analytics**: Organizers view live progress bars of check-ins vs registrations, recent check-in logs, and can export comprehensive attendance reports as CSV files.

### 👑 ADMIN
**The Overseer Experience**
*   **Ultimate Control**: Admins possess all Organizer privileges plus overarching system control.
*   **Event Moderation**: They review pending events created by Organizers, either approving them (making them public) or rejecting/deleting them.
*   **System-Wide Insights**: Admins can view all feedback across the platform, monitor global statistics, and perform destructive actions if necessary.

## 4. Subsystems and Technical Features
*   **Authentication & Security**: JWT-based session management, bcrypt password hashing, protected middleware routes enforcing role constraints.
*   **Automated Notifications**: System alerts for registration approval, waitlist movement, upcoming event reminders, and feedback requests.
*   **Gamification Engine**: Top 3 Podium displays, complete student rankings, and achievement badge displays driven by the `eventsAttended` metric.

---

## 🚀 Prompt for Opus 4.6 (Claude 3.5 Sonnet / etc.)

*Copy and paste the following prompt to the AI to generate a state-of-the-art iteration of this project.*

```text
You are an elite, world-class Full-Stack Developer and UI/UX Designer tasked with building the ultimate "State of the Art" College Event Management System named "EventHub". 

I have a legacy architecture and feature set that needs to be completely modernized and elevated to a premium, masterpiece level. Your goal is to build this application using a modern stack (Next.js 14+ App Router, React, Tailwind CSS, Framer Motion, Node.js/Express, and MongoDB).

### Core Requirements & Aesthetics
1. **Premium Aesthetic**: The UI must scream "Premium". Use deep, rich color palettes (e.g., modern dark mode with neon/glassmorphism accents or a hyper-clean brutalist light mode). Do not use generic tailwind defaults. Create a custom design system.
2. **Micro-Animations**: Every interaction should feel alive. Use Framer Motion for page transitions, hover effects on event cards, and satisfying check-in animations.
3. **Gamification UX**: The leaderboard and badge system should feel like a modern gaming platform (think Discord or Xbox achievements UI).

### Feature Blueprint
Please implement the following architecture with robust, scalable code:

1. **Role-Based Access Control (RBAC)**
   - **Student**: Dashboard with personalized stats, dynamic event discovery with advanced filtering, 1-click registration generating a unique QR Code ticket, automated PDF certificate generation post-event, and a profile showcasing earned badges/points.
   - **Organizer**: Event creation wizard (multi-step form with resource allocation), real-time live-updating scanner dashboard (must visually pop when a QR is successfully scanned and immediately update attendance stats), and CSV export capabilities.
   - **Admin**: God-mode dashboard. A moderation queue to approve/reject events, global analytics with interactive charts (e.g., Recharts), and system-wide user management.

2. **The Check-In Engine (Crucial Workflow)**
   - When an Organizer scans a Student's QR ticket, the backend must securely handle the transaction:
     - Verify ticket validity.
     - Mark registration as 'checked-in'.
     - Automatically increment the Event's attendance count.
     - Automatically reward the Student with points (`eventsAttended`++) which immediately updates their standing on the real-time global Leaderboard.

3. **Technical Specs**
   - **Backend**: RESTful API or GraphQL. Use Mongoose with strict schema validation. Implement JWT auth with HTTP-only cookies for ultimate security.
   - **Frontend**: Responsive, mobile-first design. Use Skeleton loaders for data fetching. Implement a global notification/toast system for real-time alerts.

Please begin by planning the Next.js directory structure, the MongoDB schemas, and the core Design System (colors, typography, and Framer Motion variants). Deliver code that is clean, modular, and ready for production deployment. Make it a masterpiece.
```
