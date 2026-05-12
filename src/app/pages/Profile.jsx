import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../lib/auth';
import api from '../lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Skeleton } from '../components/ui/skeleton';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import EmptyState from '../components/EmptyState';
import QRTicket from '../components/QRTicket';
import BadgeDisplay from '../components/BadgeDisplay';
import { User, Mail, Award, Calendar, Edit2, Save, Ticket, Zap, Trophy } from 'lucide-react';
import { toast } from 'sonner';

const roleGradients = {
  student: 'from-cyan-500 to-blue-600',
  organizer: 'from-amber-500 to-orange-600',
  admin: 'from-rose-500 to-pink-600',
};

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const res = await api.get('/registrations/me');
      setRegistrations(res.data.registrations);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      await updateProfile({ name, email });
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    }
  };

  const attendedEvents = registrations.filter(r => r.checkedIn);

  return (
    <PageContainer>
      <SectionHeader
        eyebrow="Account"
        title="Profile"
        description="Manage your details and review your recent registrations."
      />

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl border border-border/30 bg-card/50 backdrop-blur-xl p-8"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-bl-full" />
        <div className="relative flex flex-col sm:flex-row items-center gap-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className={`rounded-full p-[3px] bg-gradient-to-br ${roleGradients[user?.role] || 'from-indigo-500 to-purple-600'} shadow-xl`}
          >
            <Avatar className="w-24 h-24 border-3 border-background">
              <AvatarFallback className="text-3xl font-bold bg-background/90 text-foreground">
                {user?.name?.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </motion.div>
          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-bold text-gradient font-['Space_Grotesk']">{user?.name}</h2>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
            <Badge className={`mt-2 capitalize ${
              user?.role === 'student' ? 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300'
              : user?.role === 'organizer' ? 'border-amber-400/30 bg-amber-400/10 text-amber-300'
              : 'border-rose-400/30 bg-rose-400/10 text-rose-300'
            }`}>
              {user?.role}
            </Badge>
          </div>
          <div className="sm:ml-auto">
            {!isEditing ? (
              <Button variant="outline" className="rounded-xl border-border/40" onClick={() => setIsEditing(true)}>
                <Edit2 className="w-4 h-4 mr-2" />Edit
              </Button>
            ) : (
              <Button className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600" onClick={handleSave}>
                <Save className="w-4 h-4 mr-2" />Save
              </Button>
            )}
          </div>
        </div>

        {isEditing && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-6 space-y-4 border-t border-border/20 pt-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} className="rounded-xl bg-input-background border-border/50" />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-xl bg-input-background border-border/50" />
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Stats + XP */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
        initial="initial"
        animate="animate"
        variants={{ animate: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.div variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }}
          className="rounded-2xl border border-indigo-400/20 bg-indigo-400/5 backdrop-blur-xl p-5 flex items-center gap-4"
        >
          <div className="rounded-xl bg-indigo-400/10 p-3"><Calendar className="w-5 h-5 text-indigo-400" /></div>
          <div>
            <p className="text-sm text-muted-foreground">Registered</p>
            <p className="text-2xl font-bold">{registrations.length}</p>
          </div>
        </motion.div>
        <motion.div variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }}
          className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 backdrop-blur-xl p-5 flex items-center gap-4"
        >
          <div className="rounded-xl bg-emerald-400/10 p-3"><Zap className="w-5 h-5 text-emerald-400" /></div>
          <div>
            <p className="text-sm text-muted-foreground">Attended (XP)</p>
            <p className="text-2xl font-bold text-emerald-400">{attendedEvents.length}</p>
          </div>
        </motion.div>
        <motion.div variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }}
          className="rounded-2xl border border-amber-400/20 bg-amber-400/5 backdrop-blur-xl p-5 flex items-center gap-4"
        >
          <div className="rounded-xl bg-amber-400/10 p-3"><Trophy className="w-5 h-5 text-amber-400" /></div>
          <div>
            <p className="text-sm text-muted-foreground">Badges</p>
            <p className="text-2xl font-bold text-amber-400">{user?.badges?.length || 0}</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Badges */}
      <Card className="border-border/30 bg-card/50 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            🏆 Badges & Achievements
          </CardTitle>
          <CardDescription>
            {user?.badges?.length || 0} badges earned through event participation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <BadgeDisplay badges={user?.badges || []} />
        </CardContent>
      </Card>

      {/* Recent Registrations with QR */}
      <Card className="border-border/30 bg-card/50 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Ticket className="w-5 h-5 text-primary" />My Tickets</CardTitle>
          <CardDescription>Your event registrations with QR codes</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-3">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}</div>
          ) : registrations.length === 0 ? (
            <EmptyState icon={Ticket} title="No registrations yet" description="Register for an event to see tickets here." />
          ) : (
            <div className="space-y-3">
              {registrations.slice(0, 5).map((reg, idx) => {
                const event = reg.eventId;
                if (!event) return null;
                return (
                  <motion.div
                    key={reg._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center gap-4 rounded-xl border border-border/30 bg-card/30 p-4 hover:bg-card/50 transition-colors"
                  >
                    {event.image && (
                      <img src={event.image} alt={event.title} className="w-14 h-14 object-cover rounded-lg" />
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm truncate">{event.title}</h3>
                      <p className="text-xs text-muted-foreground">{event.date} · {event.time}</p>
                      <p className="text-[11px] font-mono text-primary mt-0.5">{reg.ticketId}</p>
                    </div>
                    <div className="flex flex-col gap-1.5 items-end">
                      <Badge variant={reg.status === 'confirmed' ? 'default' : 'secondary'} className="text-[10px]">
                        {reg.status}
                      </Badge>
                      {reg.checkedIn && (
                        <Badge className="text-[10px] border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                          ✓ Attended
                        </Badge>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </PageContainer>
  );
}
