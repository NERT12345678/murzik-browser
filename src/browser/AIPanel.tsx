import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Code2, Image as ImageIcon } from 'lucide-react';
import type { BrowserState } from './useBrowserState';

interface AIPanelProps {
  bs: BrowserState;
  accent: string;
}

export function AIPanel({ bs, accent }: AIPanelProps) {
  const [tab, setTab] = useState<'code' | 'shots'>('code');
  const [task, setTask] = useState('');
  const [running, setRunning] = useState(false);
  const [outputLines, setOutputLines] = useState<string[]>([]);
  const [shots, setShots] = useState<string[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const runCode = () => {
    if (!task.trim() || running) return;
    if (!bs.unlocked.includes('conversationalist')) {
      bs.unlock('conversationalist');
      bs.log('system', 'МурзикИИ: зафиксирован первый запрос владельца');
    }
    setRunning(true);
    setOutputLines([]);
    const lines = [
      '// МурзикИИ: приступаю к задаче…',
      `// Задача: ${task.trim()}`,
      '1. Лапки на клавиатуру — архитектура продумана.',
      '2. Компоненты разложены по коробкам (котам так удобнее).',
      '3. Сгенерирован идеальный чистый код: 0 строк Google-кода.',
      '// Статус: идеально. Ни одной строчки чужого кода.',
    ];
    lines.forEach((l, i) => {
      window.setTimeout(() => {
        setOutputLines((prev) => [...prev, l]);
        if (i === lines.length - 1) setRunning(false);
      }, 500 * (i + 1));
    });
  };

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).forEach((f) => {
      if (!f.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = () => {
        setShots((prev) => [...prev.slice(-5), String(reader.result)]);
        if (!bs.unlocked.includes('conversationalist')) {
          bs.unlock('conversationalist');
        }
      };
      reader.readAsDataURL(f);
    });
  };

  return (
    <aside
      className="w-full lg:w-[380px] shrink-0 flex flex-col border-l-2 h-full transition-colors duration-500"
      style={{
        borderColor: `${accent}55`,
        background: bs.nightMode ? 'rgba(24,21,18,0.97)' : 'rgba(255,250,242,0.97)',
      }}
    >
      <div className="px-4 pt-4 pb-3">
        <motion.div
          className="rounded-2xl p-4 text-white shadow-lg"
          style={{ background: `linear-gradient(135deg, ${accent}, ${accent}cc)` }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-xs uppercase tracking-widest text-white/70 font-semibold mb-1">
            МурзикИИ
          </p>
          <p className="text-sm leading-relaxed">{bs.aiGreeting}</p>
        </motion.div>
      </div>

      <div className="flex gap-2 px-4">
        {(
          [
            { id: 'code', label: 'Кодинг с нуля', icon: <Code2 size={15} /> },
            { id: 'shots', label: 'Анализ скриншотов', icon: <ImageIcon size={15} /> },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition-colors"
            style={{
              background: tab === t.id ? accent : 'transparent',
              color: tab === t.id ? '#fff' : bs.nightMode ? '#cbbfae' : '#6b5d50',
              border: `2px solid ${tab === t.id ? accent : `${accent}33`}`,
            }}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3">
        {tab === 'code' ? (
          <div className="flex flex-col gap-3 h-full">
            <textarea
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="Опишите задачу: «сделай сайт-визитку для котокафе»…"
              className="w-full h-24 resize-none rounded-xl border-2 p-3 text-sm outline-none"
              style={{
                borderColor: `${accent}55`,
                background: bs.nightMode ? 'rgba(255,255,255,0.05)' : '#fff',
                color: bs.nightMode ? '#f5e9dc' : '#3b2f28',
              }}
            />
            <motion.button
              onClick={runCode}
              disabled={running || !task.trim()}
              className="self-start flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold text-white shadow disabled:opacity-40"
              style={{ background: accent }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Send size={15} />
              {running ? 'Мурчаю…' : 'Запустить'}
            </motion.button>
            {outputLines.length > 0 && (
              <div
                className="rounded-xl border-2 p-3 text-xs font-mono leading-relaxed"
                style={{
                  borderColor: `${accent}44`,
                  background: bs.nightMode ? '#141210' : '#fff8ef',
                  color: bs.nightMode ? '#d8c9b4' : '#5b4a3a',
                }}
              >
                {outputLines.map((l, i) => (
                  <motion.p key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}>
                    {l}
                  </motion.p>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <motion.div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                addFiles(e.dataTransfer.files);
              }}
              onClick={() => fileRef.current?.click()}
              className="cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition-colors"
              style={{
                borderColor: dragOver ? accent : `${accent}66`,
                background: dragOver ? `${accent}14` : 'transparent',
              }}
              whileHover={{ scale: 1.02 }}
            >
              <p className="text-4xl mb-2">🖼️🐾</p>
              <p className="text-sm font-semibold" style={{ color: bs.nightMode ? '#e8dccb' : '#4a3b2e' }}>
                Перетащите скриншоты сюда
              </p>
              <p className="text-xs text-neutral-400 mt-1">или кликните для выбора файлов</p>
              <p className="text-[11px] text-neutral-400 mt-3 italic">
                МурзикИИ «оцифрует» элементы экрана и разметку макетов
              </p>
            </motion.div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => addFiles(e.target.files)}
            />
            {shots.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-xl overflow-hidden border-2"
                style={{ borderColor: `${accent}55` }}
              >
                <img src={s} alt={`Скриншот ${i + 1}`} className="w-full h-28 object-cover" />
                <p className="text-[11px] px-2 py-1" style={{ color: accent }}>
                  МурзикИИ: распознано 0 кнопок Google, 3 котофичи
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
