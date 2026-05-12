import Registration from '../models/Registration.js';
import Event from '../models/Event.js';
import Notification from '../models/Notification.js';
import User from '../models/User.js';
import { checkEarlyBird, checkAndAwardBadges } from '../services/badgeService.js';

// POST /api/registrations
export const registerForEvent = async (req, res, next) => {
  try {
    const { eventId } = req.body;

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    if (!event.approved) return res.status(400).json({ success: false, message: 'Event not approved yet' });

    const alreadyRegistered = await Registration.findOne({ eventId, userId: req.user._id });
    if (alreadyRegistered) {
      return res.status(400).json({ success: false, message: 'Already registered for this event' });
    }

    const ticketId = `TKT-${event.category.substring(0, 2).toUpperCase()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const status = event.registered < event.capacity ? 'confirmed' : 'waitlist';

    const registration = await Registration.create({
      eventId,
      userId: req.user._id,
      studentName: req.user.name,
      studentEmail: req.user.email,
      ticketId,
      status
    });

    await Event.findByIdAndUpdate(eventId, { $inc: { registered: 1 } });

    // CHECK EARLY BIRD BADGE
    const earlyBirdBadge = await checkEarlyBird(req.user._id, event.createdAt, new Date());

    // CREATE NOTIFICATION
    await Notification.create({
      userId: req.user._id,
      type: 'registration',
      message: status === 'confirmed'
        ? `Registration confirmed for "${event.title}"! Your ticket: ${ticketId}`
        : `Added to waitlist for "${event.title}"`,
      metadata: { eventId: event._id, eventTitle: event.title, ticketId, status }
    });

    // Create early bird badge notification
    if (earlyBirdBadge) {
      await Notification.create({
        userId: req.user._id,
        type: 'badge',
        message: `⚡ Early Bird badge earned! You registered within 1 hour of event creation.`,
        metadata: { badgeName: earlyBirdBadge.name, badgeIcon: earlyBirdBadge.icon }
      });
    }

    res.status(201).json({ 
      success: true, 
      registration,
      earlyBirdBadge: earlyBirdBadge || null
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/registrations/me
export const getMyRegistrations = async (req, res, next) => {
  try {
    const registrations = await Registration.find({ userId: req.user._id }).populate('eventId');
    res.json({ success: true, registrations });
  } catch (error) {
    next(error);
  }
};

// GET /api/registrations/event/:eventId
export const getEventRegistrations = async (req, res, next) => {
  try {
    const registrations = await Registration.find({ eventId: req.params.eventId });
    res.json({ success: true, registrations });
  } catch (error) {
    next(error);
  }
};

// POST /api/registrations/:id/feedback
export const submitEventFeedback = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    const registration = await Registration.findOne({
      _id: req.params.id,
      userId: req.user._id,
      checkedIn: true
    });

    if (!registration) {
      return res.status(404).json({ success: false, message: 'Registration not found or not attended' });
    }

    registration.feedback = { rating, comment };
    await registration.save();

    // Update user feedback count
    const user = await User.findById(req.user._id);
    user.feedbackCount = (user.feedbackCount || 0) + 1;
    await user.save();

    // Check feedback badge
    const newBadges = await checkAndAwardBadges(req.user._id);

    const allFeedbacks = await Registration.find({
      eventId: registration.eventId,
      'feedback.rating': { $exists: true }
    });

    const avgRating = allFeedbacks.reduce((sum, r) => sum + r.feedback.rating, 0) / allFeedbacks.length;
    await Event.findByIdAndUpdate(registration.eventId, { rating: avgRating });

    res.json({ 
      success: true, 
      registration,
      newBadges: newBadges || []
    });
  } catch (error) {
    next(error);
  }
};
