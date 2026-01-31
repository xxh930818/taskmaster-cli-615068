// Type declarations for Web Speech API
export interface SpeechRecognitionEvent {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

export interface SpeechRecognitionResult {
  isFinal: boolean;
  [index: number]: SpeechRecognitionAlternative;
}

export interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

export interface SpeechRecognitionResultList {
  length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

export type SpeechRecognitionResultCallback = (transcript: string, isFinal: boolean) => void;
export type SpeechRecognitionErrorCallback = (error: string) => void;

export class SpeechRecognizer {
  private recognition: any;
  private isSupported: boolean;
  private onResultCallback: SpeechRecognitionResultCallback | null = null;
  private onErrorCallback: SpeechRecognitionErrorCallback | null = null;
  private isListening: boolean = false;

  constructor() {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    this.isSupported = !!SpeechRecognition;

    if (this.isSupported) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';

      this.recognition.onresult = (event: SpeechRecognitionEvent) => {
        const result = event.results[event.resultIndex];
        const transcript = result[0].transcript;

        if (this.onResultCallback) {
          this.onResultCallback(transcript, result.isFinal);
        }
      };

      this.recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);

        if (event.error === 'no-speech' && this.isListening) {
          // Restart recognition if we're supposed to be listening
          try {
            this.recognition.start();
          } catch (e) {
            // Already started
          }
          return;
        }

        if (this.onErrorCallback) {
          const errorMessage = this.getErrorMessage(event.error);
          this.onErrorCallback(errorMessage);
        }
      };

      this.recognition.onend = () => {
        // Auto-restart if we're supposed to be listening
        if (this.isListening) {
          try {
            this.recognition.start();
          } catch (e) {
            // Already started or error
          }
        }
      };
    }
  }

  private getErrorMessage(error: string): string {
    const errorMessages: Record<string, string> = {
      'no-speech': 'No speech detected. Please try again.',
      'audio-capture': 'No microphone found. Please check your microphone.',
      'not-allowed': 'Microphone permission denied. Please allow microphone access.',
      'network': 'Network error. Please check your connection.',
      'aborted': 'Speech recognition was aborted.',
      'language-not-supported': 'Language not supported.',
    };
    return errorMessages[error] || `An error occurred: ${error}`;
  }

  isAvailable(): boolean {
    return this.isSupported;
  }

  start(): void {
    if (!this.isSupported) {
      throw new Error('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
    }

    if (this.isListening) {
      return;
    }

    try {
      this.recognition.start();
      this.isListening = true;
    } catch (error) {
      console.error('Failed to start speech recognition:', error);
      throw error;
    }
  }

  stop(): void {
    if (!this.isSupported || !this.isListening) {
      return;
    }

    try {
      this.isListening = false;
      this.recognition.stop();
    } catch (error) {
      console.error('Failed to stop speech recognition:', error);
    }
  }

  onResult(callback: SpeechRecognitionResultCallback): void {
    this.onResultCallback = callback;
  }

  onError(callback: SpeechRecognitionErrorCallback): void {
    this.onErrorCallback = callback;
  }

  setLanguage(lang: string): void {
    if (this.recognition) {
      this.recognition.lang = lang;
    }
  }
}

export class SpeechSynthesizer {
  private synthesis: any;
  private voices: any[] = [];
  private isSupported: boolean;

  constructor() {
    this.synthesis = (window as any).speechSynthesis;
    this.isSupported = !!this.synthesis;

    if (this.isSupported) {
      // Load voices
      this.loadVoices();

      // Chrome loads voices asynchronously
      if (this.synthesis.onvoiceschanged !== undefined) {
        this.synthesis.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  private loadVoices(): void {
    this.voices = this.synthesis.getVoices();
  }

  isAvailable(): boolean {
    return this.isSupported;
  }

  getVoices(): any[] {
    return this.voices;
  }

  getEnglishVoice(): any {
    const englishVoice = this.voices.find(
      (voice: any) => voice.lang.startsWith('en') && voice.localService
    );
    return englishVoice || this.voices.find((voice: any) => voice.lang.startsWith('en')) || null;
  }

  speak(text: string, lang: string = 'en-US'): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.isSupported) {
        reject(new Error('Speech synthesis is not supported in this browser.'));
        return;
      }

      // Cancel any ongoing speech
      this.synthesis.cancel();

      const SpeechSynthesisUtterance = (window as any).SpeechSynthesisUtterance;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = 0.9;
      utterance.pitch = 1;

      // Use an English voice if available
      const englishVoice = this.getEnglishVoice();
      if (englishVoice) {
        utterance.voice = englishVoice;
      }

      utterance.onend = () => {
        resolve();
      };

      utterance.onerror = (event: any) => {
        reject(new Error(`Speech synthesis error: ${event.error}`));
      };

      this.synthesis.speak(utterance);
    });
  }

  stop(): void {
    if (this.isSupported) {
      this.synthesis.cancel();
    }
  }

  pause(): void {
    if (this.isSupported) {
      this.synthesis.pause();
    }
  }

  resume(): void {
    if (this.isSupported) {
      this.synthesis.resume();
    }
  }
}
