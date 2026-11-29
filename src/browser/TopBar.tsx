import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Trash2, Moon, Sun } from 'lucide-react';
import type { BrowserState } from './useBrowserState';

interface TopBarProps {
  bs: BrowserState;
  accent: string;
  address: string;
  setAddress: (v: string) => void;
  onSubmit: (v: string) => void;
}

export function TopBar({ bs, accent, address, setAddress, onSubmit }: TopBarProps) {
  const [logoPurring, setLogoPurring] = useState(false);
  const [clearBlinked, setClearBlinked] = useState(false);
  const logoClicks = useRef(0);
  const clearClicks = useRef(0);
  const clickTimer = useRef<number | undefined>(undefined);
  const clearTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      window.clearTimeout(clickTimer.current);
      window.clearTimeout(clearTimer.current);
    };
  }, []);

  const handleLogoClick = () => {
    logoClicks.current += 1;
    if (logoClicks.current >= 7) {
      logoClicks.current = 0;
      setLogoPurring(true);
      bs.unlock('ear-scratcher');
      window.setTimeout(() => setLogoPurring(false), 3000);
      return;
    }
    window.clearTimeout(clickTimer.current);
    clickTimer.current = window.setTimeout(() => {
      logoClicks.current = 0;
    }, 2000);
  };

  const handleClear = () => {
    setAddress('');
    clearClicks.current += 1;
    setClearBlinked(true);
    window.setTimeout(() => setClearBlinked(false), 300);
    if (clearClicks.current >= 5) {
      clearClicks.current = 0;
      bs.unlock('box-cat');
    }
    window.clearTimeout(clearTimer.current);
    clearTimer.current = window.setTimeout(() => {
      clearClicks.current = 0;
    }, 2500);
  };

  const toggleNight = () => {
    const next = !bs.nightMode;
    bs.setNightMode(next);
    if (next) bs.unlock('night-hunter');
  };

  return (
    <header
      className="flex items-center gap-3 px-4 py-2.5 border-b transition-colors duration-500"
      style={{
        borderColor: `${accent}55`,
        background: bs.nightMode
          ? 'linear-gradient(180deg, rgba(30,27,24,0.98), rgba(20,18,16,0.98))'
          : 'linear-gradient(180deg, rgba(255,244,230,0.98), rgba(255,237,215,0.95))',
      }}
    >
      <motion.button
        onClick={() => bs.setDevtoolsOpen(true)}
        className="w-11 h-11 rounded-full flex items-center justify-center text-2xl shrink-0 shadow-md transition-colors"
        style={{ background: accent }}
        whileHover={{ scale: 1.12, rotate: -8 }}
        whileTap={{ scale: 0.92 }}
        title="Секретная кнопка разработчика"
        aria-label="Кошачьи DevTools"
      >
        🐱
      </motion.button>

      <motion.button
        onClick={handleLogoClick}
        className={`select-none shrink-0 ${logoPurring ? 'animate-purr' : ''}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        title="Мурзик 🐾"
      >
        <span
          className="text-2xl font-extrabold tracking-tight"
          style={{ color: accent }}
        >
          Мурзик 🐾
        </span>
      </motion.button>

      <form
        className="flex-1 flex items-center gap-2 rounded-full border-2 px-4 py-1.5 transition-colors"
        style={{
          borderColor: `${accent}88`,
          background: bs.nightMode ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.85)',
        }}
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(address);
        }}
      >
        <span className="text-lg select-none" title="Адресная лапка">🐾</span>
        <input
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Куда понесём лапки? Введите адрес или запрос…"
          className="flex-1 bg-transparent outline-none text-sm py-1 min-w-0"
          style={{ color: bs.nightMode ? '#f5e9dc' : '#3b2f28' }}
        />
        {address && (
          <button
            type="button"
            onClick={handleClear}
            className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${clearBlinked ? 'bg-orange-200' : 'hover:bg-orange-100'}`}
            title="Очистить адресную строку"
          >
            <Trash2 size={15} className="text-neutral-500" />
          </button>
        )}
        <button
          type="submit"
          className="px-5 py-1.5 rounded-full text-sm font-semibold text-white shadow transition-transform hover:scale-105 active:scale-95"
          style={{ background: accent }}
        >
          Вперёд
        </button>
      </form>

      <div
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 shrink-0"
        style={{ borderColor: `${accent}66` }}
        title="Встроенный AdBlock"
      >
        <Shield size={17} style={{ color: accent }} />
        <span className="text-sm font-bold tabular-nums" style={{ color: accent }}>
          {bs.adBlockCount}
        </span>
        <span className="text-xs text-neutral-400 hidden md:inline">заблок.</span>
      </div>

      <motion.button
        onClick={toggleNight}
        className="px-3.5 py-2 rounded-full text-sm font-semibold shrink-0 border-2 transition-colors"
        style={{
          borderColor: `${accent}66`,
          background: bs.nightMode ? `${accent}33` : 'transparent',
        }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        title={bs.nightMode ? 'Дневной сон' : 'Ночной тыгыдык'}
      >
        {bs.nightMode ? '☀️ Дневной сон' : '🌙 Ночной тыгыдык'}
      </motion.button>
    </header>
  );
}
