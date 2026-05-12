import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { useAuth } from '../lib/auth';
import api from '../lib/api';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Skeleton } from '../components/ui/skeleton';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import EmptyState from '../components/EmptyState';
import QRTicket from '../components/QRTicket';
import BadgeNotification from '../components/BadgeNotification';
import { MapPin, Users, Clock, Star, Download, CheckCircle, XCircle, CalendarSearch, Loader2, QrCode, Plus } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { toast } from 'sonner';

const categoryColors = {
  Technical: 'border-blue-400/30 bg-blue-400/10 text-blue-300',
  Cultural: 'border-purple-400/30 bg-purple-400/10 text-purple-300',
  Sports: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  Workshop: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
};

export default function Events() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [myRegistrations, setMyRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackComment, setFeedbackComment] = useState('');
  const [registeringId, setRegisteringId] = useState(null);
  const [showTicketFor, setShowTicketFor] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [newBadge, setNewBadge] = useState(null);
  const [newEvent, setNewEvent] = useState({
    title: '', description: '', category: 'Technical', date: '', time: '', 
    location: '', capacity: 100, image: '', resources: '', sponsors: '', mapLink: '', organizer: ''
  });

  const getImageUrl = (url) => {
    if (!url) return 'https://images.unsplash.com/photo-1540575467063-178a50c2df87';
    if (url.startsWith('http')) return url;
    return `http://localhost:5000${url}`;
  };

  useEffect(() => {
    fetchEvents();
    if (user?.role === 'student') fetchMyRegistrations();
  }, []);

  const fetchEvents = async () => {
    try {
      const params = {};
      if (categoryFilter !== 'all') params.category = categoryFilter;
      if (searchQuery) params.search = searchQuery;
      const res = await api.get('/events', { params });
      setEvents(res.data.events);
    } catch (err) {
      toast.error('Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  const fetchMyRegistrations = async () => {
    try {
      const res = await api.get('/registrations/me');
      setMyRegistrations(res.data.registrations);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!loading) fetchEvents();
  }, [searchQuery, categoryFilter]);

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    try {
      let finalImageUrl = newEvent.image;
      
      if (imageFile) {
        const formData = new FormData();
        formData.append('image', imageFile);
        const uploadRes = await api.post('/upload', formData);
        finalImageUrl = uploadRes.data.imageUrl;
      }

      const payload = {
        ...newEvent,
        organizer: newEvent.organizer || user?.name || 'Organizer',
        image: finalImageUrl,
        capacity: Number(newEvent.capacity),
        resources: newEvent.resources ? newEvent.resources.split(',').map(s => s.trim()) : [],
        sponsors: newEvent.sponsors ? newEvent.sponsors.split(',').map(s => s.trim()) : [],
      };
      await api.post('/events', payload);
      toast.success('Event created successfully! Pending admin approval.');
      setIsCreateModalOpen(false);
      setImageFile(null);
      setNewEvent({ title: '', description: '', category: 'Technical', date: '', time: '', location: '', capacity: 100, image: '', resources: '', sponsors: '', mapLink: '', organizer: '' });
      fetchEvents();
    } catch (err) {
      console.error('Event creation error:', err);
      toast.error(err.message || 'Failed to create event');
    }
  };

  const handleRegister = async (eventId) => {
    setRegisteringId(eventId);
    try {
      const res = await api.post('/registrations', { eventId });
      
      // Show badge notification if earned
      if (res.data.earlyBirdBadge) {
        setNewBadge(res.data.earlyBirdBadge);
        setTimeout(() => setNewBadge(null), 5000);
      }
      
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 }, colors: ['#818cf8', '#22d3ee', '#34d399'] });
      toast.success('Registered successfully! 🎉');
      fetchEvents();
      fetchMyRegistrations();
      // Show QR ticket
      setShowTicketFor(res.data.registration);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setRegisteringId(null);
    }
  };

  const handleFeedback = async (eventId) => {
    try {
      const reg = myRegistrations.find(r => r.eventId?._id === eventId || r.eventId === eventId);
      if (!reg) return;
      const res = await api.post(`/registrations/${reg._id}/feedback`, {
        rating: feedbackRating,
        comment: feedbackComment
      });
      
      // Show badge notification if earned
      if (res.data.newBadges && res.data.newBadges.length > 0) {
        setNewBadge(res.data.newBadges[0]);
        setTimeout(() => setNewBadge(null), 5000);
      }
      
      toast.success('Feedback submitted!');
      setFeedbackComment('');
      fetchMyRegistrations();
      fetchEvents();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit feedback');
    }
  };

  const downloadCertificate = (event) => {
    const reg = myRegistrations.find(r => r.eventId?._id === event._id || r.eventId === event._id);
    if (!reg || !reg.checkedIn) {
      toast.error('Certificate only available for attended events');
      return;
    }

    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    doc.setFillColor(10, 14, 26);
    doc.rect(0, 0, 297, 210, 'F');
    doc.setDrawColor(129, 140, 248);
    doc.setLineWidth(2);
    doc.rect(10, 10, 277, 190);
    doc.setDrawColor(34, 211, 238);
    doc.setLineWidth(0.5);
    doc.rect(14, 14, 269, 182);
    doc.setFontSize(36);
    doc.setTextColor(129, 140, 248);
    doc.text('CERTIFICATE OF PARTICIPATION', 148.5, 50, { align: 'center' });
    doc.setFontSize(16);
    doc.setTextColor(148, 163, 184);
    doc.text('This is to certify that', 148.5, 80, { align: 'center' });
    doc.setFontSize(28);
    doc.setTextColor(226, 232, 240);
    doc.text(user?.name || '', 148.5, 100, { align: 'center' });
    doc.setFontSize(16);
    doc.setTextColor(148, 163, 184);
    doc.text('has successfully participated in', 148.5, 115, { align: 'center' });
    doc.setFontSize(22);
    doc.setTextColor(34, 211, 238);
    doc.text(event.title, 148.5, 135, { align: 'center' });
    doc.setFontSize(14);
    doc.setTextColor(100, 116, 139);
    doc.text(`Date: ${event.date} | Ticket ID: ${reg.ticketId}`, 148.5, 160, { align: 'center' });
    doc.setFontSize(12);
    doc.setTextColor(100, 116, 139);
    doc.text('EventHub — College Event Management', 148.5, 185, { align: 'center' });
    doc.save(`certificate-${event.title.replace(/\s+/g, '-')}.pdf`);
    toast.success('Certificate downloaded!');
  };

  const approveEvent = async (eventId) => {
    try {
      await api.put(`/events/${eventId}/approve`);
      toast.success('Event approved!');
      fetchEvents();
    } catch (err) {
      toast.error('Failed to approve event');
    }
  };

  const rejectEvent = async (eventId) => {
    try {
      await api.delete(`/events/${eventId}`);
      toast.success('Event rejected');
      fetchEvents();
    } catch (err) {
      toast.error('Failed to reject event');
    }
  };

  const isRegistered = (eventId) =>
    myRegistrations.some(r => r.eventId?._id === eventId || r.eventId === eventId);

  const getRegistration = (eventId) =>
    myRegistrations.find(r => r.eventId?._id === eventId || r.eventId === eventId);

  const hasAttended = (eventId) =>
    myRegistrations.some(r => (r.eventId?._id === eventId || r.eventId === eventId) && r.checkedIn);

  const hasFeedback = (eventId) =>
    myRegistrations.some(r => (r.eventId?._id === eventId || r.eventId === eventId) && r.feedback?.rating);

  if (loading) {
    return (
      <PageContainer>
        <div className="space-y-3">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-10 w-56" />
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-[420px] rounded-2xl" />
          ))}
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <BadgeNotification badge={newBadge} onClose={() => setNewBadge(null)} />
      
      <SectionHeader
        eyebrow="Explore & manage"
        title="Events"
        description="Discover upcoming events, track registrations, and manage approvals."
      />

      {/* Search & Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <Input
            placeholder="Search events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-11 rounded-xl sm:max-w-sm bg-input-background border-border/50 focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
          />
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="h-11 w-full rounded-xl sm:w-56 bg-input-background border-border/50">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              <SelectItem value="Technical">Technical</SelectItem>
              <SelectItem value="Cultural">Cultural</SelectItem>
              <SelectItem value="Sports">Sports</SelectItem>
              <SelectItem value="Workshop">Workshop</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-muted-foreground">
            {events.length} event{events.length === 1 ? '' : 's'}
          </div>
          {(user?.role === 'organizer' || user?.role === 'admin') && (
            <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
              <DialogTrigger asChild>
                <Button className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/20">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Event
                </Button>
              </DialogTrigger>
              <DialogContent className="border-border/30 bg-card/95 backdrop-blur-3xl max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create New Event</DialogTitle>
                  <DialogDescription>Fill in the details to propose a new event. It will be pending admin approval.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreateEvent} className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Title</Label>
                      <Input required value={newEvent.title} onChange={e => setNewEvent({...newEvent, title: e.target.value})} className="bg-input-background border-border/50" />
                    </div>
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Select value={newEvent.category} onValueChange={v => setNewEvent({...newEvent, category: v})}>
                        <SelectTrigger className="bg-input-background border-border/50"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Technical">Technical</SelectItem>
                          <SelectItem value="Cultural">Cultural</SelectItem>
                          <SelectItem value="Sports">Sports</SelectItem>
                          <SelectItem value="Workshop">Workshop</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2 col-span-2">
                      <Label>Description</Label>
                      <Textarea required value={newEvent.description} onChange={e => setNewEvent({...newEvent, description: e.target.value})} className="bg-input-background border-border/50" />
                    </div>
                    <div className="space-y-2">
                      <Label>Organizer / Club</Label>
                      <Input required value={newEvent.organizer} onChange={e => setNewEvent({...newEvent, organizer: e.target.value})} placeholder="e.g. Tech Club" className="bg-input-background border-border/50" />
                    </div>
                    <div className="space-y-2">
                      <Label>Date</Label>
                      <Input type="date" required value={newEvent.date} onChange={e => setNewEvent({...newEvent, date: e.target.value})} className="bg-input-background border-border/50" />
                    </div>
                    <div className="space-y-2">
                      <Label>Time</Label>
                      <Input type="time" required value={newEvent.time} onChange={e => setNewEvent({...newEvent, time: e.target.value})} className="bg-input-background border-border/50" />
                    </div>
                    <div className="space-y-2">
                      <Label>Location</Label>
                      <Input required value={newEvent.location} onChange={e => setNewEvent({...newEvent, location: e.target.value})} className="bg-input-background border-border/50" />
                    </div>
                    <div className="space-y-2">
                      <Label>Capacity</Label>
                      <Input type="number" required min="1" value={newEvent.capacity} onChange={e => setNewEvent({...newEvent, capacity: e.target.value})} className="bg-input-background border-border/50" />
                    </div>
                    <div className="space-y-2 col-span-2">
                      <Label>Event Cover Image (Recommended: 16:9 ratio, min 800x450px)</Label>
                      <Input type="file" accept="image/*" onChange={e => {
                        if (e.target.files[0]) setImageFile(e.target.files[0]);
                      }} className="bg-input-background border-border/50 text-muted-foreground file:text-primary file:bg-primary/10 file:border-0 file:rounded-md file:px-3 file:py-1 hover:file:bg-primary/20 cursor-pointer" />
                      {imageFile && (
                        <div className="mt-2 text-xs text-emerald-400">Selected: {imageFile.name}</div>
                      )}
                    </div>
                    <div className="space-y-2 col-span-2">
                      <Label>Map Link</Label>
                      <Input value={newEvent.mapLink} onChange={e => setNewEvent({...newEvent, mapLink: e.target.value})} placeholder="https://maps.google.com/?q=..." className="bg-input-background border-border/50" />
                    </div>
                    <div className="space-y-2">
                      <Label>Resources (comma separated)</Label>
                      <Input value={newEvent.resources} onChange={e => setNewEvent({...newEvent, resources: e.target.value})} placeholder="Projector, Mic" className="bg-input-background border-border/50" />
                    </div>
                    <div className="space-y-2">
                      <Label>Sponsors (comma separated)</Label>
                      <Input value={newEvent.sponsors} onChange={e => setNewEvent({...newEvent, sponsors: e.target.value})} placeholder="TechCorp, Google" className="bg-input-background border-border/50" />
                    </div>
                  </div>
                  <DialogFooter className="mt-4">
                    <Button type="button" variant="ghost" onClick={() => setIsCreateModalOpen(false)}>Cancel</Button>
                    <Button type="submit" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-0 shadow-lg shadow-indigo-500/20">Submit Request</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>

      {/* QR Ticket Dialog */}
      <Dialog open={!!showTicketFor} onOpenChange={() => setShowTicketFor(null)}>
        <DialogContent className="border-border/30 bg-card/90 backdrop-blur-2xl max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-center">🎉 Registration Confirmed!</DialogTitle>
            <DialogDescription className="text-center">Here's your digital ticket</DialogDescription>
          </DialogHeader>
          {showTicketFor && (
            <QRTicket
              ticketId={showTicketFor.ticketId}
              studentName={showTicketFor.studentName}
              eventTitle={showTicketFor.eventId?.title || 'Event'}
              eventDate={showTicketFor.eventId?.date}
              eventLocation={showTicketFor.eventId?.location}
            />
          )}
        </DialogContent>
      </Dialog>

      {events.length === 0 ? (
        <EmptyState
          icon={CalendarSearch}
          title="No events match your filters"
          description="Try clearing the category filter or searching with fewer keywords."
        />
      ) : (
        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
          initial="initial"
          animate="animate"
          variants={{ animate: { transition: { staggerChildren: 0.06 } } }}
        >
          {events.map(event => {
            const isPastEvent = event.status === 'completed';
            const userRegistered = isRegistered(event._id);
            const userAttended = hasAttended(event._id);
            const userFeedback = hasFeedback(event._id);
            const reg = getRegistration(event._id);

            return (
              <motion.div
                key={event._id}
                variants={{
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <Card className="flex flex-col h-full border-border/30 bg-card/50 backdrop-blur-xl overflow-hidden transition-all hover:border-border/50 hover:shadow-xl hover:shadow-indigo-500/5">
                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={getImageUrl(event.image)}
                      alt={event.title}
                      className="w-full h-48 object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a] via-transparent to-transparent" />
                    {event.rating && (
                      <div className="absolute top-3 right-3 rounded-full bg-background/80 backdrop-blur px-2.5 py-1 flex items-center gap-1 border border-border/30">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-semibold">{event.rating.toFixed(1)}</span>
                      </div>
                    )}
                    {!event.approved && (
                      <div className="absolute top-3 left-3">
                        <Badge className="bg-amber-500/80 text-white border-0 text-[10px]">Pending Approval</Badge>
                      </div>
                    )}
                  </div>

                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start gap-2">
                      <CardTitle className="text-base font-semibold">{event.title}</CardTitle>
                      <Badge className={`rounded-full text-[10px] shrink-0 ${categoryColors[event.category] || ''}`}>
                        {event.category}
                      </Badge>
                    </div>
                    <CardDescription className="line-clamp-2 text-xs">{event.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="flex-1 space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-3.5 h-3.5" />
                      <span className="text-xs">{event.date} at {event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-3.5 h-3.5" />
                      <span className="text-xs">{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="w-3.5 h-3.5" />
                      <span className="text-xs">{event.registered}/{event.capacity} registered</span>
                      {event.registered >= event.capacity && (
                        <Badge variant="outline" className="text-[9px] border-rose-400/30 text-rose-400 ml-1">Full</Badge>
                      )}
                    </div>

                    {event.sponsors.length > 0 && (
                      <div className="pt-2 border-t border-border/20">
                        <p className="text-[10px] text-muted-foreground/60 mb-1">Sponsored by</p>
                        <div className="flex flex-wrap gap-1">
                          {event.sponsors.map((sponsor, idx) => (
                            <Badge key={idx} variant="outline" className="text-[10px] border-border/30">{sponsor}</Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {(user?.role === 'organizer' || user?.role === 'admin') && event.resources.length > 0 && (
                      <div className="pt-2 border-t border-border/20">
                        <p className="text-[10px] text-muted-foreground/60 mb-1">Resources</p>
                        <div className="flex flex-wrap gap-1">
                          {event.resources.map((resource, idx) => (
                            <Badge key={idx} variant="secondary" className="text-[10px]">{resource}</Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>

                  <CardFooter className="flex flex-col gap-2 pt-2">
                    {/* Admin: Approve/Reject */}
                    {user?.role === 'admin' && !event.approved && (
                      <div className="flex gap-2 w-full">
                        <Button size="sm" className="flex-1 rounded-lg bg-emerald-600 hover:bg-emerald-500" onClick={() => approveEvent(event._id)}>
                          <CheckCircle className="w-3.5 h-3.5 mr-1" />Approve
                        </Button>
                        <Button size="sm" variant="destructive" className="flex-1 rounded-lg" onClick={() => rejectEvent(event._id)}>
                          <XCircle className="w-3.5 h-3.5 mr-1" />Reject
                        </Button>
                      </div>
                    )}

                    {/* Student actions */}
                    {user?.role === 'student' && (
                      <>
                        {!isPastEvent && !userRegistered && !event.approved && (
                          <Button
                            className="w-full rounded-lg bg-amber-600/20 border border-amber-600/30 text-amber-300 cursor-not-allowed"
                            disabled
                          >
                            ⏳ Pending Admin Approval
                          </Button>
                        )}
                        {!isPastEvent && !userRegistered && event.approved && (
                          <Button
                            className="w-full rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/20"
                            onClick={() => handleRegister(event._id)}
                            disabled={registeringId === event._id}
                          >
                            {registeringId === event._id ? (
                              <Loader2 className="w-4 h-4 animate-spin mr-2" />
                            ) : null}
                            {registeringId === event._id ? 'Registering...' : 'Register Now'}
                          </Button>
                        )}
                        {userRegistered && !isPastEvent && (
                          <div className="flex gap-2 w-full">
                            <Button className="flex-1 rounded-lg" variant="secondary" disabled>
                              <CheckCircle className="w-4 h-4 mr-1 text-emerald-400" />Registered ✓
                            </Button>
                            {reg && (
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button variant="outline" size="icon" className="rounded-lg border-border/40">
                                    <QrCode className="w-4 h-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="border-border/30 bg-card/90 backdrop-blur-2xl max-w-sm">
                                  <DialogHeader>
                                    <DialogTitle className="text-center">Your Ticket</DialogTitle>
                                    <DialogDescription className="text-center">Show this at the venue</DialogDescription>
                                  </DialogHeader>
                                  <QRTicket
                                    ticketId={reg.ticketId}
                                    studentName={reg.studentName}
                                    eventTitle={event.title}
                                    eventDate={event.date}
                                    eventLocation={event.location}
                                  />
                                </DialogContent>
                              </Dialog>
                            )}
                          </div>
                        )}
                        {isPastEvent && userAttended && (
                          <Button className="w-full rounded-lg" onClick={() => downloadCertificate(event)}>
                            <Download className="w-4 h-4 mr-2" />Download Certificate
                          </Button>
                        )}
                        {isPastEvent && userAttended && !userFeedback && (
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" className="w-full rounded-lg border-border/40">
                                <Star className="w-4 h-4 mr-2" />Give Feedback
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="border-border/30 bg-card/90 backdrop-blur-2xl">
                              <DialogHeader>
                                <DialogTitle>Event Feedback</DialogTitle>
                                <DialogDescription>Share your experience with {event.title}</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <Label>Rating</Label>
                                  <div className="flex gap-2 mt-2">
                                    {[1, 2, 3, 4, 5].map(star => (
                                      <motion.div key={star} whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                                        <Star
                                          className={`w-8 h-8 cursor-pointer transition-all ${star <= feedbackRating ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.4)]' : 'text-muted-foreground/30 hover:text-amber-400/50'}`}
                                          onClick={() => setFeedbackRating(star)}
                                        />
                                      </motion.div>
                                    ))}
                                  </div>
                                </div>
                                <div>
                                  <Label>Comment</Label>
                                  <Textarea
                                    value={feedbackComment}
                                    onChange={(e) => setFeedbackComment(e.target.value)}
                                    placeholder="Share your thoughts..."
                                    className="mt-2 bg-input-background border-border/50"
                                  />
                                </div>
                              </div>
                              <DialogFooter>
                                <Button onClick={() => handleFeedback(event._id)} className="rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600">
                                  Submit Feedback
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        )}
                      </>
                    )}

                    <Button variant="outline" size="sm" className="w-full rounded-lg border-border/30" asChild>
                      <a href={event.mapLink} target="_blank" rel="noopener noreferrer">
                        <MapPin className="w-3.5 h-3.5 mr-2" />View on Map
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </PageContainer>
  );
}
