import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import api from '../lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Skeleton } from '../components/ui/skeleton';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import EmptyState from '../components/EmptyState';
import { Trophy, Medal, Award, Users, Crown, Zap } from 'lucide-react';
import { useAuth } from '../lib/auth';

const podiumConfig = [
  { icon: Crown, ringColor: 'ring-yellow-400/50', gradient: 'from-yellow-500 to-amber-600', cardClass: 'podium-gold', label: '1st', trophy: '👑' },
  { icon: Medal, ringColor: 'ring-gray-300/50', gradient: 'from-gray-300 to-gray-500', cardClass: 'podium-silver', label: '2nd', trophy: '🥈' },
  { icon: Award, ringColor: 'ring-amber-600/50', gradient: 'from-amber-600 to-orange-700', cardClass: 'podium-bronze', label: '3rd', trophy: '🥉' },
];

export default function Leaderboard() {
  const { user } = useAuth();
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/auth/leaderboard')
      .then(res => setLeaderboard(res.data.leaderboard))
      .catch(() => setLeaderboard([]))
      .finally(() => setLoading(false));
  }, []);

  const top3 = leaderboard.slice(0, 3);
  const rest = leaderboard.slice(3);

  return (
    <PageContainer>
      <SectionHeader
        eyebrow="Recognition"
        title="Leaderboard"
        description="Top students ranked by event participation and achievements."
      />

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-72 rounded-2xl" />)}
        </div>
      ) : (
        <>
          {/* Podium */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial="initial"
            animate="animate"
            variants={{ animate: { transition: { staggerChildren: 0.15 } } }}
          >
            {top3.map((student, idx) => {
              const config = podiumConfig[idx];
              return (
                <motion.div
                  key={student.id}
                  variants={{
                    initial: { opacity: 0, y: 40, scale: 0.9 },
                    animate: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 200, damping: 20 } },
                  }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                >
                  <Card className={`${config.cardClass} backdrop-blur-xl overflow-hidden relative`}>
                    {/* Rank badge */}
                    <div className="absolute top-4 right-4">
                      <span className="text-3xl">{config.trophy}</span>
                    </div>

                    <CardHeader className="text-center pb-2 pt-6">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3 + idx * 0.1, type: 'spring', stiffness: 260, damping: 20 }}
                        className="flex justify-center mb-3"
                      >
                        <div className={`rounded-full p-[3px] bg-gradient-to-br ${config.gradient} shadow-lg`}>
                          <Avatar className="w-20 h-20 border-3 border-background">
                            <AvatarFallback className="text-2xl font-bold bg-background/90 text-foreground">
                              {student.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                      </motion.div>
                      <CardTitle className="text-lg font-bold">{student.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center space-y-3 pb-6">
                      <div className="flex items-center justify-center gap-2">
                        <Zap className="w-5 h-5 text-amber-400" />
                        <span className="text-3xl font-bold text-gradient">{student.eventsAttended}</span>
                        <span className="text-sm text-muted-foreground">XP</span>
                      </div>
                      {student.badges.length > 0 && (
                        <div className="flex flex-wrap justify-center gap-1">
                          {student.badges.map((badge, i) => (
                            <motion.div
                              key={i}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: 0.5 + i * 0.1, type: 'spring' }}
                            >
                              <Badge variant="secondary" className="text-[10px] border-border/30 bg-secondary/50">
                                🏆 {typeof badge === 'string' ? badge : badge.name}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Full Rankings */}
          <Card className="border-border/30 bg-card/50 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-amber-400" />
                All Rankings
              </CardTitle>
              <CardDescription>Complete leaderboard for this semester</CardDescription>
            </CardHeader>
            <CardContent>
              {leaderboard.length === 0 ? (
                <EmptyState
                  icon={Users}
                  title="No ranking data yet"
                  description="Once students attend events, rankings will appear here."
                />
              ) : (
                <div className="space-y-2">
                  {leaderboard.map((student, idx) => {
                    const isCurrentUser = user?.id === student.id || user?.email?.split('@')[0] === student.name?.toLowerCase()?.replace(' ', '');
                    const isTop3 = idx < 3;
                    return (
                      <motion.div
                        key={student.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        whileHover={{ x: 4 }}
                        className={`flex items-center gap-4 p-3 rounded-xl border transition-all ${
                          isCurrentUser
                            ? 'border-primary/30 bg-primary/5 shadow-lg shadow-primary/5'
                            : isTop3
                              ? 'border-amber-400/15 bg-amber-400/5'
                              : 'border-border/20 bg-card/20 hover:bg-card/40'
                        }`}
                      >
                        {/* Rank */}
                        <div className={`flex items-center justify-center w-10 h-10 rounded-xl font-bold text-sm ${
                          idx === 0 ? 'bg-yellow-400/15 text-yellow-400'
                          : idx === 1 ? 'bg-gray-300/15 text-gray-300'
                          : idx === 2 ? 'bg-amber-600/15 text-amber-500'
                          : 'bg-muted/50 text-muted-foreground'
                        }`}>
                          {idx < 3 ? podiumConfig[idx].trophy : `#${idx + 1}`}
                        </div>

                        {/* Avatar */}
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className={`text-sm font-semibold ${isTop3 ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white' : 'bg-muted text-foreground'}`}>
                            {student.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-sm text-foreground truncate">
                            {student.name}
                            {isCurrentUser && <span className="text-primary ml-2 text-xs">(You)</span>}
                          </h3>
                          <div className="flex items-center gap-1 mt-0.5">
                            <Zap className="w-3 h-3 text-amber-400" />
                            <span className="text-xs font-semibold text-amber-400">{student.eventsAttended} XP</span>
                          </div>
                        </div>

                        {/* Badges */}
                        <div className="hidden sm:flex flex-wrap justify-end gap-1 max-w-[200px]">
                          {student.badges.map((badge, i) => (
                            <Badge key={i} variant="outline" className="text-[10px] border-border/20">🏆 {typeof badge === 'string' ? badge : badge.name}</Badge>
                          ))}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </PageContainer>
  );
}
