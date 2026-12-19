import confetti from 'canvas-confetti';

export function fireCelebrationConfetti(intensity: 'small' | 'big' = 'small'): void {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    if (intensity === 'big') {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2563EB', '#7C3AED', '#EAB308', '#10B981', '#38BDF8'],
      });
      setTimeout(() => {
        confetti({
          particleCount: 55,
          spread: 90,
          angle: 60,
          origin: { x: 0.1, y: 0.65 },
          colors: ['#2563EB', '#A78BFA', '#FACC15'],
        });
        confetti({
          particleCount: 55,
          spread: 90,
          angle: 120,
          origin: { x: 0.9, y: 0.65 },
          colors: ['#38BDF8', '#7C3AED', '#34D399'],
        });
      }, 220);
    } else {
      confetti({
        particleCount: 40,
        spread: 55,
        origin: { y: 0.68 },
        colors: ['#2563EB', '#7C3AED', '#EAB308', '#10B981'],
      });
    }
  } catch {
    // Gracefully skip confetti if canvas context fails
  }
}
