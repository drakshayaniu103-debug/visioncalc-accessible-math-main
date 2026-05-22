class VoiceService {
  private synthesis: SpeechSynthesis;
  private enabled: boolean = true;

  constructor() {
    this.synthesis = window.speechSynthesis;
  }

  speak(text: string, priority: 'high' | 'low' = 'low') {
    if (!this.enabled) return;
    
    // Cancel previous speech if high priority
    if (priority === 'high') {
      this.synthesis.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    
    this.synthesis.speak(utterance);
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (!enabled) {
      this.synthesis.cancel();
    }
  }

  isEnabled() {
    return this.enabled;
  }

  cancel() {
    this.synthesis.cancel();
  }
}

export const voiceService = new VoiceService();
