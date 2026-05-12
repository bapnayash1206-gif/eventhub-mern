import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';
import Event from './models/Event.js';

dotenv.config();

const seedUsers = [
  { name: 'Admin User', email: 'admin@college.edu', password: 'admin123', role: 'admin' },
  { name: 'Event Organizer', email: 'organizer@college.edu', password: 'organizer123', role: 'organizer' },
  {
    name: 'Student User',
    email: 'student@college.edu',
    password: 'student123',
    role: 'student',
    eventsAttended: 12,
    badges: ['Technical Guru', 'Cultural Star'],
  },
];

const seedEvents = [
  {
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
    approved: true,
  },
  {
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
    approved: true,
  },
  {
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
    approved: true,
  },
  {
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
    approved: true,  // Fixed: All seed events should be approved
  },
];

async function seed() {
  await connectDB();

  await User.deleteMany();
  await Event.deleteMany();

  for (const user of seedUsers) {
    await User.create(user);
  }

  await Event.insertMany(seedEvents);

  console.log('Database seeded successfully.');
  console.log('Demo accounts:');
  console.log('  Admin:     admin@college.edu     / admin123');
  console.log('  Organizer: organizer@college.edu / organizer123');
  console.log('  Student:   student@college.edu   / student123');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});

