import Event from '../models/Event.js';
import Registration from '../models/Registration.js';

// GET /api/events
export const getEvents = async (req, res, next) => {
  try {
    const { category, status, search, page = 1, limit = 50 } = req.query;
    const filter = {};

    if (category && category !== 'all') filter.category = category;
    if (status) filter.status = status;
    if (search) filter.title = { $regex: search, $options: 'i' };

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Event.countDocuments(filter);
    
    const events = await Event.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    res.json({ 
      success: true, 
      count: events.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      events 
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/events/:id
export const getEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    res.json({ success: true, event });
  } catch (error) {
    next(error);
  }
};

// POST /api/events
export const createEvent = async (req, res, next) => {
  try {
    const event = await Event.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, event });
  } catch (error) {
    next(error);
  }
};

// PUT /api/events/:id
export const updateEvent = async (req, res, next) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    res.json({ success: true, event });
  } catch (error) {
    next(error);
  }
};

// PUT /api/events/:id/approve
export const approveEvent = async (req, res, next) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      { approved: true },
      { new: true }
    );
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    res.json({ success: true, event });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/events/:id
export const deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    res.json({ success: true, message: 'Event removed' });
  } catch (error) {
    next(error);
  }
};

// GET /api/events/stats
export const getStats = async (req, res, next) => {
  try {
    const totalEvents = await Event.countDocuments();
    const upcomingEvents = await Event.countDocuments({ status: 'upcoming' });
    const completedEvents = await Event.countDocuments({ status: 'completed' });
    const totalRegistrations = await Registration.countDocuments();
    const checkedInCount = await Registration.countDocuments({ checkedIn: true });

    const categoryData = await Event.aggregate([
      { $group: { _id: '$category', value: { $sum: 1 } } },
      { $project: { name: '$_id', value: 1, _id: 0 } }
    ]);

    const attendanceData = await Event.find()
      .sort({ createdAt: -1 })
      .limit(6)
      .select('title registered checkedIn');

    res.json({
      success: true,
      stats: {
        totalEvents,
        upcomingEvents,
        completedEvents,
        totalRegistrations,
        checkedInCount,
        categoryData,
        attendanceData: attendanceData.map(e => ({
          name: e.title.length > 12 ? e.title.substring(0, 12) + '...' : e.title,
          registered: e.registered,
          checkedIn: e.checkedIn
        }))
      }
    });
  } catch (error) {
    next(error);
  }
};
