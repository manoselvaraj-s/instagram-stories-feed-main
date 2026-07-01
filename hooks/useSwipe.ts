import { useRef, PointerEvent } from 'react';

interface SwipeHandlers {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  threshold?: number;
}

export const useSwipe = ({
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
  threshold = 50
}: SwipeHandlers) => {
  const pointerStart = useRef<{ x: number; y: number } | null>(null);

  const onPointerDown = (e: React.PointerEvent<any>) => {
    // Only respond to main click or touch
    if (e.button !== 0 && e.type !== 'touchstart') return;
    pointerStart.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e: React.PointerEvent<any>) => {
    if (!pointerStart.current) return;

    const diffX = e.clientX - pointerStart.current.x;
    const diffY = e.clientY - pointerStart.current.y;
    pointerStart.current = null;

    const absX = Math.abs(diffX);
    const absY = Math.abs(diffY);

    if (Math.max(absX, absY) < threshold) return;

    if (absX > absY) {
      // Horizontal swipe
      if (diffX > 0) {
        onSwipeRight?.();
      } else {
        onSwipeLeft?.();
      }
    } else {
      // Vertical swipe
      if (diffY > 0) {
        onSwipeDown?.();
      } else {
        onSwipeUp?.();
      }
    }
  };

  return {
    onPointerDown,
    onPointerUp
  };
};
export default useSwipe;
