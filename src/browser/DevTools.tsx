import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { X, Lock } from 'lucide-react';
import type { BrowserState } from './useBrowserState';
import { ACHIEVEMENTS } from './achievements';

interface DevToolsProps {
  bs: BrowserState;
  accent: string;
  themeColor: string;
  onThemeColor: (c: string) => void;
}

const DEV_PASSWORD = 'myrzik_smyzik';

const DOM_TREE = [
  { depth: 0, tag: 'html', note: 'len="много"' },
  { depth: 1, tag: 'head', note: '' },
  { depth: 2, tag: 'meta', note: 'name="усость" content="12"' },
  { depth: 2, tag: 'title', note: 'Мурзик — уютный браузер' },
  { depth: 1, tag: 'body', note: '' },
  { depth: 2, tag: 'header', note: 'id="top-lapka-bar"' },
  { depth: 3, tag: 'logo', note: 'id="myrzik-paw"' },
  { depth: 3, tag: 'addressbar', note: 'type="усы"' },
  { depth: 2, tag: 'main', note: 'id="content"' },
  { depth: 3, tag: 'ai-panel', note: 'name="МурзикИИ"' },
  { depth: 2, tag: 'footer', note: 'class="мягкие-лапки"' },
];

export function DevTools({ bs, accent, themeColor, onThemeColor }: DevToolsProps) {
  const [authed, setAuthed] = useState(false);
  const [pass, setPass] = useState('');
  const [passError, setPassError] = useState(false);
  const [tab, setTab] = useState<'elements' | 'console' | 'network' | 'prompt' | 'achv'>('elements');
  const [cmd, setCmd] = useState('');
  const [greetingDraft, setGreetingDraft] = useState(bs.aiGreeting);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [bs.logs.length]);

  const logColors: Record<string, string> = {
    system: 'text-emerald-400',
    nav: 'text-sky-300',
    adblock: 'text-fuchsia-400',
    achv: 'text-amber-300',
    user: 'text-neutral-100',
    error: 'text-red-400',
  };

  if (!authed) {
    return (
      <div className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-neutral-900 border-2 rounded-3xl p-8 w-full max-w-md text-center"
          style={{ borderColor: accent }}
        >
          <p className="text-5xl mb-4">🔐🐱</p>
          <h2 className="text-white text-xl font-bold mb-1">Секретное окно разработчика</h2>
          <p className="text-neutral-400 text-sm mb-6">Введите ключ разработчика</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (pass.trim() === DEV_PASSWORD) {
                setAuthed(true);
                bs.unlock('power');
                bs.log('system', 'Панель разработчика открыта: ключ принят');
              } else {
                setPassError(true);
                bs.log('error', 'Неверный ключ разработчика');
                window.setTimeout(() => setPassError(false), 1500);
              }
            }}
          >
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="ключ…"
              autoFocus
              className={`w-full rounded-xl bg-neutral-800 border-2 px-4 py-3 text-white text-center outline-none transition-colors ${passError ? 'border-red-500' : 'border-neutral-600 focus:border-amber-400'}`}
            />
            {passError && (
              <p className="text-red-400 text-sm mt-2">Мур! Не тот ключ. Лапки не проходят.</p>
            )}
            <div className="flex gap-3 mt-5">
              <button
                type="button"
                onClick={() => bs.setDevtoolsOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-neutral-700 text-white text-sm font-semibold hover:bg-neutral-600"
              >
                Закрыть
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold"
                style={{ background: accent }}
              >
                Войти
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    );
  }

  const tabs = [
    { id: 'elements', label: 'Elements' },
    { id: 'console', label: 'Console' },
    { id: 'network', label: 'Network' },
    { id: 'prompt', label: 'MurzikAI Prompt' },
    { id: 'achv', label: 'Achievements' },
  ] as const;

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-[90] h-1/2 bg-neutral-950 border-t-4 shadow-2xl flex flex-col font-mono"
      style={{ borderColor: accent }}
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 26, stiffness: 220 }}
    >
      <div className="flex items-center gap-1 px-3 pt-2 border-b border-neutral-800">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 text-xs font-bold rounded-t-lg transition-colors ${
              tab === t.id ? 'bg-neutral-800 text-white' : 'text-neutral-500 hover:text-neutral-300'
            }`}
            style={tab === t.id ? { color: themeColor } : undefined}
          >
            {t.label}
          </button>
        ))}
        <div className="ml-auto">
          <button
            onClick={() => bs.setDevtoolsOpen(false)}
            className="text-neutral-500 hover:text-white p-1.5"
            title="Закрыть"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden text-[13px]">
        {tab === 'elements' && (
          <div className="h-full flex">
            <div className="w-1/2 overflow-y-auto p-4 text-emerald-300 leading-relaxed">
              {DOM_TREE.map((n, i) => (
                <div key={i} style={{ paddingLeft: n.depth * 22 }} className="whitespace-nowrap">
                  <span className="text-neutral-600">{'│  '.repeat(0)}</span>
                  <span className="text-neutral-500">&lt;</span>
                  <span style={{ color: themeColor }}>{n.tag}</span>
                  {n.note && <span className="text-amber-300/80"> {n.note}</span>}
                  <span className="text-neutral-500">&gt;</span>
                </div>
              ))}
            </div>
            <div className="w-1/2 border-l border-neutral-800 p-4 flex flex-col gap-3">
              <p className="text-neutral-400 text-xs uppercase tracking-widest">Живой CSS-редактор</p>
              <label className="text-neutral-300 text-xs">Акцентный цвет интерфейса:</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={themeColor}
                  onChange={(e) => onThemeColor(e.target.value)}
                  className="w-14 h-10 rounded cursor-pointer bg-transparent"
                />
                <span className="text-neutral-400">{themeColor}</span>
              </div>
              <p className="text-neutral-500 text-xs leading-relaxed">
                Изменение мгновенно перекрашивает кнопки, логотипы и рамки браузера — без
                перезагрузки. Мур!
              </p>
            </div>
          </div>
        )}

        {tab === 'console' && (
          <div className="h-full flex flex-col">
            <div className="flex-1 overflow-y-auto p-3 space-y-1">
              {bs.logs.map((l) => (
                <div key={l.id} className="flex gap-2">
                  <span className="text-neutral-600 shrink-0">{l.time}</span>
                  <span className={`${logColors[l.kind]} break-all`}>{l.text}</span>
                </div>
              ))}
              <div ref={logEndRef} />
            </div>
            <form
              className="flex items-center gap-2 border-t border-neutral-800 px-3 py-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (!cmd.trim()) return;
                bs.executeCommand(cmd);
                setCmd('');
              }}
            >
              <span style={{ color: themeColor }}>❯</span>
              <input
                value={cmd}
                onChange={(e) => setCmd(e.target.value)}
                placeholder="Введите команду и нажмите Enter…"
                className="flex-1 bg-transparent text-neutral-100 outline-none"
                autoFocus
              />
            </form>
          </div>
        )}

        {tab === 'network' && (
          <div className="h-full overflow-y-auto">
            {bs.network.length === 0 ? (
              <p className="text-neutral-500 p-4">Пусто. Совершите переход в адресной строке.</p>
            ) : (
              <table className="w-full text-left">
                <thead className="text-neutral-500 border-b border-neutral-800">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Имя/URL</th>
                    <th className="px-3 py-2 font-semibold">Метод</th>
                    <th className="px-3 py-2 font-semibold">Статус</th>
                    <th className="px-3 py-2 font-semibold">Размер</th>
                  </tr>
                </thead>
                <tbody>
                  {bs.network.map((n) => (
                    <tr key={n.id} className="border-b border-neutral-900 hover:bg-neutral-900">
                      <td className="px-3 py-1.5 text-neutral-200 break-all">{n.name}</td>
                      <td className="px-3 py-1.5" style={{ color: themeColor }}>{n.method}</td>
                      <td className="px-3 py-1.5 text-emerald-400">{n.status}</td>
                      <td className="px-3 py-1.5 text-neutral-400">{n.size}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === 'prompt' && (
          <div className="h-full p-4 flex flex-col gap-3">
            <p className="text-neutral-400 text-xs uppercase tracking-widest">
              Приветствие нейросети МурзикИИ
            </p>
            <textarea
              value={greetingDraft}
              onChange={(e) => {
                setGreetingDraft(e.target.value);
                bs.setAiGreeting(e.target.value);
              }}
              className="flex-1 resize-none rounded-xl bg-neutral-900 border border-neutral-700 p-3 text-neutral-100 outline-none focus:border-amber-400"
              placeholder="Введите новое приветствие…"
            />
            <p className="text-neutral-500 text-xs">
              Текст обновляется мгновенно на боковой панели ИИ.
            </p>
          </div>
        )}

        {tab === 'achv' && (
          <div className="h-full overflow-y-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-2">
            {ACHIEVEMENTS.map((a) => {
              const open = bs.unlocked.includes(a.id);
              return (
                <div
                  key={a.id}
                  className="flex items-center gap-3 rounded-xl border p-3 transition-colors"
                  style={{
                    borderColor: open ? accent : '#333',
                    background: open ? `${accent}18` : 'rgba(255,255,255,0.02)',
                  }}
                >
                  <span className={`text-2xl ${open ? '' : 'grayscale opacity-40'}`}>{a.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold" style={{ color: open ? themeColor : '#666' }}>
                      {a.name}
                    </p>
                    <p className="text-xs text-neutral-500 truncate">{a.description}</p>
                  </div>
                  {open ? (
                    <span className="text-xs font-bold" style={{ color: themeColor }}>
                      Открыто ✅
                    </span>
                  ) : (
                    <Lock size={16} className="text-neutral-600" />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}
