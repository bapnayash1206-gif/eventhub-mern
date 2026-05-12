import { motion } from 'motion/react';
import { Badge } from './ui/badge';

export default function BadgeDisplay({ badges }) {
  if (!badges || badges.length === 0) {
    return (
      <div className="text-sm text-muted-foreground text-center py-8">
        <div className="text-4xl mb-2">🏆</div>
        <p>No badges earned yet.</p>
        <p className="text-xs mt-1">Attend events to earn badges!</p>
      </div>
    );
  }

  // Normalize badges to handle both old (string) and new (object) formats
  const normalizedBadges = badges.map((badge, index) => {
    // If badge is a string (old format), convert to object
    if (typeof badge === 'string') {
      return {
        name: badge,
        icon: '🏆',
        description: 'Achievement unlocked',
        earnedAt: new Date(),
        _id: index
      };
    }
    // If badge is already an object, ensure all properties are primitives
    return {
      name: String(badge.name || 'Badge'),
      icon: String(badge.icon || '🏆'),
      description: String(badge.description || 'Achievement unlocked'),
      earnedAt: badge.earnedAt || new Date(),
      _id: badge._id || index
    };
  });

  return (
    <div className="flex flex-wrap gap-3">
      {normalizedBadges.map((badge, index) => (
        <motion.div
          key={badge._id || index}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', delay: index * 0.1, stiffness: 200 }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="group relative"
        >
          <Badge className="text-base px-4 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-amber-500/30 hover:from-amber-500/30 hover:to-orange-500/30 transition-all cursor-pointer">
            <span className="text-xl mr-2">{badge.icon}</span>
            <span className="font-semibold">{badge.name}</span>
          </Badge>
          
          {/* Tooltip */}
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-card border border-border/50 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
            <p className="text-xs font-medium">{badge.description}</p>
            <p className="text-[10px] text-muted-foreground mt-1">
              Earned: {new Date(badge.earnedAt).toLocaleDateString()}
            </p>
            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-card"></div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
