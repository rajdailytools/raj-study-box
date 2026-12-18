import { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Settings2 } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

type TimerMode = 'focus' | 'short' | 'long';

interface PomodoroSettings {
  focus: number;
  short: number;
  long: number;
  soundEnabled: boolean;
}

const DEFAULT_SETTINGS: PomodoroSettings = {
  focus: 25,
  short: 5,
  long: 15,
  soundEnabled: true,
};

function playChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.16);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + i * 0.16 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.16);
      osc.stop(ctx.currentTime + i * 0.16 + 0.42);
    });
  } catch {
    // AudioContext may be unavailable
  }
}

export function PomodoroStudyTimer() {
  const [settings, setSettings] = useLocalStorage<PomodoroSettings>(
    'rsb_pomodoro_settings',
    DEFAULT_SETTINGS
  );
  const [sessionsCompleted, setSessionsCompleted] = useLocalStorage<number>(
    'rsb_pomodoro_sessions',
    0
  );

  const [mode, setMode] = useState<TimerMode>('focus');
  const [secondsLeft, setSecondsLeft] = useState(() => settings.focus * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [draftFocus, setDraftFocus] = useState(String(settings.focus));
  const [draftShort, setDraftShort] = useState(String(settings.short));
  const [draftLong, setDraftLong] = useState(String(settings.long));
  const [settingsError, setSettingsError] = useState('');

  const modeDurationSeconds =
    (mode === 'focus'
      ? settings.focus
      : mode === 'short'
        ? settings.short
        : settings.long) * 60;

  const originalTitleRef = useRef(document.title);

  const switchMode = useCallback(
    (nextMode: TimerMode, customSettings: PomodoroSettings = settings) => {
      setIsRunning(false);
      setMode(nextMode);
      const mins =
        nextMode === 'focus'
          ? customSettings.focus
          : nextMode === 'short'
            ? customSettings.short
            : customSettings.long;
      setSecondsLeft(mins * 60);
      setStatusMessage('');
    },
    [settings]
  );

  useEffect(() => {
    if (!isRunning) return;

    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          setIsRunning(false);
          if (settings.soundEnabled) {
            playChime();
          }

          if (mode === 'focus') {
            const nextCount = sessionsCompleted + 1;
            setSessionsCompleted(nextCount);
            const nextBreak: TimerMode = nextCount % 4 === 0 ? 'long' : 'short';
            setMode(nextBreak);
            setStatusMessage(
              nextBreak === 'long'
                ? 'Focus session complete! Time for a long break.'
                : 'Focus session complete! Enjoy a short break.'
            );
            return (
              (nextBreak === 'long' ? settings.long : settings.short) * 60
            );
          } else {
            setMode('focus');
            setStatusMessage('Break finished! Ready for your next focus session.');
            return settings.focus * 60;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isRunning, mode, settings, sessionsCompleted, setSessionsCompleted]);

  useEffect(() => {
    if (isRunning) {
      const m = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
      const s = String(secondsLeft % 60).padStart(2, '0');
      const label =
        mode === 'focus'
          ? 'Focus'
          : mode === 'short'
            ? 'Short Break'
            : 'Long Break';
      document.title = `${m}:${s} (${label}) – RajStudyBox`;
    } else {
      document.title = originalTitleRef.current;
    }
    return () => {
      document.title = originalTitleRef.current;
    };
  }, [isRunning, secondsLeft, mode]);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsError('');
    const f = Math.round(Number(draftFocus));
    const s = Math.round(Number(draftShort));
    const l = Math.round(Number(draftLong));

    if (
      Number.isNaN(f) ||
      Number.isNaN(s) ||
      Number.isNaN(l) ||
      f < 1 ||
      f > 120 ||
      s < 1 ||
      s > 60 ||
      l < 1 ||
      l > 90
    ) {
      setSettingsError(
        'Enter valid durations: Focus (1–120m), Short Break (1–60m), Long Break (1–90m).'
      );
      return;
    }

    const updated: PomodoroSettings = {
      ...settings,
      focus: f,
      short: s,
      long: l,
    };
    setSettings(updated);
    switchMode(mode, updated);
    setShowSettings(false);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const progress =
    modeDurationSeconds > 0
      ? Math.min(100, Math.round(((modeDurationSeconds - secondsLeft) / modeDurationSeconds) * 100))
      : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Main Timer Stage */}
      <div className="lg:col-span-8 rounded-2xl bg-gradient-to-br from-[#312E81] via-[#4F46E5] to-[#312E81] text-white p-6 sm:p-10 flex flex-col items-center text-center shadow-sm">
        {/* Mode Switcher */}
        <div
          role="tablist"
          aria-label="Pomodoro timer modes"
          className="inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-xl bg-white/10 border border-white/15 mb-8"
        >
          {(
            [
              ['focus', `Focus (${settings.focus}m)`],
              ['short', `Short Break (${settings.short}m)`],
              ['long', `Long Break (${settings.long}m)`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={mode === key}
              onClick={() => switchMode(key)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                mode === key
                  ? 'bg-white text-[#312E81]'
                  : 'text-indigo-100 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Countdown Display */}
        <div className="my-2">
          <div
            aria-live="off"
            className="text-6xl sm:text-8xl font-extrabold font-mono tabular-nums tracking-tight"
          >
            {mins}:{secs}
          </div>
          <p className="text-sm font-medium text-indigo-100/85 mt-3">
            {mode === 'focus'
              ? 'Deep Focus Session'
              : mode === 'short'
                ? 'Short Recharge Break'
                : 'Extended Recovery Break'}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full max-w-md h-2 rounded-full bg-white/15 overflow-hidden my-6">
          <div
            className="h-full bg-[#EAB308] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        {statusMessage && (
          <p
            role="status"
            className="text-sm font-semibold text-[#EAB308] mb-5"
          >
            {statusMessage}
          </p>
        )}

        {/* Primary Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setStatusMessage('');
              setIsRunning((prev) => !prev);
            }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#EAB308] hover:bg-[#bef264] text-[#312E81] text-base font-extrabold transition-colors shadow-sm"
          >
            {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            <span>{isRunning ? 'Pause' : 'Start Timer'}</span>
          </button>

          <button
            type="button"
            onClick={() => switchMode(mode)}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/12 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setSettings((prev) => ({
                ...prev,
                soundEnabled: !prev.soundEnabled,
              }))
            }
            aria-label={
              settings.soundEnabled ? 'Mute sound alert' : 'Enable sound alert'
            }
            className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-white/12 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-colors"
          >
            {settings.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#EAB308]" />
            ) : (
              <VolumeX className="w-4 h-4 text-indigo-200/70" />
            )}
            <span>{settings.soundEnabled ? 'Sound On' : 'Muted'}</span>
          </button>
        </div>
      </div>

      {/* Session Counter & Custom Durations */}
      <div className="lg:col-span-4 space-y-6">
        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
          <p className="text-xs font-semibold text-[#64748B] dark:text-indigo-200/70">
            Completed Focus Sessions
          </p>
          <div className="flex items-baseline justify-between gap-4 mt-2">
            <span className="text-4xl font-extrabold font-mono tabular-nums text-[#4F46E5] dark:text-[#EAB308]">
              {sessionsCompleted}
            </span>
            <button
              type="button"
              onClick={() => setSessionsCompleted(0)}
              disabled={sessionsCompleted === 0}
              className="text-xs font-semibold text-[#64748B] hover:text-red-600 disabled:opacity-40"
            >
              Reset Counter
            </button>
          </div>
          <p className="text-xs text-[#64748B] dark:text-indigo-200/70 mt-2 tabular-nums">
            Total focus logged: {sessionsCompleted * settings.focus} minutes · Long break every 4 sessions.
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#121A33] border border-[#DCE3F2] dark:border-indigo-300/15 p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white flex items-center gap-2">
              <Settings2 className="w-4 h-4 text-[#4F46E5] dark:text-[#06B6D4]" />
              <span>Timer Durations</span>
            </h2>
            <button
              type="button"
              onClick={() => setShowSettings((prev) => !prev)}
              className="text-xs font-semibold text-[#4F46E5] dark:text-[#06B6D4] hover:underline"
            >
              {showSettings ? 'Hide' : 'Edit'}
            </button>
          </div>

          {!showSettings ? (
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#64748B] dark:text-indigo-200/75">Focus session</dt>
                <dd className="font-mono font-semibold tabular-nums text-[#1E1B4B] dark:text-white">
                  {settings.focus} min
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#64748B] dark:text-indigo-200/75">Short break</dt>
                <dd className="font-mono font-semibold tabular-nums text-[#1E1B4B] dark:text-white">
                  {settings.short} min
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#64748B] dark:text-indigo-200/75">Long break</dt>
                <dd className="font-mono font-semibold tabular-nums text-[#1E1B4B] dark:text-white">
                  {settings.long} min
                </dd>
              </div>
            </dl>
          ) : (
            <form onSubmit={handleSaveSettings} className="space-y-3">
              <div>
                <label htmlFor="pom-focus" className="block text-xs font-semibold mb-1">
                  Focus (minutes)
                </label>
                <input
                  id="pom-focus"
                  type="number"
                  min={1}
                  max={120}
                  value={draftFocus}
                  onChange={(e) => setDraftFocus(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono"
                />
              </div>
              <div>
                <label htmlFor="pom-short" className="block text-xs font-semibold mb-1">
                  Short Break (minutes)
                </label>
                <input
                  id="pom-short"
                  type="number"
                  min={1}
                  max={60}
                  value={draftShort}
                  onChange={(e) => setDraftShort(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono"
                />
              </div>
              <div>
                <label htmlFor="pom-long" className="block text-xs font-semibold mb-1">
                  Long Break (minutes)
                </label>
                <input
                  id="pom-long"
                  type="number"
                  min={1}
                  max={90}
                  value={draftLong}
                  onChange={(e) => setDraftLong(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#F5F7FF]/60 dark:bg-[#0B1020] border border-[#DCE3F2] dark:border-indigo-300/20 text-sm font-mono"
                />
              </div>

              {settingsError && (
                <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                  {settingsError}
                </p>
              )}

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#4F46E5] hover:bg-[#312E81] text-white text-xs font-semibold"
                >
                  Save Durations
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDraftFocus('25');
                    setDraftShort('5');
                    setDraftLong('15');
                    setSettings(DEFAULT_SETTINGS);
                    switchMode('focus', DEFAULT_SETTINGS);
                    setShowSettings(false);
                  }}
                  className="px-3 py-2 rounded-xl border border-[#DCE3F2] dark:border-indigo-300/20 text-xs font-semibold"
                >
                  Defaults
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
