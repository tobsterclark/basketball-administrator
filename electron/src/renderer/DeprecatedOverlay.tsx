import { useEffect, useState } from 'react';

const TAUNTS = [
  'What did you think was gonna happen?',
  "Seriously, stop clicking that.",
  'The app is disabled. Closing this will not change that.',
  'Nothing to see here. Go away.',
  'Still here? Impressive commitment.',
  'Did you really think that would work?',
  'Please stop using this app.',
  'There is no secret way back in.',
  'Have you tried waiting for V2?',
  'Clicking Ok again will not help.',
  'This is fine. Everything is fine. Stop clicking.',
  'Wow. Another one. Shocking.',
  'The buttons only make it worse.',
  'Go touch some grass. Or a basketball.',
  'Nope.',
  'Still disabled. Still not coming back.',
  'Your persistence is noted and ignored.',
  'Do not use the app. Do not.',
];

type Dialog = { id: number; text: string; top: number; left: number };

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const baseButton: React.CSSProperties = {
  padding: '8px 24px',
  fontSize: 14,
  cursor: 'pointer',
  borderRadius: 4,
  border: '1px solid #888',
  background: '#fff',
};

export default function DeprecatedOverlay() {
  const [taunt, setTaunt] = useState<Dialog | null>(null);
  const [counter, setCounter] = useState(0);

  // Disable everything underneath the overlay (mouse, keyboard, focus).
  useEffect(() => {
    const root = document.getElementById('root');
    root?.setAttribute('inert', '');
    const block = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener('keydown', block, true);
    return () => {
      root?.removeAttribute('inert');
      window.removeEventListener('keydown', block, true);
    };
  }, []);

  const next = () => {
    const id = counter + 1;
    setCounter(id);
    setTaunt({
      id,
      text: pick(TAUNTS),
      top: 10 + Math.random() * 60,
      left: 10 + Math.random() * 60,
    });
  };

  const buttons = (
    <div
      style={{
        display: 'flex',
        gap: 12,
        justifyContent: 'flex-end',
        marginTop: 20,
      }}
    >
      <button type="button" style={baseButton} onClick={next}>
        Ok
      </button>
      <button type="button" style={baseButton} onClick={next}>
        Close
      </button>
    </div>
  );

  const dialogStyle: React.CSSProperties = {
    position: 'absolute',
    background: '#fff',
    color: '#111',
    padding: 24,
    borderRadius: 8,
    boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
    maxWidth: 420,
    fontFamily: 'sans-serif',
  };

  return (
    <div
      role="presentation"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2147483647,
        background: 'rgba(0, 0, 0, 0.75)',
      }}
    >
      {taunt === null ? (
        <div
          role="alertdialog"
          aria-modal="true"
          style={{
            ...dialogStyle,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <h1 style={{ marginTop: 0 }}>
            All good things must come to an end - Ghandi
          </h1>
          <p>In preparation for V2, use of this app has been disabled!</p>
          {buttons}
        </div>
      ) : (
        <div
          key={taunt.id}
          role="alertdialog"
          aria-modal="true"
          style={{ ...dialogStyle, top: `${taunt.top}%`, left: `${taunt.left}%` }}
        >
          <p style={{ margin: 0, fontSize: 18 }}>{taunt.text}</p>
          {buttons}
        </div>
      )}
    </div>
  );
}
