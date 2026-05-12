import User from '../models/User.js';

// Badge definitions
export const BADGES = {
  // Attendance badges
  NEWBIE: { 
    name: 'Newbie', 
    icon: '🥉', 
    description: 'Attended first event', 
    threshold: 1, 
    category: 'attendance' 
  },
  REGULAR: { 
    name: 'Regular', 
    icon: '🥈', 
    description: 'Attended 5 events', 
    threshold: 5, 
    category: 'attendance' 
  },
  ENTHUSIAST: { 
    name: 'Enthusiast', 
    icon: '🥇', 
    description: 'Attended 10 events', 
    threshold: 10, 
    category: 'attendance' 
  },
  LEGEND: { 
    name: 'Legend', 
    icon: '💎', 
    description: 'Attended 25 events', 
    threshold: 25, 
    category: 'attendance' 
  },
  
  // Category badges
  TECH_GURU: { 
    name: 'Tech Guru', 
    icon: '💻', 
    description: 'Attended 3 Technical events', 
    threshold: 3, 
    category: 'category', 
    eventCategory: 'Technical' 
  },
  CULTURE_STAR: { 
    name: 'Culture Star', 
    icon: '🎭', 
    description: 'Attended 3 Cultural events', 
    threshold: 3, 
    category: 'category', 
    eventCategory: 'Cultural' 
  },
  SPORTS_CHAMPION: { 
    name: 'Sports Champion', 
    icon: '⚽', 
    description: 'Attended 3 Sports events', 
    threshold: 3, 
    category: 'category', 
    eventCategory: 'Sports' 
  },
  WORKSHOP_MASTER: { 
    name: 'Workshop Master', 
    icon: '🛠️', 
    description: 'Attended 3 Workshop events', 
    threshold: 3, 
    category: 'category', 
    eventCategory: 'Workshop' 
  },
  
  // Special badges
  EARLY_BIRD: { 
    name: 'Early Bird', 
    icon: '⚡', 
    description: 'Quick to register', 
    category: 'special' 
  },
  STREAK_MASTER: { 
    name: 'Streak Master', 
    icon: '🔥', 
    description: '3 consecutive events', 
    threshold: 3, 
    category: 'special' 
  },
  FEEDBACK_HERO: { 
    name: 'Feedback Hero', 
    icon: '⭐', 
    description: 'Submitted 5 feedbacks', 
    threshold: 5, 
    category: 'special' 
  },
  VIP: { 
    name: 'VIP', 
    icon: '👑', 
    description: 'Monthly attendance champion', 
    category: 'special' 
  }
};

// Check and award badges
export const checkAndAwardBadges = async (userId, eventCategory = null) => {
  try {
    const user = await User.findById(userId);
    if (!user) return [];

    const newBadges = [];
    const existingBadgeNames = user.badges.map(b => b.name);

    // Check attendance badges
    if (user.eventsAttended >= 1 && !existingBadgeNames.includes('Newbie')) {
      newBadges.push(BADGES.NEWBIE);
    }
    if (user.eventsAttended >= 5 && !existingBadgeNames.includes('Regular')) {
      newBadges.push(BADGES.REGULAR);
    }
    if (user.eventsAttended >= 10 && !existingBadgeNames.includes('Enthusiast')) {
      newBadges.push(BADGES.ENTHUSIAST);
    }
    if (user.eventsAttended >= 25 && !existingBadgeNames.includes('Legend')) {
      newBadges.push(BADGES.LEGEND);
    }

    // Check category badges
    if (user.categoryStats.Technical >= 3 && !existingBadgeNames.includes('Tech Guru')) {
      newBadges.push(BADGES.TECH_GURU);
    }
    if (user.categoryStats.Cultural >= 3 && !existingBadgeNames.includes('Culture Star')) {
      newBadges.push(BADGES.CULTURE_STAR);
    }
    if (user.categoryStats.Sports >= 3 && !existingBadgeNames.includes('Sports Champion')) {
      newBadges.push(BADGES.SPORTS_CHAMPION);
    }
    if (user.categoryStats.Workshop >= 3 && !existingBadgeNames.includes('Workshop Master')) {
      newBadges.push(BADGES.WORKSHOP_MASTER);
    }

    // Check streak badge
    if (user.consecutiveEvents >= 3 && !existingBadgeNames.includes('Streak Master')) {
      newBadges.push(BADGES.STREAK_MASTER);
    }

    // Check feedback badge
    if (user.feedbackCount >= 5 && !existingBadgeNames.includes('Feedback Hero')) {
      newBadges.push(BADGES.FEEDBACK_HERO);
    }

    // Award new badges
    if (newBadges.length > 0) {
      user.badges.push(...newBadges);
      await user.save();
    }

    // Return plain objects without Mongoose metadata
    return newBadges.map(badge => ({
      name: badge.name,
      icon: badge.icon,
      description: badge.description,
      category: badge.category
    }));
  } catch (error) {
    console.error('Badge service error:', error);
    return [];
  }
};

// Check early bird badge
export const checkEarlyBird = async (userId, eventCreatedAt, registeredAt) => {
  try {
    const timeDiff = (new Date(registeredAt) - new Date(eventCreatedAt)) / (1000 * 60 * 60); // hours
    
    if (timeDiff <= 1) {
      const user = await User.findById(userId);
      const hasEarlyBird = user.badges.some(b => b.name === 'Early Bird');
      
      if (!hasEarlyBird) {
        user.badges.push(BADGES.EARLY_BIRD);
        await user.save();
        // Return plain object without Mongoose metadata
        return {
          name: BADGES.EARLY_BIRD.name,
          icon: BADGES.EARLY_BIRD.icon,
          description: BADGES.EARLY_BIRD.description,
          category: BADGES.EARLY_BIRD.category
        };
      }
    }
    return null;
  } catch (error) {
    console.error('Early bird check error:', error);
    return null;
  }
};

export default { checkAndAwardBadges, checkEarlyBird, BADGES };
