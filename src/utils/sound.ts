let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export const playSound = {
  // Classic high-pitched wall bounce sound
  bounce: (enabled: boolean) => {
    if (!enabled) return;
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(450, ctx.currentTime);
      
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch (e) {
      console.warn('Web Audio warning:', e);
    }
  },

  // Laser zap sound for neon baseball bat hitting the ball
  paddleHit: (enabled: boolean) => {
    if (!enabled) return;
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      // Sweeping frequency up for a crisp "thwack" neon bat sound
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.15);

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch (e) {
      console.warn('Web Audio warning:', e);
    }
  },

  // Uplifting chord for scoring a point
  score: (enabled: boolean) => {
    if (!enabled) return;
    try {
      const ctx = getAudioContext();
      
      const playNote = (freq: number, delay: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
        
        gain.gain.setValueAtTime(0.0, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + duration);
      };

      // Play a quick retro major arpeggio
      playNote(523.25, 0, 0.15);     // C5
      playNote(659.25, 0.08, 0.15);  // E5
      playNote(783.99, 0.16, 0.15);  // G5
      playNote(1046.50, 0.24, 0.3);  // C6
    } catch (e) {
      console.warn('Web Audio warning:', e);
    }
  },

  // Sad descending chime for game ending or losing
  gameOver: (enabled: boolean) => {
    if (!enabled) return;
    try {
      const ctx = getAudioContext();
      
      const playNote = (freq: number, delay: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
        
        gain.gain.setValueAtTime(0.0, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + duration);
      };

      // Play a retro game-over chord sequence
      playNote(392.00, 0, 0.2);      // G4
      playNote(349.23, 0.15, 0.2);   // F4
      playNote(311.13, 0.3, 0.2);    // Eb4
      playNote(261.63, 0.45, 0.5);   // C4
    } catch (e) {
      console.warn('Web Audio warning:', e);
    }
  },

  // Ascending sweet game start sound
  gameStart: (enabled: boolean) => {
    if (!enabled) return;
    try {
      const ctx = getAudioContext();
      const now = ctx.currentTime;
      
      const playChime = (freq: number, delay: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + delay);
        gain.gain.setValueAtTime(0.08, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + 0.3);
      };

      playChime(440, 0);     // A4
      playChime(554, 0.08);  // C#5
      playChime(659, 0.16);  // E5
      playChime(880, 0.24);  // A5
    } catch (e) {
      console.warn('Web Audio warning:', e);
    }
  }
};
