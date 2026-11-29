import { useCallback, useRef, useState } from 'react';
import { ACHIEVEMENT_BY_ID } from './achievements';

export interface ConsoleLog {
  id: number;
  kind: 'system' | 'nav' | 'adblock' | 'achv' | 'user' | 'error';
  text: string;
  time: string;
}

export interface NetworkEntry {
  id: number;
  name: string;
  method: 'GET' | 'POST';
  status: string;
  size: string;
}

export type Overlay =
  | { type: 'cat-walk' }
  | { type: 'paws' }
  | { type: 'fish' }
  | { type: 'google-lock' }
  | { type: 'toast'; achId: string }
  | null;

export interface AITabMessage {
  id: number;
  role: 'user' | 'ai';
  text: string;
}

function now(): string {
  return new Date().toLocaleTimeString('ru-RU', { hour12: false });
}

export function useBrowserState() {
  const [unlocked, setUnlocked] = useState<string[]>([]);
  const [adBlockCount, setAdBlockCount] = useState(0);
  const [logs, setLogs] = useState<ConsoleLog[]>([
    { id: 0, kind: 'system', text: '[ядро Мурзика] Инициализация ядра paw-0.4.2 ... OK', time: now() },
    { id: 1, kind: 'system', text: '[ядро Мурзика] Усов подвешено: 12, лапок готово: 4', time: now() },
  ]);
  const [network, setNetwork] = useState<NetworkEntry[]>([]);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [nightMode, setNightMode] = useState(false);
  const [holidayBg, setHolidayBg] = useState(false);
  const [devtoolsOpen, setDevtoolsOpen] = useState(false);
  const [aiGreeting, setAiGreeting] = useState(
    'Мур! Я — МурзикИИ, ваш личный кот-помощник. Чем понюфать?',
  );
  const [aiMessages, setAiMessages] = useState<AITabMessage[]>([]);
  const idRef = useRef(100);
  const unlockedRef = useRef<string[]>([]);
  unlockedRef.current = unlocked;
  const adBlockRef = useRef(0);
  adBlockRef.current = adBlockCount;

  const log = useCallback((kind: ConsoleLog['kind'], text: string) => {
    setLogs((prev) => [
      ...prev.slice(-199),
      { id: ++idRef.current, kind, text, time: now() },
    ]);
  }, []);

  const unlock = useCallback(
    (id: string) => {
      if (unlockedRef.current.includes(id)) return;
      unlockedRef.current = [...unlockedRef.current, id];
      setUnlocked(unlockedRef.current);
      log('achv', `🏆 Достижение разблокировано: ${ACHIEVEMENT_BY_ID[id]?.name ?? id}`);
      setOverlay({ type: 'toast', achId: id });
    },
    [log],
  );

  const navigate = useCallback(
    (url: string) => {
      const clean = url.trim().toLowerCase();
      if (!clean) return;
      log('nav', `Переход: ${clean}`);
      setNetwork((prev) => [
        ...prev.slice(-49),
        {
          id: ++idRef.current,
          name: clean,
          method: 'GET',
          status: '200 OK',
          size: `${(Math.random() * 900 + 40).toFixed(1)} KB`,
        },
      ]);
      if (/^google\.com$|^гугл$|^хром$/.test(clean)) {
        log('error', 'Заблокирован переход к корпорации зла');
        setOverlay({ type: 'google-lock' });
        return;
      }
      if (clean === 'кот' || clean === 'cat') {
        unlock('cat-walk');
        setOverlay({ type: 'cat-walk' });
        return;
      }
      if (clean === 'мяу' || clean === 'meow') {
        unlock('street-voice');
        setOverlay({ type: 'paws' });
        return;
      }
      if (clean === 'рыбов') {
        unlock('beautiful');
        setOverlay({ type: 'fish' });
        return;
      }
      const blocked = Math.floor(Math.random() * 5) + 1;
      const next = adBlockRef.current + blocked;
      setAdBlockCount(next);
      log('adblock', `AdBlock: заблокировано ${blocked} объявлений (всего ${next})`);
      if (next > 20 && !unlockedRef.current.includes('net-cleaner')) {
        window.setTimeout(() => unlock('net-cleaner'), 400);
      }
    },
    [log, unlock],
  );

  const executeCommand = useCallback(
    (cmd: string) => {
      log('user', cmd);
      if (cmd.trim() === 'help') {
        log('system', 'Команды: help, meow, version. (не всё работает, как у больших браузеров)');
      } else if (cmd.trim() === 'meow') {
        log('system', 'Мур! (кот откликнулся из глубин ядра)');
      } else if (cmd.trim() === 'version') {
        log('system', 'Мурзик-браузер paw-0.4.2 (на движке МурзикВэб, точно не Chromium)');
      }
    },
    [log],
  );

  return {
    unlocked,
    adBlockCount,
    logs,
    network,
    overlay,
    setOverlay,
    nightMode,
    setNightMode,
    holidayBg,
    setHolidayBg,
    devtoolsOpen,
    setDevtoolsOpen,
    aiGreeting,
    setAiGreeting,
    aiMessages,
    setAiMessages,
    log,
    unlock,
    navigate,
    executeCommand,
  };
}

export type BrowserState = ReturnType<typeof useBrowserState>;
