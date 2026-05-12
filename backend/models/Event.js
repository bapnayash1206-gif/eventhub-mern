import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  category: {
    type: String,
    enum: ['Technical', 'Cultural', 'Sports', 'Workshop'],
    required: true
  },
  date: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  mapLink: {
    type: String,
    default: ''
  },
  organizer: {
    type: String,
    required: true
  },
  capacity: {
    type: Number,
    required: true
  },
  registered: {
    type: Number,
    default: 0
  },
  checkedIn: {
    type: Number,
    default: 0
  },
  image: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['upcoming', 'ongoing', 'completed'],
    default: 'upcoming'
  },
  resources: {
    type: [String],
    default: []
  },
  sponsors: {
    type: [String],
    default: []
  },
  rating: {
    type: Number,
    default: null
  },
  approved: {
    type: Boolean,
    default: false  // Require admin approval
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, { timestamps: true });

export default mongoose.model('Event', eventSchema);
