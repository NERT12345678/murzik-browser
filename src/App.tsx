import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useBrowserState } from './browser/useBrowserState';
import { TopBar } from './browser/TopBar';
import { AIPanel } from './browser/AIPanel';
import { DevTools } from './browser/DevTools';
import {
  CatWalkOverlay,
  PawsOverlay,
  FishOverlay,
  GoogleLockOverlay,
  AchievementToast,
} from './browser/Overlays';

export default function App() {
  const bs = useBrowserState();
  const [themeColor, setThemeColor] = useState('#f97316');
  const [address, setAddress] = useState('');

  const accent = themeColor;

  const bg = bs.nightMode
    ? 'linear-gradient(160deg, #100e0c 0%, #1a1512 55%, #0d0b09 100%)'
    : bs.holidayBg
      ? 'linear-gradient(160deg, #fff7ed 0%, #ffe4d0 40%, #ffd9e8 75%, #fff3c4 100%)'
      : 'linear-gradient(160deg, #fdf6ee 0%, #f5ebe0 50%, #efe2d3 100%)';

  return (
    <div
      className="h-screen flex flex-col transition-colors duration-700"
      style={{ background: bg }}
    >
      <TopBar
        bs={bs}
        accent={accent}
        address={address}
        setAddress={setAddress}
        onSubmit={(v) => {
          bs.navigate(v);
          setAddress('');
        }}
      />

      <div className="flex-1 flex min-h-0">
        <main className="flex-1 flex flex-col items-center justify-center p-8 min-w-0">
          <div
            className="text-center max-w-xl rounded-3xl border-2 p-10 shadow-xl transition-colors duration-500"
            style={{
              borderColor: `${accent}44`,
              background: bs.nightMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.65)',
            }}
          >
            <p className="text-7xl mb-4 select-none">🐈</p>
            <h1
              className="text-3xl font-extrabold mb-2"
              style={{ color: accent }}
            >
              Мурзик — ваш уютный браузер
            </h1>
            <p
              className="text-sm leading-relaxed"
              style={{ color: bs.nightMode ? '#cbbfae' : '#6b5d50' }}
            >
              Ни одной стандартной кнопки Chromium — только лапки, усы и мурчание.
              Введите адрес сверху и нажмите «Вперёд». Где-то здесь спрятаны 10 пасхалок…
            </p>
          </div>
        </main>

        <AIPanel bs={bs} accent={accent} />
      </div>

      <AnimatePresence>
        {bs.devtoolsOpen && (
          <DevTools
            bs={bs}
            accent={accent}
            themeColor={themeColor}
            onThemeColor={setThemeColor}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {bs.overlay?.type === 'toast' && (
          <AchievementToast
            key={`toast-${bs.overlay.achId}`}
            achId={bs.overlay.achId}
            onClose={() => bs.setOverlay(null)}
          />
        )}
      </AnimatePresence>

      {bs.overlay?.type === 'cat-walk' && (
        <CatWalkOverlay
          onClose={() => {
            bs.setHolidayBg(true);
            bs.setOverlay(null);
          }}
        />
      )}
      {bs.overlay?.type === 'paws' && (
        <PawsOverlay onClose={() => bs.setOverlay(null)} />
      )}
      {bs.overlay?.type === 'fish' && <FishOverlay onClose={() => bs.setOverlay(null)} />}
      {bs.overlay?.type === 'google-lock' && (
        <GoogleLockOverlay onReset={() => bs.setOverlay(null)} />
      )}
    </div>
  );
}
