// Web Audio API Synthesizer for tactile Duolingo sound effects (zero external audio files needed)

export function playTone(freq: number, type: OscillatorType = 'sine', duration: number = 0.12, volume: number = 0.18): void {
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const audioCtx = new AudioContextClass();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {
    // Ignore audio errors if blocked by browser policy before interaction
  }
}

export function playMascotGreeting(): void {
  playTone(523.25, 'triangle', 0.15); // C5
  setTimeout(() => playTone(659.25, 'triangle', 0.18), 110); // E5
  setTimeout(() => playTone(783.99, 'triangle', 0.25), 220); // G5
}

export function playSuccessChime(): void {
  playTone(523.25, 'sine', 0.1);
  setTimeout(() => playTone(659.25, 'sine', 0.15), 100);
  setTimeout(() => playTone(783.99, 'sine', 0.2), 200);
  setTimeout(() => playTone(1046.5, 'sine', 0.35), 320); // C6
}

// Duolingo correct answer ding: cheerful double high chime (F5 -> C6)
export function playCorrectTone(): void {
  playTone(698.46, 'sine', 0.12, 0.22);
  setTimeout(() => playTone(1046.5, 'triangle', 0.25, 0.25), 110);
}

// Duolingo wrong answer bonk: low gentle buzz
export function playIncorrectTone(): void {
  playTone(260, 'sawtooth', 0.18, 0.2);
  setTimeout(() => playTone(210, 'sawtooth', 0.24, 0.18), 120);
}

// Duolingo lesson complete fanfare: triumphant brass sequence
export function playLessonCompleteFanfare(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5]; // C5, E5, G5, C6, E6
  notes.forEach((freq, idx) => {
    setTimeout(() => playTone(freq, 'triangle', 0.25, 0.25), idx * 110);
  });
}

export function playButtonPressTone(): void {
  playTone(460, 'sine', 0.08, 0.15);
}

export function playSelectTone(): void {
  playTone(580, 'triangle', 0.09, 0.16);
}

export function speakText(text: string): void {
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.15; // friendly, energetic kid mascot pitch
      window.speechSynthesis.speak(utterance);
    } catch {
      // Fallback to chime if speech synthesis is disabled
      playMascotGreeting();
    }
  } else {
    playMascotGreeting();
  }
}
