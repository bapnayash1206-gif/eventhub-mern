import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
    select: false
  },
  role: {
    type: String,
    enum: ['student', 'organizer', 'admin'],
    default: 'student'
  },
  eventsAttended: {
    type: Number,
    default: 0
  },
  badges: [{
    name: { type: String, required: true },
    icon: { type: String, required: true },
    description: { type: String },
    earnedAt: { type: Date, default: Date.now },
    category: { type: String, enum: ['attendance', 'category', 'special'] }
  }],
  categoryStats: {
    Technical: { type: Number, default: 0 },
    Cultural: { type: Number, default: 0 },
    Sports: { type: Number, default: 0 },
    Workshop: { type: Number, default: 0 }
  },
  lastEventDate: { type: Date },
  consecutiveEvents: { type: Number, default: 0 },
  feedbackCount: { type: Number, default: 0 },
  notifications: {
    email: { type: Boolean, default: true },
    push: { type: Boolean, default: true },
    reminders: { type: Boolean, default: true },
    marketing: { type: Boolean, default: false }
  }
}, { timestamps: true });

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model('User', userSchema);
