import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import User from '../models/User.js';
import Event from '../models/Event.js';

let mongoServer;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.log('Falling back to mongodb-memory-server...');
    try {
      mongoServer = await MongoMemoryServer.create();
      const uri = mongoServer.getUri();
      const conn = await mongoose.connect(uri);
      console.log(`Memory MongoDB Connected: ${conn.connection.host}`);
      // Seed initial data to memory db
      if ((await User.countDocuments()) === 0) {
        console.log('Seeding memory database...');
        await User.create([
          { name: 'Admin User', email: 'admin@college.edu', password: 'admin123', role: 'admin' },
          { name: 'Event Organizer', email: 'organizer@college.edu', password: 'organizer123', role: 'organizer' },
          { 
            name: 'Student User', 
            email: 'student@college.edu', 
            password: 'student123', 
            role: 'student', 
            eventsAttended: 12, 
            badges: [
              { name: 'Tech Guru', icon: '💻', description: 'Attended 3 Technical events', category: 'category', earnedAt: new Date() },
              { name: 'Culture Star', icon: '🎭', description: 'Attended 3 Cultural events', category: 'category', earnedAt: new Date() }
            ],
            categoryStats: { Technical: 5, Cultural: 4, Sports: 2, Workshop: 1 },
            feedbackCount: 3,
            consecutiveEvents: 2
          }
        ]);
        await Event.create([
          {
            title: 'AI & Machine Learning Workshop',
            description: 'Hands-on workshop covering the fundamentals of AI and ML with practical examples',
            category: 'Technical',
            date: '2026-04-25',
            time: '10:00 AM',
            location: 'Computer Science Block - Room 301',
            mapLink: 'https://maps.google.com/?q=Computer+Science+Block',
            organizer: 'Tech Club',
            capacity: 100,
            registered: 75,
            checkedIn: 0,
            image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995',
            status: 'upcoming',
            resources: ['Projector', 'Mic', 'Whiteboard'],
            sponsors: ['TechCorp', 'AI Foundation'],
            approved: true,
          }
        ]);
      }
    } catch (memError) {
      console.error(`Memory MongoDB Connection Error: ${memError.message}`);
      process.exit(1);
    }
  }
};

export default connectDB;
