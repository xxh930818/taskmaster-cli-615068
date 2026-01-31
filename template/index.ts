export interface Dialogue {
  role: 'assistant' | 'user';
  text: string;
  translation?: string;
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  dialogues: Dialogue[];
  tips: string[];
}

export interface PracticeState {
  currentScenario: Scenario | null;
  currentIndex: number;
  isRecording: boolean;
  userTranscript: string;
  feedback: string | null;
  isCompleted: boolean;
}
