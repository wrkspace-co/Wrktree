import { useCallback, useEffect, useRef, useState } from "react";
import moment from "moment";

/** Format any number of seconds as HH:mm:ss (hours can exceed 24). */
export function formatSeconds(secondsTotal: number): string {
  const dur = moment.duration(Math.max(0, Math.floor(secondsTotal)), "seconds");
  const hours = Math.floor(dur.asHours()); // total hours (not modulo 24)
  const minutes = dur.minutes();
  const seconds = dur.seconds();

  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

/**
 * React countdown hook.
 * @param initialSeconds How many seconds to count down from.
 * @param options.autoStart Start immediately (default true).
 * @param options.onComplete Callback when it reaches 0.
 */
export function useCountdown(
  initialSeconds: number,
  options?: { autoStart?: boolean; onComplete?: () => void }
) {
  const { autoStart = true, onComplete } = options || {};
  const [secondsLeft, setSecondsLeft] = useState(
    Math.max(0, Math.floor(initialSeconds || 0))
  );

  const timerRef = useRef<number | null>(null);
  const endAtRef = useRef<number | null>(null); // ms timestamp when countdown should hit 0

  const clearTimer = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const tick = useCallback(() => {
    if (endAtRef.current == null) return;
    const diff = Math.ceil((endAtRef.current - Date.now()) / 1000);
    const next = Math.max(0, diff);
    setSecondsLeft(next);
    if (next === 0) {
      clearTimer();
      onComplete?.();
    }
  }, [onComplete]);

  const start = useCallback(() => {
    if (timerRef.current || secondsLeft <= 0) return;
    endAtRef.current = Date.now() + secondsLeft * 1000;
    timerRef.current = window.setInterval(tick, 250); // 4Hz for smoother accuracy
    tick(); // sync immediately
  }, [secondsLeft, tick]);

  const pause = useCallback(() => {
    // Keep current secondsLeft, but stop ticking
    clearTimer();
    endAtRef.current = null;
  }, []);

  const reset = useCallback(
    (newSeconds = initialSeconds, startAfterReset = autoStart) => {
      clearTimer();
      const secs = Math.max(0, Math.floor(newSeconds || 0));
      setSecondsLeft(secs);
      endAtRef.current = null;
      if (startAfterReset && secs > 0) {
        // start fresh from the new value
        endAtRef.current = Date.now() + secs * 1000;
        timerRef.current = window.setInterval(tick, 250);
        tick();
      }
    },
    [autoStart, initialSeconds, tick]
  );

  // React to initialSeconds prop changes
  useEffect(() => {
    reset(initialSeconds, autoStart);
    return clearTimer; // cleanup on unmount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSeconds, autoStart]);

  return {
    secondsLeft,
    formatted: formatSeconds(secondsLeft),
    isRunning: timerRef.current != null,
    start,
    pause,
    reset,
  };
}