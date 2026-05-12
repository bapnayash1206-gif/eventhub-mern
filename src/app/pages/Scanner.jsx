import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import api from '../lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Skeleton } from '../components/ui/skeleton';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import EmptyState from '../components/EmptyState';
import StatCard from '../components/StatCard';
import BadgeNotification from '../components/BadgeNotification';
import { ScanLine, CheckCircle, XCircle, Search, Activity, AlertTriangle, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function Scanner() {
  const [ticketId, setTicketId] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [scanEvent, setScanEvent] = useState(null);
  const [stats, setStats] = useState(null);
  const [recentCheckIns, setRecentCheckIns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [flash, setFlash] = useState(null);
  const [newBadge, setNewBadge] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/scanner/stats');
      setStats(res.data.stats);
      setRecentCheckIns(res.data.recentCheckIns);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleScan = async () => {
    if (!ticketId.trim()) return;
    setScanning(true);
    try {
      const res = await api.post('/scanner/checkin', { ticketId });
      setScanResult(res.data.registration);
      setScanEvent(res.data.event);
      
      // Show badge notification if earned
      if (res.data.newBadges && res.data.newBadges.length > 0) {
        setNewBadge(res.data.newBadges[0]);
        setTimeout(() => setNewBadge(null), 5000);
      }
      
      toast.success('Check-in successful! 🎉');
      setFlash('success');
      setTicketId('');
      fetchStats();

      // Celebration confetti
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors: ['#34d399', '#22d3ee', '#818cf8'] });
    } catch (err) {
      const msg = err.response?.data?.message || err.data?.message || err.message || 'Scan failed';
      if (err.response?.data?.registration || err.data?.registration) {
        const data = err.response?.data || err.data;
        setScanResult(data.registration);
        setScanEvent(data.event);
        toast.warning(msg);
        setFlash('warning');
      } else {
        setScanResult(null);
        setScanEvent(null);
        toast.error(msg);
        setFlash('error');
      }
    } finally {
      setScanning(false);
    }
    window.setTimeout(() => setFlash(null), 1200);
  };

  return (
    <PageContainer>
      <BadgeNotification badge={newBadge} onClose={() => setNewBadge(null)} />
      
      <SectionHeader
        eyebrow="On-site operations"
        title="Scanner"
        description="Validate tickets, check in attendees, and monitor real-time activity."
      />

      {/* Stats Row */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
        initial="initial"
        animate="animate"
        variants={{ animate: { transition: { staggerChildren: 0.1 } } }}
      >
        <StatCard
          title="Total Registered"
          value={stats?.total || 0}
          icon={Activity}
          accent="from-indigo-500/15 via-transparent to-transparent"
          iconClassName="text-indigo-400"
          glowColor="glow-indigo"
        />
        <StatCard
          title="Checked In"
          value={stats?.checkedIn || 0}
          icon={CheckCircle}
          accent="from-emerald-500/15 via-transparent to-transparent"
          iconClassName="text-emerald-400"
          glowColor="glow-emerald"
        />
        <StatCard
          title="Pending"
          value={stats?.pending || 0}
          icon={AlertTriangle}
          accent="from-amber-500/15 via-transparent to-transparent"
          iconClassName="text-amber-400"
          glowColor="glow-amber"
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scanner Input */}
        <Card className="border-border/30 bg-card/50 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ScanLine className="h-5 w-5 text-primary" />
              Scan Ticket
            </CardTitle>
            <CardDescription>Enter the ticket ID to check-in</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                placeholder="Enter Ticket ID (e.g., TKT-TE-A3F2B1)"
                value={ticketId}
                onChange={(e) => setTicketId(e.target.value.toUpperCase())}
                onKeyDown={(e) => e.key === 'Enter' && handleScan()}
                className="h-12 flex-1 rounded-xl bg-input-background border-border/50 font-mono text-sm tracking-wider focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
              />
              <Button
                onClick={handleScan}
                disabled={scanning}
                className="h-12 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/20 px-6"
              >
                {scanning ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Search className="w-4 h-4 mr-2" />}
                {scanning ? 'Scanning...' : 'Scan'}
              </Button>
            </div>

            {/* Scan Area */}
            <motion.div
              animate={
                flash === 'success' ? { boxShadow: ['0 0 0 rgba(16,185,129,0)', '0 0 40px rgba(16,185,129,0.3)', '0 0 0 rgba(16,185,129,0)'] }
                : flash === 'error' ? { x: [0, -8, 8, -4, 4, 0] }
                : flash === 'warning' ? { boxShadow: ['0 0 0 rgba(245,158,11,0)', '0 0 40px rgba(245,158,11,0.3)', '0 0 0 rgba(245,158,11,0)'] }
                : {}
              }
              transition={{ duration: 0.6 }}
              className={`rounded-2xl border-2 border-dashed p-8 text-center transition-all ${
                flash === 'success'
                  ? 'border-emerald-400/40 bg-emerald-400/5'
                  : flash === 'error'
                    ? 'border-rose-400/40 bg-rose-400/5'
                    : flash === 'warning'
                      ? 'border-amber-400/40 bg-amber-400/5'
                      : 'border-border/30 bg-card/20'
              }`}
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ScanLine className="mx-auto mb-3 h-16 w-16 text-primary/40" />
              </motion.div>
              <p className="text-sm text-muted-foreground">
                Enter a ticket ID, then press Enter or click Scan
              </p>
            </motion.div>

            {/* Scan Result */}
            <AnimatePresence mode="wait">
              {scanResult && (
                <motion.div
                  key={scanResult.ticketId}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                  className={`rounded-2xl border-2 p-5 ${
                    scanResult.checkedIn
                      ? 'border-emerald-400/30 bg-emerald-400/5'
                      : 'border-rose-400/30 bg-rose-400/5'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    >
                      {scanResult.checkedIn
                        ? <div className="rounded-full bg-emerald-400/10 p-2"><CheckCircle className="w-8 h-8 text-emerald-400" /></div>
                        : <div className="rounded-full bg-rose-400/10 p-2"><XCircle className="w-8 h-8 text-rose-400" /></div>
                      }
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-foreground">{scanResult.studentName}</h3>
                      <p className="text-sm text-muted-foreground">{scanResult.studentEmail}</p>
                      <p className="text-sm font-mono text-primary mt-1">{scanResult.ticketId}</p>
                      {scanEvent && (
                        <p className="text-sm font-medium text-foreground/80 mt-2">{scanEvent.title}</p>
                      )}
                      <Badge
                        className={`mt-3 ${scanResult.checkedIn ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' : 'border-rose-400/30 bg-rose-400/10 text-rose-300'}`}
                      >
                        {scanResult.checkedIn ? '✓ Checked In' : '✗ Not Checked In'}
                      </Badge>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        {/* Recent Check-ins */}
        <Card className="border-border/30 bg-card/50 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Recent Check-ins
            </CardTitle>
            <CardDescription>Last 5 attendees checked in</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-16 rounded-xl" />)}
              </div>
            ) : recentCheckIns.length === 0 ? (
              <EmptyState
                icon={Activity}
                title="No check-ins yet"
                description="Start scanning tickets to see recent activity."
              />
            ) : (
              <div className="space-y-2">
                {recentCheckIns.map((reg, idx) => (
                  <motion.div
                    key={reg._id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    className="flex items-center gap-3 rounded-xl border border-border/30 bg-card/30 p-3 hover:bg-card/50 transition-colors"
                  >
                    <div className="rounded-full bg-emerald-400/10 p-1.5">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{reg.studentName}</p>
                      <p className="text-[11px] font-mono text-muted-foreground">{reg.ticketId}</p>
                      {reg.eventId && (
                        <p className="text-[11px] text-muted-foreground/60 truncate">{reg.eventId.title}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
