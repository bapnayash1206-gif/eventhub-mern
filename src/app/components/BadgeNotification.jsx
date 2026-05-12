import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useEffect } from 'react';

export default function BadgeNotification({ badge, onClose }) {
  useEffect(() => {
    if (badge) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#fbbf24', '#f59e0b', '#d97706', '#b45309']
      });
    }
  }, [badge]);

  if (!badge || typeof badge !== 'object') return null;

  // Ensure badge properties are strings
  const badgeIcon = typeof badge.icon === 'string' ? badge.icon : '🏆';
  const badgeName = typeof badge.name === 'string' ? badge.name : 'Achievement';
  const badgeDesc = typeof badge.description === 'string' ? badge.description : 'Badge earned!';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -50, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -50, scale: 0.8 }}
        transition={{ type: 'spring', stiffness: 200 }}
        className="fixed top-20 right-4 z-50 bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-2xl shadow-2xl p-6 max-w-sm border-2 border-amber-300/50"
      >
        <button 
          onClick={onClose} 
          className="absolute top-2 right-2 hover:bg-white/20 rounded-full p-1 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
        
        <div className="text-center">
          <motion.div 
            className="text-6xl mb-3"
            animate={{ 
              rotate: [0, -10, 10, -10, 10, 0],
              scale: [1, 1.1, 1, 1.1, 1]
            }}
            transition={{ duration: 0.5 }}
          >
            {badgeIcon}
          </motion.div>
          
          <h3 className="text-xl font-bold mb-1">🎉 New Badge Earned!</h3>
          <p className="text-lg font-semibold mb-2">{badgeName}</p>
          <p className="text-sm opacity-90">{badgeDesc}</p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
