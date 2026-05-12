import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../lib/auth';
import api from '../lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Skeleton } from '../components/ui/skeleton';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import { staggerItem } from '../lib/animations';
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from '../components/ui/chart';
import { Award, Calendar, Users, Trophy, CheckCircle, Download, Sparkles } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#818cf8', '#22d3ee', '#34d399', '#fbbf24'];

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [statsRes, eventsRes] = await Promise.all([
        api.get('/events/stats'),
        api.get('/events?status=upcoming')
      ]);
      setStats(statsRes.data.stats);
      setUpcomingEvents(eventsRes.data.events.slice(0, 3));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    
    // Auto-refresh every 30 seconds to show new events
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  const exportToCSV = async () => {
    try {
      const res = await api.get('/events');
      const events = res.data.events;
      const csvContent = [
        ['Event', 'Date', 'Registered', 'Checked In', 'Capacity'],
        ...events.map(e => [e.title, e.date, e.registered, e.checkedIn, e.capacity])
      ].map(row => row.join(',')).join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'events_report.csv';
      a.click();
    } catch (err) {
      console.error(err);
    }
  };

  const getTimeGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  if (loading) {
    return (
      <PageContainer>
        <div className="space-y-3">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-10 w-72" />
          <Skeleton className="h-5 w-80" />
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-36 rounded-2xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Skeleton className="h-[360px] rounded-2xl" />
          <Skeleton className="h-[360px] rounded-2xl" />
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <SectionHeader
        eyebrow="Your workspace"
        title={`${getTimeGreeting()}, ${user?.name || 'there'}!`}
        description="Track registrations, attendance, and what's next across your events."
        actions={
          (user?.role === 'admin' || user?.role === 'organizer') ? (
            <Button onClick={exportToCSV} className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/20">
              <Download className="mr-2 h-4 w-4" />
              Export report
            </Button>
          ) : null
        }
      />

      {/* Stats Grid */}
      <motion.div
        className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4"
        initial="initial"
        animate="animate"
        variants={{ animate: { transition: { staggerChildren: 0.1 } } }}
      >
        <StatCard
          title="Total events"
          value={stats?.totalEvents || 0}
          description={`${stats?.upcomingEvents || 0} upcoming`}
          icon={Calendar}
          accent="from-indigo-500/15 via-indigo-500/5 to-transparent"
          iconClassName="text-indigo-400"
          glowColor="glow-indigo"
        />
        <StatCard
          title="Registrations"
          value={stats?.totalRegistrations || 0}
          description={`${stats?.checkedInCount || 0} checked in`}
          icon={Users}
          accent="from-cyan-500/15 via-cyan-500/5 to-transparent"
          iconClassName="text-cyan-400"
          glowColor="glow-cyan"
        />
        <StatCard
          title="Events attended"
          value={user?.eventsAttended || 0}
          description="Your participation"
          icon={CheckCircle}
          accent="from-emerald-500/15 via-emerald-500/5 to-transparent"
          iconClassName="text-emerald-400"
          glowColor="glow-emerald"
        />
        <StatCard
          title="Badges earned"
          value={user?.badges?.length || 0}
          description="Keep going!"
          icon={Trophy}
          accent="from-amber-500/15 via-amber-500/5 to-transparent"
          iconClassName="text-amber-400"
          glowColor="glow-amber"
        />
      </motion.div>

      {/* Badges */}
      {user?.badges && user.badges.length > 0 && (
        <motion.div variants={staggerItem}>
          <Card className="border-border/40 bg-card/60 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-amber-400" />
                Your badges
              </CardTitle>
              <CardDescription>Achievements you've unlocked through participation.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {user.badges.map((badge, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ scale: 0, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: idx * 0.1, type: 'spring', stiffness: 260, damping: 20 }}
                  >
                    <Badge variant="secondary" className="gap-1.5 rounded-full px-3 py-1.5 text-sm border border-amber-400/20 bg-amber-400/10 text-amber-300">
                      <Award className="h-4 w-4" />
                      {typeof badge === 'string' ? badge : badge.name}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={staggerItem}>
          <Card className="border-border/40 bg-card/60 backdrop-blur-xl">
            <CardHeader>
              <CardTitle>Attendance Overview</CardTitle>
              <CardDescription>Registration vs Check-in comparison</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                className="h-[320px] w-full"
                config={{
                  registered: { label: 'Registered', color: '#818cf8' },
                  checkedIn: { label: 'Checked in', color: '#22d3ee' },
                }}
              >
                <BarChart data={stats?.attendanceData || []} barCategoryGap={20}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Bar dataKey="registered" fill="#818cf8" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="checkedIn" fill="#22d3ee" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={staggerItem}>
          <Card className="border-border/40 bg-card/60 backdrop-blur-xl">
            <CardHeader>
              <CardTitle>Event Categories</CardTitle>
              <CardDescription>Distribution of events by type</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                className="h-[320px] w-full"
                config={{
                  value: { label: 'Events', color: '#818cf8' },
                }}
              >
                <PieChart>
                  <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
                  <Pie
                    data={stats?.categoryData || []}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={92}
                    dataKey="value"
                    nameKey="name"
                    strokeWidth={2}
                    stroke="rgba(10, 14, 30, 0.8)"
                  >
                    {(stats?.categoryData || []).map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <ChartLegend content={<ChartLegendContent nameKey="name" />} />
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Live Attendance Tracker */}
      {(user?.role === 'organizer' || user?.role === 'admin') && upcomingEvents.length > 0 && (
        <motion.div variants={staggerItem}>
          <Card className="border-border/40 bg-card/60 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                Live Attendance Tracker
              </CardTitle>
              <CardDescription>Real-time check-in progress for upcoming events</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {upcomingEvents.map((event, idx) => {
                const pct = event.registered > 0 ? (event.checkedIn / event.registered) * 100 : 0;
                return (
                  <motion.div
                    key={event._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="space-y-2"
                  >
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-foreground">{event.title}</span>
                      <span className="text-muted-foreground">
                        <span className="text-emerald-400 font-semibold">{event.checkedIn}</span>/{event.registered} checked in
                      </span>
                    </div>
                    <div className="relative h-2 rounded-full bg-muted/50 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 1, delay: 0.3 + idx * 0.1, ease: 'easeOut' }}
                        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400"
                      />
                    </div>
                  </motion.div>
                );
              })}
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Upcoming Events */}
      <motion.div variants={staggerItem}>
        <Card className="border-border/40 bg-card/60 backdrop-blur-xl">
          <CardHeader>
            <CardTitle>Upcoming events</CardTitle>
            <CardDescription>Events happening soon</CardDescription>
          </CardHeader>
          <CardContent>
            {upcomingEvents.length === 0 ? (
              <p className="py-10 text-center text-sm text-muted-foreground">No upcoming events</p>
            ) : (
              <div className="space-y-3">
                {upcomingEvents.map((event, idx) => (
                  <motion.div
                    key={event._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    whileHover={{ x: 4, transition: { duration: 0.15 } }}
                    className="flex items-center gap-4 rounded-xl border border-border/40 bg-card/40 p-4 transition-colors hover:bg-card/60 cursor-pointer"
                  >
                    <div className="rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 p-3">
                      <Calendar className="h-5 w-5 text-indigo-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">{event.title}</h3>
                      <p className="text-sm text-muted-foreground">{event.date} at {event.time}</p>
                    </div>
                    <Badge className="rounded-full border-border/40 bg-secondary/50" variant="secondary">{event.category}</Badge>
                  </motion.div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </PageContainer>
  );
}
