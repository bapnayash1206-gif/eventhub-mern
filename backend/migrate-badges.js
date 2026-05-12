import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from './models/User.js';

dotenv.config();

const migrateBadges = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/eventhub');
    console.log('Connected to MongoDB');

    // Find all users with old badge format (string array)
    const users = await User.find({});
    
    let migratedCount = 0;
    
    for (const user of users) {
      let needsUpdate = false;
      const newBadges = [];
      
      // Check if badges exist and need migration
      if (user.badges && user.badges.length > 0) {
        for (const badge of user.badges) {
          // If badge is a string, convert to object
          if (typeof badge === 'string') {
            needsUpdate = true;
            
            // Map old badge names to new format
            const badgeMap = {
              'Technical Guru': { name: 'Tech Guru', icon: '💻', description: 'Attended 3 Technical events', category: 'category' },
              'Tech Guru': { name: 'Tech Guru', icon: '💻', description: 'Attended 3 Technical events', category: 'category' },
              'Cultural Star': { name: 'Culture Star', icon: '🎭', description: 'Attended 3 Cultural events', category: 'category' },
              'Culture Star': { name: 'Culture Star', icon: '🎭', description: 'Attended 3 Cultural events', category: 'category' },
              'Sports Champion': { name: 'Sports Champion', icon: '⚽', description: 'Attended 3 Sports events', category: 'category' },
              'Workshop Master': { name: 'Workshop Master', icon: '🛠️', description: 'Attended 3 Workshop events', category: 'category' },
              'Newbie': { name: 'Newbie', icon: '🥉', description: 'Attended first event', category: 'attendance' },
              'Regular': { name: 'Regular', icon: '🥈', description: 'Attended 5 events', category: 'attendance' },
              'Enthusiast': { name: 'Enthusiast', icon: '🥇', description: 'Attended 10 events', category: 'attendance' },
              'Legend': { name: 'Legend', icon: '💎', description: 'Attended 25 events', category: 'attendance' },
              'Early Bird': { name: 'Early Bird', icon: '⚡', description: 'Quick to register', category: 'special' },
              'Streak Master': { name: 'Streak Master', icon: '🔥', description: '3 consecutive events', category: 'special' },
              'Feedback Hero': { name: 'Feedback Hero', icon: '⭐', description: 'Submitted 5 feedbacks', category: 'special' },
              'VIP': { name: 'VIP', icon: '👑', description: 'Monthly attendance champion', category: 'special' }
            };
            
            const badgeData = badgeMap[badge] || { 
              name: badge, 
              icon: '🏆', 
              description: 'Achievement unlocked', 
              category: 'special' 
            };
            
            newBadges.push({
              ...badgeData,
              earnedAt: new Date()
            });
          } else {
            // Badge is already an object, keep it
            newBadges.push(badge);
          }
        }
      }
      
      if (needsUpdate) {
        user.badges = newBadges;
        
        // Initialize new fields if they don't exist
        if (!user.categoryStats) {
          user.categoryStats = { Technical: 0, Cultural: 0, Sports: 0, Workshop: 0 };
        }
        if (user.feedbackCount === undefined) {
          user.feedbackCount = 0;
        }
        if (user.consecutiveEvents === undefined) {
          user.consecutiveEvents = 0;
        }
        
        await user.save();
        migratedCount++;
        console.log(`✅ Migrated badges for user: ${user.email}`);
      }
    }
    
    console.log(`\n✅ Migration complete! ${migratedCount} users updated.`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
};

migrateBadges();
