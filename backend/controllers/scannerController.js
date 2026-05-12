import Registration from '../models/Registration.js';
import Event from '../models/Event.js';
import User from '../models/User.js';
import Notification from '../models/Notification.js';
import { checkAndAwardBadges } from '../services/badgeService.js';

// POST /api/scanner/checkin
export const checkIn = async (req, res, next) => {
  try {
    const { ticketId } = req.body;

    if (!ticketId) {
      return res.status(400).json({ success: false, message: 'Ticket ID is required' });
    }

    const registration = await Registration.findOne({ ticketId: ticketId.toUpperCase() });

    if (!registration) {
      return res.status(404).json({ success: false, message: 'Invalid ticket ID' });
    }

    if (registration.checkedIn) {
      const event = await Event.findById(registration.eventId);
      return res.status(400).json({
        success: false,
        message: 'Already checked in',
        registration,
        event
      });
    }

    registration.checkedIn = true;
    await registration.save();

    await Event.findByIdAndUpdate(registration.eventId, { $inc: { checkedIn: 1 } });

    // UPDATE USER STATS AND CHECK BADGES
    const user = await User.findById(registration.userId);
    const event = await Event.findById(registration.eventId);
    
    // Increment attendance
    user.eventsAttended += 1;
    
    // Update category stats
    if (event.category) {
      user.categoryStats[event.category] = (user.categoryStats[event.category] || 0) + 1;
    }
    
    // Update streak
    const daysSinceLastEvent = user.lastEventDate 
      ? Math.floor((new Date() - new Date(user.lastEventDate)) / (1000 * 60 * 60 * 24))
      : 999;
    
    if (daysSinceLastEvent <= 7) {
      user.consecutiveEvents += 1;
    } else {
      user.consecutiveEvents = 1;
    }
    
    user.lastEventDate = new Date();
    await user.save();

    // CHECK AND AWARD BADGES
    const newBadges = await checkAndAwardBadges(user._id, event.category);

    // CREATE NOTIFICATIONS
    await Notification.create({
      userId: user._id,
      type: 'checkin',
      message: `Successfully checked in to "${event.title}"`,
      metadata: { eventId: event._id, eventTitle: event.title }
    });

    // Create badge notifications
    for (const badge of newBadges) {
      await Notification.create({
        userId: user._id,
        type: 'badge',
        message: `🎉 New badge earned: ${badge.name}! ${badge.description}`,
        metadata: { badgeName: badge.name, badgeIcon: badge.icon }
      });
    }

    res.json({ 
      success: true, 
      message: 'Check-in successful', 
      registration, 
      event,
      newBadges: newBadges || []
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/scanner/stats
export const getScannerStats = async (req, res, next) => {
  try {
    const total = await Registration.countDocuments();
    const checkedIn = await Registration.countDocuments({ checkedIn: true });
    const pending = total - checkedIn;
    const recentCheckIns = await Registration.find({ checkedIn: true })
      .sort({ updatedAt: -1 })
      .limit(5)
      .populate('eventId', 'title');

    res.json({ success: true, stats: { total, checkedIn, pending }, recentCheckIns });
  } catch (error) {
    next(error);
  }
};
