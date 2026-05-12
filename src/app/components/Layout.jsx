import { useEffect, useMemo, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../lib/auth';
import NotificationBell from './NotificationBell';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import {
  Bell,
  Calendar,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  ScanLine,
  Settings,
  Shield,
  Trophy,
  User,
} from 'lucide-react';

const SIDEBAR_COLLAPSED_KEY = 'eventhub:sidebarCollapsed';

const roleBadgeColors = {
  student: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
  organizer: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  admin: 'border-rose-400/30 bg-rose-400/10 text-rose-300',
};

const roleAvatarGradients = {
  student: 'from-cyan-500 to-blue-600',
  organizer: 'from-amber-500 to-orange-600',
  admin: 'from-rose-500 to-pink-600',
};

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_COLLAPSED_KEY, collapsed ? '1' : '0');
    } catch {
      // ignore
    }
  }, [collapsed]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', roles: ['student', 'organizer', 'admin'] },
    { path: '/admin', icon: Shield, label: 'Admin Panel', roles: ['admin'] },
    { path: '/events', icon: Calendar, label: 'Events', roles: ['student', 'organizer', 'admin'] },
    { path: '/scanner', icon: ScanLine, label: 'Scanner', roles: ['organizer', 'admin'] },
    { path: '/leaderboard', icon: Trophy, label: 'Leaderboard', roles: ['student', 'organizer', 'admin'] },
    { path: '/notifications', icon: Bell, label: 'Notifications', roles: ['student', 'organizer', 'admin'] },
    { path: '/feedback', icon: MessageSquare, label: 'Feedback', roles: ['student', 'organizer', 'admin'] },
    { path: '/profile', icon: User, label: 'Profile', roles: ['student', 'organizer', 'admin'] },
    { path: '/settings', icon: Settings, label: 'Settings', roles: ['student', 'organizer', 'admin'] },
  ];

  const filteredNav = navItems.filter((item) => item.roles.includes(user?.role || 'student'));
  const currentPage = useMemo(
    () => filteredNav.find((item) => location.pathname.startsWith(item.path)),
    [filteredNav, location.pathname]
  );

  const SidebarContent = ({ mobile = false }) => (
    <div className={`flex h-full flex-col ${mobile ? 'bg-background' : 'bg-sidebar/95 backdrop-blur-2xl'}`}>
      {/* Brand */}
      <div className="border-b border-sidebar-border/60 px-5 py-5 sm:px-6">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.05, rotate: 3 }}
            className="rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-400 p-3 shadow-lg shadow-indigo-500/20"
          >
            <GraduationCap className="h-6 w-6 text-white" />
          </motion.div>
          {mobile || !collapsed ? (
            <div>
              <h1 className="text-lg font-bold tracking-tight text-foreground font-['Space_Grotesk']">
                Event<span className="text-gradient">Hub</span>
              </h1>
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">College Events</p>
            </div>
          ) : (
            <div className="sr-only">
              <h1>EventHub</h1>
              <p>College Events</p>
            </div>
          )}

          {!mobile ? (
            <div className="ml-auto hidden lg:flex">
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="rounded-2xl text-muted-foreground hover:text-foreground"
                onClick={() => setCollapsed((v) => !v)}
                aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              >
                {collapsed ? <ChevronsRight className="h-5 w-5" /> : <ChevronsLeft className="h-5 w-5" />}
              </Button>
            </div>
          ) : null}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5 sm:px-4">
        {filteredNav.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path}>
              <motion.div
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                title={collapsed && !mobile ? item.label : undefined}
                className={`group relative flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                {/* Active glow indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/25"
                    style={{ zIndex: -1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}

                <div className="flex items-center gap-3">
                  <motion.div
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <item.icon className="h-4 w-4" />
                  </motion.div>
                  {mobile || !collapsed ? <span>{item.label}</span> : <span className="sr-only">{item.label}</span>}
                </div>
                {mobile || !collapsed ? (
                  <ChevronRight className={`h-4 w-4 transition-all duration-200 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'}`} />
                ) : null}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* User Card */}
      <div className="border-t border-sidebar-border/60 p-4 sm:p-5">
        <div className="rounded-2xl border border-border/40 bg-card/50 backdrop-blur-xl p-4">
          <div className="mb-3 flex items-center gap-3">
            <div className={`rounded-full bg-gradient-to-br ${roleAvatarGradients[user?.role] || 'from-indigo-500 to-purple-600'} p-[2px] shadow-lg`}>
              <Avatar className="h-10 w-10 border-2 border-background">
                <AvatarFallback className="bg-background/80 text-foreground font-semibold text-sm">
                  {user?.name?.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </div>
            {mobile || !collapsed ? (
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">{user?.name}</p>
                <Badge variant="outline" className={`mt-0.5 text-[10px] capitalize ${roleBadgeColors[user?.role] || ''}`}>
                  {user?.role}
                </Badge>
              </div>
            ) : (
              <div className="sr-only">
                <p>{user?.name}</p>
                <p>{user?.role}</p>
              </div>
            )}
          </div>
          <Button
            variant="outline"
            className={`w-full rounded-xl border-border/50 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 ${mobile || !collapsed ? 'justify-start' : 'justify-center'}`}
            onClick={handleLogout}
            title="Logout"
          >
            <LogOut className={`h-4 w-4 ${mobile || !collapsed ? 'mr-2' : ''}`} />
            {mobile || !collapsed ? 'Logout' : <span className="sr-only">Logout</span>}
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-transparent">
      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 96 : 288 }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
        className="hidden shrink-0 border-r border-sidebar-border/40 lg:flex overflow-hidden"
      >
        <SidebarContent />
      </motion.aside>

      <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Mobile Header */}
        <header className="sticky top-0 z-20 border-b border-border/40 bg-background/80 backdrop-blur-2xl lg:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary/70">Workspace</p>
              <h2 className="truncate text-lg font-bold text-foreground font-['Space_Grotesk']">
                {currentPage?.label || 'EventHub'}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <NotificationBell />
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="rounded-xl border-border/50">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[320px] p-0 sm:max-w-none">
                  <SheetHeader className="sr-only">
                    <SheetTitle>Navigation Menu</SheetTitle>
                    <SheetDescription>Open pages and account controls.</SheetDescription>
                  </SheetHeader>
                  <SidebarContent mobile />
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <Outlet key={location.pathname} />
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
