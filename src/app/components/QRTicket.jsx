import { useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { motion } from 'motion/react';
import { Ticket, Calendar, MapPin, User } from 'lucide-react';

export default function QRTicket({ ticketId, eventTitle, eventDate, eventLocation, studentName, compact = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (canvasRef.current && ticketId) {
      QRCode.toCanvas(canvasRef.current, ticketId, {
        width: compact ? 100 : 160,
        margin: 2,
        color: {
          dark: '#e2e8f0',
          light: 'transparent',
        },
        errorCorrectionLevel: 'H',
      }).catch(console.error);
    }
  }, [ticketId, compact]);

  if (compact) {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="flex items-center gap-3 rounded-xl border border-border/40 bg-card/40 p-3"
      >
        <div className="rounded-lg bg-indigo-500/10 p-1">
          <canvas ref={canvasRef} className="rounded" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted-foreground truncate">{eventTitle}</p>
          <p className="text-sm font-mono font-semibold text-indigo-400">{ticketId}</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-[#0f1629] to-[#0a0e1a] p-6 max-w-sm mx-auto"
    >
      {/* Decorative gradient corner */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-bl-full" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-tr-full" />

      {/* Header */}
      <div className="relative flex items-center gap-3 mb-5">
        <div className="rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 p-2.5">
          <Ticket className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="font-bold text-foreground font-['Space_Grotesk']">Event Ticket</h3>
          <p className="text-xs text-muted-foreground">EventHub Digital Pass</p>
        </div>
      </div>

      {/* QR Code */}
      <div className="relative flex justify-center mb-5">
        <div className="rounded-xl bg-[#0a0e1a] border border-indigo-500/20 p-3 glow-indigo">
          <canvas ref={canvasRef} className="rounded-lg" />
        </div>
      </div>

      {/* Ticket ID */}
      <div className="text-center mb-5">
        <p className="text-xs text-muted-foreground mb-1">TICKET ID</p>
        <p className="text-lg font-mono font-bold tracking-wider text-gradient">{ticketId}</p>
      </div>

      {/* Dashed divider */}
      <div className="border-t border-dashed border-border/30 my-4" />

      {/* Details */}
      <div className="space-y-2.5">
        {studentName && (
          <div className="flex items-center gap-2.5 text-sm">
            <User className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-foreground">{studentName}</span>
          </div>
        )}
        {eventTitle && (
          <div className="flex items-center gap-2.5 text-sm">
            <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-foreground">{eventTitle}</span>
          </div>
        )}
        {eventDate && (
          <div className="flex items-center gap-2.5 text-sm">
            <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-muted-foreground">{eventDate}</span>
          </div>
        )}
        {eventLocation && (
          <div className="flex items-center gap-2.5 text-sm">
            <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-muted-foreground">{eventLocation}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
