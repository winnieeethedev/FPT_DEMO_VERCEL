import React, { useRef, useState, useEffect } from 'react';

interface PasswordLayerProps {
  onUnlock?: () => void;
}

const CORRECT_PIN = '114477';
const PIN_LENGTH = 6;

// Global state to track if site is unlocked
let isSiteUnlocked = false;
const unlockCallbacks: (() => void)[] = [];

export const setSiteUnlocked = (unlocked: boolean) => {
  isSiteUnlocked = unlocked;
  if (unlocked) {
    unlockCallbacks.forEach((callback) => callback());
  }
};

export const getSiteUnlocked = () => isSiteUnlocked;

export const onSiteUnlock = (callback: () => void) => {
  if (isSiteUnlocked) {
    callback();
  } else {
    unlockCallbacks.push(callback);
  }
};

const PasswordLayer: React.FC<PasswordLayerProps> = ({ onUnlock }) => {
  const [pin, setPin] = useState(Array(PIN_LENGTH).fill(''));
  const [error, setError] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const handleChange = (idx: number, value: string) => {
    if (!/^\d?$/.test(value)) return; // Only allow single digit

    const newPin = [...pin];
    newPin[idx] = value;
    setPin(newPin);

    if (value && idx < PIN_LENGTH - 1) {
      inputsRef.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (pin[idx]) {
        const newPin = [...pin];
        newPin[idx] = '';
        setPin(newPin);
      } else if (idx > 0) {
        inputsRef.current[idx - 1]?.focus();
        const newPin = [...pin];
        newPin[idx - 1] = '';
        setPin(newPin);
      }
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    } else if (e.key === 'ArrowRight' && idx < PIN_LENGTH - 1) {
      inputsRef.current[idx + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const paste = e.clipboardData.getData('Text').replace(/\D/g, '').slice(0, PIN_LENGTH);
    if (paste.length) {
      const newPin = paste.split('').concat(Array(PIN_LENGTH).fill('')).slice(0, PIN_LENGTH);
      setPin(newPin);
      const lastIdx = paste.length - 1;
      setTimeout(() => inputsRef.current[lastIdx]?.focus(), 0);
      e.preventDefault();
    }
  };

  useEffect(() => {
    const pinStr = pin.join('');
    if (pinStr.length === PIN_LENGTH && pin.every((d) => d !== '')) {
      if (pinStr === CORRECT_PIN) {
        setError('');
        setUnlocked(true);
        setSiteUnlocked(true);
        if (onUnlock) onUnlock();
      } else {
        setError('Incorrect PIN');
        setPin(Array(PIN_LENGTH).fill(''));
        setTimeout(() => inputsRef.current[0]?.focus(), 100);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pin]);

  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  if (unlocked) return null;

  return (
    <div className="password-layer-overlay pin-overlay">
      <form
        className="password-layer-form pin-form"
        autoComplete="off"
        onSubmit={(e) => e.preventDefault()}
      >
        <label className="password-layer-label pin-label">Enter Passcode</label>
        <div className="pin-inputs flex flex-row gap-2">
          {pin.map((digit, idx) => (
            <input
              key={idx}
              type="tel"
              inputMode="numeric"
              maxLength={1}
              className="pin-input border rounded w-20 h-24 text-center text-4xl text-bold bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={digit}
              ref={(el) => {
                inputsRef.current[idx] = el;
              }}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              onPaste={handlePaste}
              autoFocus={idx === 0}
              aria-label={`Digit ${idx + 1}`}
            />
          ))}
        </div>
        {error && <div className="password-layer-error pin-error text-2xl mt-4">{error}</div>}
      </form>
    </div>
  );
};

export default PasswordLayer;
