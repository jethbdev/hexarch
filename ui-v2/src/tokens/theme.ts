/**
 * Centralized Design System Tokens
 * Aspirant Dynamic Layout + Palworld Futuristic Structure Palette
 */

export const THEME_TOKENS = {
  colors: {
    // Base Silver / White Surfaces
    baseSilver: '#E8ECF0',
    baseSilverLight: '#F4F7FA',
    baseSilverMuted: '#D5DFE8',
    baseSilverDark: '#BAC9D6',
    surfaceGloss: 'rgba(255, 255, 255, 0.7)',
    surfaceBackdrop: 'rgba(232, 236, 240, 0.92)',

    // Structural Navy-Blue Framing
    navyDeep: '#0D141F',
    navyBase: '#1A2332',
    navyLight: '#243248',
    navyStructural: '#131B27',
    navyBorder: '#2B3B52',
    navyOverlay: 'rgba(19, 27, 39, 0.85)',
    navyTranslucent: 'rgba(26, 35, 50, 0.65)',

    // Cyan-Teal Accent & Glow (THE ONLY ACCENT)
    cyanGlow: '#4DD9FF',
    cyanBright: '#00F0FF',
    cyanMuted: '#38BDF8',
    cyanDark: '#0284C7',
    cyanSubtle: 'rgba(77, 217, 255, 0.15)',
    cyanBorder: 'rgba(77, 217, 255, 0.55)',
    cyanEdgeGlow: '0 0 15px rgba(77, 217, 255, 0.45)',

    // Neutral Text Tokens
    textNavy: '#1A2332',
    textNavyMuted: '#475569',
    textWhite: '#FFFFFF',
    textSilver: '#E2E8F0',
    textCyan: '#4DD9FF',
  },

  clipPaths: {
    chamferSm: 'polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px)',
    chamferMd: 'polygon(16px 0%, calc(100% - 16px) 0%, 100% 16px, 100% calc(100% - 16px), calc(100% - 16px) 100%, 16px 100%, 0% calc(100% - 16px), 0% 16px)',
    chamferLg: 'polygon(24px 0%, calc(100% - 24px) 0%, 100% 24px, 100% calc(100% - 24px), calc(100% - 24px) 100%, 24px 100%, 0% calc(100% - 24px), 0% 24px)',
    diagonalTopRight: 'polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%)',
    diagonalBottomLeft: 'polygon(0 0, 100% 0, 100% 100%, 28px 100%, 0 calc(100% - 28px))',
    diagonalDual: 'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))',
    skewCta: 'polygon(16px 0%, 100% 0%, calc(100% - 16px) 100%, 0% 100%)',
    ribbonBanner: 'polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%)',
    badgeDiamond: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
  },

  shadows: {
    softPanel: '0 12px 32px -4px rgba(13, 20, 31, 0.25), 0 4px 12px -2px rgba(13, 20, 31, 0.15)',
    chunkyBorder: '0 0 0 2px #1A2332, 0 8px 24px rgba(19, 27, 39, 0.3)',
    cyanGlow: '0 0 20px rgba(77, 217, 255, 0.45)',
    cyanGlowIntense: '0 0 35px rgba(77, 217, 255, 0.75)',
    innerGloss: 'inset 0 1px 0 rgba(255, 255, 255, 0.8), inset 0 -2px 4px rgba(26, 35, 50, 0.08)',
  },

  fonts: {
    display: "'Chakra Petch', 'Rajdhani', sans-serif",
    tech: "'Rajdhani', sans-serif",
    body: "'Plus Jakarta Sans', sans-serif",
  },
} as const;

/**
 * Web Audio API Sci-Fi Sound Synthesizer
 * Crisp haptic-like UI audio feedback for Mobile HUD interactions
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public playHover() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1320, this.ctx.currentTime + 0.04);
      
      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start();
      osc.stop(this.ctx.currentTime + 0.04);
    } catch {
      // Ignore audio context errors
    }
  }

  public playClick() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain萃 = this.ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(600, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1400, this.ctx.currentTime + 0.07);
      
      gain萃.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain萃.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
      
      osc.connect(gain萃);
      gain萃.connect(this.ctx.destination);
      
      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch {
      // Ignore
    }
  }

  public playCta() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const osc1進 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc1進.type = 'sawtooth';
      osc2.type = 'sine';
      
      osc1進.frequency.setValueAtTime(440, this.ctx.currentTime);
      osc1進.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.15);
      
      osc2.frequency.setValueAtTime(880, this.ctx.currentTime);
      osc2.frequency.exponentialRampToValueAtTime(1760, this.ctx.currentTime + 0.15);
      
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.2);
      
      osc1進.connect(gain);
      osc2.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc1進.start();
      osc2.start();
      osc1進.stop(this.ctx.currentTime + 0.2);
      osc2.stop(this.ctx.currentTime + 0.2);
    } catch {
      // Ignore
    }
  }

  public playPurchase() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, i) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const startTime = this.ctx.currentTime + i * 0.06;
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);
        gain.gain.setValueAtTime(0.1, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.15);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start(startTime);
        osc.stop(startTime + 0.16);
      });
    } catch {
      // Ignore
    }
  }
}

export const soundEngine = new SoundEngine();
