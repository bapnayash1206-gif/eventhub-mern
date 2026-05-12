import { useState } from 'react';
import { motion } from 'motion/react';
import api from '../lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import { MessageSquare, Send, Star, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function Feedback() {
  const [category, setCategory] = useState('general');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/feedback', { category, rating, message });
      toast.success('Thank you for your feedback! 🎉');
      setMessage('');
      setRating(5);
      setCategory('general');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit feedback');
    } finally {
      setLoading(false);
    }
  };

  const ratingEmojis = ['😞', '🤔', '👌', '👍', '🎉'];

  return (
    <PageContainer>
      <SectionHeader
        eyebrow="Help us improve"
        title="Feedback"
        description="Share your thoughts and help us make EventHub better."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-border/30 bg-card/50 backdrop-blur-xl">
          <CardHeader>
            <CardTitle>Share Your Thoughts</CardTitle>
            <CardDescription>We value your feedback to make EventHub better</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-3">
                <Label>Feedback Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="rounded-xl bg-input-background border-border/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General Feedback</SelectItem>
                    <SelectItem value="bug">Bug Report</SelectItem>
                    <SelectItem value="feature">Feature Request</SelectItem>
                    <SelectItem value="ui">User Interface</SelectItem>
                    <SelectItem value="performance">Performance</SelectItem>
                  </SelectContent>
                </Select>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-3">
                <Label>Overall Rating</Label>
                <div className="flex gap-3">
                  {[1, 2, 3, 4, 5].map(star => (
                    <motion.div key={star} whileHover={{ scale: 1.25 }} whileTap={{ scale: 0.9 }}>
                      <Star
                        className={`w-10 h-10 cursor-pointer transition-all ${
                          star <= rating
                            ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.4)]'
                            : 'text-muted-foreground/20 hover:text-amber-400/40'
                        }`}
                        onClick={() => setRating(star)}
                      />
                    </motion.div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  <span className="text-lg">{ratingEmojis[rating - 1]}</span>
                  {rating === 5 && 'Excellent!'}
                  {rating === 4 && 'Great!'}
                  {rating === 3 && 'Good'}
                  {rating === 2 && 'Needs improvement'}
                  {rating === 1 && 'Poor'}
                </p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="space-y-3">
                <Label htmlFor="message">Your Feedback</Label>
                <Textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you think, report a bug, or suggest a new feature..."
                  rows={8}
                  required
                  className="rounded-xl bg-input-background border-border/50 focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
                />
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/20"
                  disabled={loading}
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Send className="w-4 h-4 mr-2" />}
                  {loading ? 'Submitting...' : 'Submit Feedback'}
                </Button>
              </motion.div>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            <Card className="border-border/30 bg-card/50 backdrop-blur-xl">
              <CardHeader><CardTitle className="text-lg">Quick Tips</CardTitle></CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex gap-3 items-start rounded-lg bg-card/30 p-3"><span className="text-lg">💡</span><p className="text-muted-foreground">Be specific about the issue or suggestion</p></div>
                <div className="flex gap-3 items-start rounded-lg bg-card/30 p-3"><span className="text-lg">📸</span><p className="text-muted-foreground">Include screenshots if reporting a bug</p></div>
                <div className="flex gap-3 items-start rounded-lg bg-card/30 p-3"><span className="text-lg">🎯</span><p className="text-muted-foreground">Describe expected vs actual behavior</p></div>
                <div className="flex gap-3 items-start rounded-lg bg-card/30 p-3"><span className="text-lg">✨</span><p className="text-muted-foreground">Suggest improvements to existing features</p></div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
            <Card className="border-border/30 bg-card/50 backdrop-blur-xl">
              <CardHeader><CardTitle className="text-lg">Contact Support</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">For urgent issues or technical support:</p>
                <Button variant="outline" className="w-full justify-start rounded-xl border-border/40" asChild>
                  <a href="mailto:support@eventhub.edu">
                    <MessageSquare className="w-4 h-4 mr-2" />Email Support
                  </a>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </PageContainer>
  );
}
