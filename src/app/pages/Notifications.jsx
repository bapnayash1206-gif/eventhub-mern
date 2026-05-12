import { useState } from 'react';
import { motion } from 'motion/react';
import { useNotifications } from '../lib/notifications';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Bell, Check, CheckCheck, Trash2, Loader2 } from 'lucide-react';
import { formatDistanceToNow, isToday, isYesterday, isThisWeek } from 'date-fns';

const notificationIcons = {
  registration: '🎟️',
  checkin: '✅',
  badge: '🏆',
  approval: '✓',
  waitlist: '⏳',
  reminder: '⏰',
  feedback: '⭐'
};

export default function Notifications() {
  const { notifications, loading, markAsRead, markAllAsRead, deleteNotification } = useNotifications();
  const [filter, setFilter] = useState('all');
  const [markingAll, setMarkingAll] = useState(false);

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'read') return n.read;
    return true;
  });

  const groupNotificationsByDate = (notifications) => {
    const groups = {
      today: [],
      yesterday: [],
      thisWeek: [],
      older: []
    };

    notifications.forEach(notification => {
      const date = new Date(notification.createdAt);
      if (isToday(date)) {
        groups.today.push(notification);
      } else if (isYesterday(date)) {
        groups.yesterday.push(notification);
      } else if (isThisWeek(date)) {
        groups.thisWeek.push(notification);
      } else {
        groups.older.push(notification);
      }
    });

    return groups;
  };

  const groupedNotifications = groupNotificationsByDate(filteredNotifications);
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllAsRead = async () => {
    setMarkingAll(true);
    await markAllAsRead();
    setMarkingAll(false);
  };

  const NotificationItem = ({ notification }) => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className={`group relative rounded-xl border transition-all hover:shadow-md ${
        !notification.read
          ? 'border-primary/20 bg-primary/5'
          : 'border-border/20 bg-card/30'
      }`}
    >
      <div className="flex gap-4 p-4">
        <div className="text-3xl">{notificationIcons[notification.type] || '📢'}</div>
        <div className="flex-1 min-w-0">
          <p className={`text-sm ${!notification.read ? 'font-medium text-foreground' : 'text-muted-foreground'}`}>
            {notification.message}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <p className="text-xs text-muted-foreground">
              {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
            </p>
            <Badge variant="outline" className="text-[10px] capitalize">
              {notification.type}
            </Badge>
          </div>
        </div>
        <div className="flex items-start gap-2">
          {!notification.read && (
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={() => markAsRead(notification._id)}
              title="Mark as read"
            >
              <Check className="h-4 w-4 text-emerald-400" />
            </Button>
          )}
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/10"
            onClick={() => deleteNotification(notification._id)}
            title="Delete"
          >
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      </div>
      {!notification.read && (
        <div className="absolute right-4 top-4 h-2 w-2 rounded-full bg-primary" />
      )}
    </motion.div>
  );

  const NotificationGroup = ({ title, notifications }) => {
    if (notifications.length === 0) return null;

    return (
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          {title}
        </h3>
        <div className="space-y-2">
          {notifications.map(notification => (
            <NotificationItem key={notification._id} notification={notification} />
          ))}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <PageContainer>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <SectionHeader
        eyebrow="Stay updated"
        title="Notifications"
        description="View all your event updates, badges, and important announcements."
        actions={
          unreadCount > 0 && (
            <Button
              onClick={handleMarkAllAsRead}
              disabled={markingAll}
              className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/20"
            >
              {markingAll ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <CheckCheck className="mr-2 h-4 w-4" />
              )}
              Mark All as Read
            </Button>
          )
        }
      />

      <Card className="border-border/30 bg-card/50 backdrop-blur-xl">
        <CardContent className="p-6">
          <Tabs value={filter} onValueChange={setFilter} className="space-y-6">
            <TabsList className="grid w-full max-w-md grid-cols-3 rounded-xl bg-muted/50">
              <TabsTrigger value="all" className="rounded-lg">
                All ({notifications.length})
              </TabsTrigger>
              <TabsTrigger value="unread" className="rounded-lg">
                Unread ({unreadCount})
              </TabsTrigger>
              <TabsTrigger value="read" className="rounded-lg">
                Read ({notifications.length - unreadCount})
              </TabsTrigger>
            </TabsList>

            <TabsContent value={filter} className="space-y-6">
              {filteredNotifications.length === 0 ? (
                <div className="py-20 text-center">
                  <Bell className="mx-auto h-16 w-16 text-muted-foreground/30" />
                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    {filter === 'unread' ? 'No unread notifications' : 'No notifications'}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {filter === 'unread'
                      ? "You're all caught up!"
                      : 'Notifications will appear here when you register for events, earn badges, or receive updates.'}
                  </p>
                </div>
              ) : (
                <>
                  <NotificationGroup title="Today" notifications={groupedNotifications.today} />
                  <NotificationGroup title="Yesterday" notifications={groupedNotifications.yesterday} />
                  <NotificationGroup title="This Week" notifications={groupedNotifications.thisWeek} />
                  <NotificationGroup title="Older" notifications={groupedNotifications.older} />
                </>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
