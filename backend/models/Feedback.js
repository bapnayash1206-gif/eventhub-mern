import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    enum: ['general', 'bug', 'feature', 'ui', 'performance'],
    default: 'general'
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  message: {
    type: String,
    required: [true, 'Feedback message is required']
  }
}, { timestamps: true });

export default mongoose.model('Feedback', feedbackSchema);
