import { Language, LanguageProvider, useLanguage } from './LanguageContext';

let engineAudio: HTMLAudioElement | null = null;
if (typeof window !== 'undefined') {
  engineAudio = new Audio('https://www.soundjay.com/transportation/sounds/car-engine-start-1.mp3');
  engineAudio.preload = 'auto';
  try {
    engineAudio.load();
  } catch (e) {}
}

export function playCarEngineSound() {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    
    const ctx = new AudioContext();

    const playEngine = () => {
      if (engineAudio) {
        engineAudio.volume = 0.6;
        engineAudio.currentTime = 0;
        engineAudio.play().catch(e => console.warn("Audio play failed:", e));
      } else {
        const audio = new Audio('https://www.soundjay.com/transportation/sounds/car-engine-start-1.mp3');
        audio.volume = 0.6;
        audio.play().catch(e => console.warn("Audio play failed:", e));
      }
    };

    const playHonk = () => {
      setTimeout(() => {
        const osc2 = ctx.createOscillator();
        const osc3 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        
        osc2.type = 'square';
        osc3.type = 'sawtooth';
        osc2.frequency.value = 400; 
        osc3.frequency.value = 533; 
        
        gain2.gain.setValueAtTime(0, ctx.currentTime);
        // Beep 1
        gain2.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.02);
        gain2.gain.setValueAtTime(0.2, ctx.currentTime + 0.13);
        gain2.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.15);
        // Beep 2
        gain2.gain.setValueAtTime(0, ctx.currentTime + 0.2);
        gain2.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.22);
        gain2.gain.setValueAtTime(0.2, ctx.currentTime + 0.38);
        gain2.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
        
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 2000;

        osc2.connect(filter);
        osc3.connect(filter);
        filter.connect(gain2);
        gain2.connect(ctx.destination);
        
        osc2.start(ctx.currentTime);
        osc3.start(ctx.currentTime);
        osc2.stop(ctx.currentTime + 0.45);
        osc3.stop(ctx.currentTime + 0.45);
      }, 1200);
    };

    if (ctx.state === 'suspended') {
      ctx.resume().then(() => {
        playEngine();
        playHonk();
      });
    } else {
      playEngine();
      playHonk();
    }

  } catch (e) {
    console.warn("Audio generation failed: ", e);
  }
}
