import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { GraduationCap, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#060918] p-4">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative text-center space-y-6">
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto w-fit"
        >
          <div className="rounded-3xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 p-6 border border-indigo-500/10">
            <GraduationCap className="w-16 h-16 text-indigo-400/60" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-8xl font-bold text-gradient font-['Space_Grotesk']">404</h1>
          <p className="text-xl text-muted-foreground mt-2">Page not found</p>
          <p className="text-sm text-muted-foreground/60 mt-1 max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Button asChild className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/20">
            <Link to="/dashboard">
              <Home className="w-4 h-4 mr-2" />Back to Dashboard
            </Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
