export interface Event {
  id: string;
  title: string;
  description: string;
  category: 'Technical' | 'Cultural' | 'Sports' | 'Workshop';
  date: string;
  time: string;
  location: string;
  mapLink: string;
  organizer: string;
  capacity: number;
  registered: number;
  checkedIn: number;
  image: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  resources: string[];
  sponsors: string[];
  rating?: number;
  approved: boolean;
}

export interface Registration {
  id: string;
  eventId: string;
  studentName: string;
  studentEmail: string;
  ticketId: string;
  status: 'confirmed' | 'waitlist';
  checkedIn: boolean;
  feedback?: {
    rating: number;
    comment: string;
  };
}

export interface Notification {
  id: string;
  type: 'approval' | 'waitlist' | 'reminder' | 'feedback';
  message: string;
  timestamp: string;
  read: boolean;
}

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'AI & Machine Learning Workshop',
    description: 'Hands-on workshop covering the fundamentals of AI and ML with practical examples',
    category: 'Technical',
    date: '2026-04-25',
    time: '10:00 AM',
    location: 'Computer Science Block - Room 301',
    mapLink: 'https://maps.google.com/?q=Computer+Science+Block',
    organizer: 'Tech Club',
    capacity: 100,
    registered: 75,
    checkedIn: 0,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995',
    status: 'upcoming',
    resources: ['Projector', 'Mic', 'Whiteboard'],
    sponsors: ['TechCorp', 'AI Foundation'],
    approved: true
  },
  {
    id: '2',
    title: 'Annual Cultural Fest 2026',
    description: 'Celebration of diversity with music, dance, and art performances',
    category: 'Cultural',
    date: '2026-04-22',
    time: '5:00 PM',
    location: 'Main Auditorium',
    mapLink: 'https://maps.google.com/?q=Main+Auditorium',
    organizer: 'Cultural Committee',
    capacity: 500,
    registered: 450,
    checkedIn: 320,
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30',
    status: 'completed',
    resources: ['Auditorium', 'Sound System', 'Stage Lights'],
    sponsors: ['Cultural Foundation'],
    rating: 4.5,
    approved: true
  },
  {
    id: '3',
    title: 'Inter-College Basketball Tournament',
    description: 'Competitive basketball tournament with teams from 10 colleges',
    category: 'Sports',
    date: '2026-04-28',
    time: '8:00 AM',
    location: 'Sports Complex - Court 1',
    mapLink: 'https://maps.google.com/?q=Sports+Complex',
    organizer: 'Sports Club',
    capacity: 200,
    registered: 180,
    checkedIn: 0,
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc',
    status: 'upcoming',
    resources: ['Sports Equipment', 'First Aid'],
    sponsors: ['Nike', 'Gatorade'],
    approved: true
  },
  {
    id: '4',
    title: 'Web Development Bootcamp',
    description: 'Learn modern web development with React, Node.js, and databases',
    category: 'Workshop',
    date: '2026-05-02',
    time: '9:00 AM',
    location: 'IT Lab - Block B',
    mapLink: 'https://maps.google.com/?q=IT+Lab+Block+B',
    organizer: 'Coding Club',
    capacity: 60,
    registered: 58,
    checkedIn: 0,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
    status: 'upcoming',
    resources: ['Computers', 'Projector', 'WiFi'],
    sponsors: ['Microsoft', 'GitHub'],
    approved: false
  }
];

export const mockRegistrations: Registration[] = [
  {
    id: '1',
    eventId: '1',
    studentName: 'Alice Johnson',
    studentEmail: 'alice@college.edu',
    ticketId: 'TKT-AI-001',
    status: 'confirmed',
    checkedIn: false
  },
  {
    id: '2',
    eventId: '2',
    studentName: 'Bob Smith',
    studentEmail: 'bob@college.edu',
    ticketId: 'TKT-CF-045',
    status: 'confirmed',
    checkedIn: true,
    feedback: {
      rating: 5,
      comment: 'Amazing performances! Great organization.'
    }
  }
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'approval',
    message: 'Your registration for "AI & Machine Learning Workshop" has been approved!',
    timestamp: '2026-04-20T10:30:00',
    read: false
  },
  {
    id: '2',
    type: 'waitlist',
    message: 'You have been moved from waitlist to confirmed for "Cultural Fest 2026"',
    timestamp: '2026-04-19T15:20:00',
    read: false
  },
  {
    id: '3',
    type: 'reminder',
    message: 'Reminder: "Basketball Tournament" starts tomorrow at 8:00 AM',
    timestamp: '2026-04-19T09:00:00',
    read: true
  }
];

export const mockLeaderboard = [
  { rank: 1, name: 'Sarah Williams', eventsAttended: 28, badges: ['Technical Guru', 'Cultural Star', 'Sports Fan'] },
  { rank: 2, name: 'Michael Chen', eventsAttended: 24, badges: ['Technical Guru', 'Workshop Master'] },
  { rank: 3, name: 'Emma Davis', eventsAttended: 22, badges: ['Cultural Star', 'Event Champion'] },
  { rank: 4, name: 'James Wilson', eventsAttended: 19, badges: ['Sports Fan', 'Team Player'] },
  { rank: 5, name: 'Olivia Brown', eventsAttended: 18, badges: ['Technical Guru', 'Innovation Award'] }
];
