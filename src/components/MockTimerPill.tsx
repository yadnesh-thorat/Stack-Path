import React, { useState, useEffect } from 'react';
import { Pause, Play, RotateCcw, Shuffle, Timer } from 'lucide-react';

interface MockTimerPillProps {
  onPickRandom: () => void;
}

export const MockTimerPill: React.FC<MockTimerPillProps> = ({ onPickRandom }) => {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const isLow = secondsLeft > 0 && secondsLeft <= 300;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <button
        className="icon-btn"
        onClick={onPickRandom}
        title="Pick a random question for mock practice"
        aria-label="Pick a random question"
      >
        <Shuffle size={14} />
      </button>

      <div
        className="top-pill"
        title="Mock Interview Timer (25 min)"
        style={{
          gap: 6,
          padding: '0 8px',
          borderColor: secondsLeft === 0 ? 'var(--warn)' : isLow ? 'var(--c)' : undefined,
          color: secondsLeft === 0 ? 'var(--warn)' : isLow ? 'var(--c-ink)' : undefined,
        }}
      >
        <Timer size={13} style={{ color: running ? 'var(--accent)' : 'var(--muted)' }} />
        <span style={{ fontFamily: 'var(--mono)', fontSize: 12, fontWeight: 700 }}>
          {mins}:{secs}
        </span>
        <button
          onClick={() => setRunning((r) => !r)}
          title={running ? 'Pause timer' : 'Start 25m mock timer'}
          aria-label={running ? 'Pause timer' : 'Start 25m mock timer'}
          style={{
            border: 0,
            background: 'transparent',
            padding: 2,
            cursor: 'pointer',
            display: 'grid',
            placeItems: 'center',
            color: 'var(--accent)',
          }}
        >
          {running ? <Pause size={12} /> : <Play size={12} />}
        </button>
        <button
          onClick={() => {
            setRunning(false);
            setSecondsLeft(25 * 60);
          }}
          title="Reset timer to 25:00"
          aria-label="Reset timer to 25:00"
          style={{
            border: 0,
            background: 'transparent',
            padding: 2,
            cursor: 'pointer',
            display: 'grid',
            placeItems: 'center',
            color: 'var(--muted)',
          }}
        >
          <RotateCcw size={12} />
        </button>
      </div>
    </div>
  );
};
