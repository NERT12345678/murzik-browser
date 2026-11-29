import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ACHIEVEMENT_BY_ID } from './achievements';

const pawPositions = [
  { top: '12%', left: '8%', delay: 0.0, dur: 2.6, rot: -25 },
  { top: '28%', left: '82%', delay: 0.3, dur: 2.4, rot: 40 },
  { top: '55%', left: '15%', delay: 0.6, dur: 2.8, rot: -60 },
  { top: '70%', left: '70%', delay: 0.2, dur: 2.2, rot: 15 },
  { top: '40%', left: '45%', delay: 0.9, dur: 2.5, rot: 80 },
  { top: '8%', left: '55%', delay: 1.2, dur: 2.3, rot: -10 },
  { top: '80%', left: '30%', delay: 1.5, dur: 2.7, rot: 55 },
  { top: '22%', left: '35%', delay: 1.8, dur: 2.4, rot: -40 },
];

export function CatWalkOverlay({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[60] pointer-events-none overflow-hidden">
      <motion.div
        className="absolute bottom-0 left-0 text-[9rem] leading-none"
        initial={{ x: '-30vw', y: 0, rotate: 0 }}
        animate={{
          x: ['-30vw', '35vw', '35vw', '60vw', '60vw', '105vw'],
          y: [0, 0, -20, -20, 0, 0],
          rotate: [0, 0, 12, 12, 0, 0],
        }}
        transition={{ duration: 12, times: [0, 0.35, 0.5, 0.7, 0.8, 1], ease: 'easeInOut' }}
        onAnimationComplete={onClose}
      >
        <span style={{ display: 'inline-block' }}>🐈</span>
      </motion.div>
      <motion.div
        className="absolute top-[35%] left-1/2 -translate-x-1/2 text-3xl font-bold bg-white/90 text-orange-700 px-6 py-3 rounded-full shadow-xl"
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.4, 1.15, 1, 0.9] }}
        transition={{ duration: 3.2, delay: 6.5, times: [0, 0.15, 0.8, 1] }}
      >
        МЯУ! 🐾
      </motion.div>
    </div>
  );
}

export function PawsOverlay({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onClose, 4200);
    return () => window.clearTimeout(t);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] pointer-events-none overflow-hidden">
      {pawPositions.map((p, i) => (
        <motion.span
          key={i}
          className="absolute text-6xl opacity-40 select-none"
          style={{ top: p.top, left: p.left, rotate: `${p.rot}deg` }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: [0, 0.5, 0.5, 0], scale: [0.5, 1.3, 1.4, 1.6], x: [0, 60, 140] }}
          transition={{ duration: p.dur, delay: p.delay, ease: 'easeOut' }}
        >
          🐾
        </motion.span>
      ))}
    </div>
  );
}

const fishColors = ['text-red-400', 'text-cyan-400', 'text-yellow-400', 'text-pink-400', 'text-teal-300', 'text-sky-400'];
const fishEmojis = ['🐟', '🐠', '🐡'];

export function FishOverlay({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onClose, 6000);
    return () => window.clearTimeout(t);
  }, [onClose]);

  const fish = Array.from({ length: 14 }, (_, i) => ({
    emoji: fishEmojis[i % 3],
    color: fishColors[i % fishColors.length],
    top: `${6 + Math.random() * 84}%`,
    delay: i * 0.35,
    dur: 3.5 + Math.random() * 2,
    size: `${1.2 + Math.random() * 2}rem`,
  }));

  return (
    <div className="fixed inset-0 z-[60] pointer-events-none overflow-hidden">
      {fish.map((f, i) => (
        <motion.span
          key={i}
          className={`absolute ${f.color} select-none`}
          style={{ top: f.top, fontSize: f.size }}
          initial={{ x: '110vw', opacity: 0 }}
          animate={{ x: '-20vw', opacity: [0, 0.9, 0.9, 0] }}
          transition={{ duration: f.dur, delay: f.delay, ease: 'linear' }}
        >
          {f.emoji}
        </motion.span>
      ))}
    </div>
  );
}

export function GoogleLockOverlay({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[70] bg-neutral-950/95 backdrop-blur-md flex flex-col items-center justify-center text-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="text-8xl mb-6"
        initial={{ scale: 0.3, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', bounce: 0.5, delay: 0.2 }}
      >
        🙀
      </motion.div>
      <motion.h2
        className="text-white text-2xl md:text-4xl font-bold max-w-2xl leading-snug"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Мурзик не дружит с корпорациями зла! Доступ заблокирован ради вашей конфиденциальности
      </motion.h2>
      <motion.p
        className="text-neutral-400 mt-4 max-w-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        Ваша шерсть остаётся при вас. Ни один трекер не потрогает ваш хвост.
      </motion.p>
      <motion.button
        onClick={onReset}
        className="mt-10 px-8 py-3 rounded-full bg-orange-500 hover:bg-orange-400 text-white font-semibold shadow-lg shadow-orange-500/30 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Понял, вернуться к мурчанию
      </motion.button>
    </motion.div>
  );
}

export function AchievementToast({
  achId,
  onClose,
}: {
  achId: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const t = window.setTimeout(onClose, 4200);
    return () => window.clearTimeout(t);
  }, [onClose]);

  const ach = ACHIEVEMENT_BY_ID[achId];

  return (
    <motion.div
        className="fixed top-20 left-1/2 -translate-x-1/2 z-[80]"
        initial={{ opacity: 0, y: -40, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.9 }}
        transition={{ type: 'spring', bounce: 0.4 }}
      >
        <div className="flex items-center gap-4 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400 text-white rounded-2xl shadow-2xl shadow-orange-600/40 px-6 py-4 border-2 border-amber-200/60">
          <span className="text-4xl">🏆</span>
          <div className="text-left">
            <p className="text-xs uppercase tracking-widest text-amber-100 font-semibold">
              Достижение разблокировано
            </p>
            <p className="text-lg font-bold">
              {ach ? `${ach.icon} ${ach.name}` : achId}
            </p>
          </div>
        </div>
      </motion.div>
  );
}
