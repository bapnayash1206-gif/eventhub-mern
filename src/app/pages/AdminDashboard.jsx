import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../lib/auth';
import api from '../lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import { 
  Shield, Users, Calendar, CheckCircle, XCircle, 
  AlertTriangle, TrendingUp, Activity, Database 
} from 'lucide-react';
import { toast } from 'sonner';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [pendingEvents, setPendingEvents] = useState([]);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchAdminData();
    }
  }, [user]);

  const fetchAdminData = async () => {
    try {
      const [statsRes, eventsRes] = await Promise.all([
        api.get('/events/stats'),
        api.get('/events')
      ]);

      setStats(statsRes.data.stats);
      setPendingEvents(eventsRes.data.events.filter(e => !e.approved));
    } catch (error) {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const approveEvent = async (eventId) => {
    try {
      await api.put(`/events/${eventId}/approve`);
      toast.success('Event approved!');
      fetchAdminData();
    } catch (error) {
      toast.error('Failed to approve event');
    }
  };

  const rejectEvent = async (eventId) => {
    try {
      await api.delete(`/events/${eventId}`);
      toast.success('Event rejected');
      fetchAdminData();
    } catch (error) {
      toast.error('Failed to reject event');
    }
  };

  if (user?.role !== 'admin') {
    return (
      <PageContainer>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-rose-500" />
                Access Denied
              </CardTitle>
              <CardDescription>
                This page is only accessible to administrators.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <SectionHeader
        eyebrow="System Administration"
        title="Admin Dashboard"
        description="Manage users, events, and system settings"
        icon={Shield}
      />

      {/* Admin Stats */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-border/30 bg-gradient-to-br from-indigo-500/10 to-purple-500/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Total Events
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats?.totalEvents || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stats?.upcomingEvents || 0} upcoming
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-border/30 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Users className="w-4 h-4" />
                Total Registrations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats?.totalRegistrations || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stats?.checkedInCount || 0} checked in
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-border/30 bg-gradient-to-br from-amber-500/10 to-orange-500/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                Pending Approval
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{pendingEvents.length}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Requires action
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="border-border/30 bg-gradient-to-br from-rose-500/10 to-pink-500/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Activity className="w-4 h-4" />
                System Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-emerald-400">Active</div>
              <p className="text-xs text-muted-foreground mt-1">
                All systems operational
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Pending Events Section */}
      {pendingEvents.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            Pending Event Approvals
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {pendingEvents.map((event) => (
              <motion.div
                key={event._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <Card className="border-border/30 bg-card/50">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg">{event.title}</CardTitle>
                        <CardDescription className="mt-1">
                          {event.description}
                        </CardDescription>
                        <div className="flex gap-2 mt-3">
                          <Badge variant="outline">{event.category}</Badge>
                          <Badge variant="outline">{event.date}</Badge>
                          <Badge variant="outline">Capacity: {event.capacity}</Badge>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Button
                          size="sm"
                          className="bg-emerald-600 hover:bg-emerald-500"
                          onClick={() => approveEvent(event._id)}
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => rejectEvent(event._id)}
                        >
                          <XCircle className="w-4 h-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-border/30 bg-card/50 hover:bg-card/70 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Users className="w-5 h-5 text-cyan-400" />
                Manage Users
              </CardTitle>
              <CardDescription>
                View and manage user accounts
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-border/30 bg-card/50 hover:bg-card/70 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Database className="w-5 h-5 text-indigo-400" />
                System Settings
              </CardTitle>
              <CardDescription>
                Configure system parameters
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-border/30 bg-card/50 hover:bg-card/70 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                Analytics
              </CardTitle>
              <CardDescription>
                View detailed system analytics
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </PageContainer>
  );
}
