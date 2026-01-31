'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getScenarioById } from '@/lib/scenarios';
import { Scenario, Dialogue, PracticeState } from '@/types';
import DialogueBox from '@/components/DialogueBox';
import VoiceRecorder from '@/components/VoiceRecorder';
import Feedback from '@/components/Feedback';
import { ArrowLeft, ArrowRight, Home, Lightbulb, Volume2 } from 'lucide-react';
import { SpeechSynthesizer } from '@/lib/speech';

export default function PracticePage() {
  const params = useParams();
  const router = useRouter();
  const scenarioId = params.id as string;

  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showTranslation, setShowTranslation] = useState(false);
  const [userTranscript, setUserTranscript] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [synthesizer] = useState(() => new SpeechSynthesizer());

  // Load scenario
  useEffect(() => {
    const loadedScenario = getScenarioById(scenarioId);
    if (!loadedScenario) {
      router.push('/');
      return;
    }
    setScenario(loadedScenario);
  }, [scenarioId, router]);

  // Cleanup
  useEffect(() => {
    return () => {
      synthesizer.stop();
    };
  }, [synthesizer]);

  const currentDialogue = scenario?.dialogues[currentIndex];
  const isUserTurn = currentDialogue?.role === 'user';
  const isLastDialogue = currentIndex === (scenario?.dialogues.length ?? 0) - 1;

  const handleTranscript = useCallback((text: string) => {
    setUserTranscript(text);
  }, []);

  const handleSubmit = useCallback(() => {
    if (userTranscript.trim()) {
      setShowFeedback(true);
    }
  }, [userTranscript]);

  const handleRetry = useCallback(() => {
    setUserTranscript('');
    setShowFeedback(false);
  }, []);

  const handleContinue = useCallback(() => {
    if (!isLastDialogue) {
      setCurrentIndex((prev) => prev + 1);
      setUserTranscript('');
      setShowFeedback(false);
    } else {
      router.push('/');
    }
  }, [isLastDialogue, router]);

  const handlePrevious = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setUserTranscript('');
      setShowFeedback(false);
    }
  }, [currentIndex]);

  const handlePlayAssistant = useCallback(async () => {
    if (currentDialogue?.role === 'assistant' && synthesizer.isAvailable()) {
      await synthesizer.speak(currentDialogue.text);
    }
  }, [currentDialogue, synthesizer]);

  if (!scenario || !currentDialogue) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="text-sm font-medium">Back</span>
            </button>

            <div className="text-center">
              <h1 className="text-lg font-semibold text-gray-900">{scenario.title}</h1>
              <p className="text-xs text-gray-500">
                {currentIndex + 1} of {scenario.dialogues.length}
              </p>
            </div>

            <button
              onClick={() => router.push('/')}
              className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
              title="Back to home"
            >
              <Home size={20} />
            </button>
          </div>

          {/* Progress bar */}
          <div className="mt-4">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary-500 to-primary-600 transition-all duration-300"
                style={{
                  width: `${((currentIndex + 1) / scenario.dialogues.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Tips card */}
        {scenario.tips && scenario.tips.length > 0 && (
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <Lightbulb className="text-amber-600 flex-shrink-0 mt-0.5" size={20} />
              <div>
                <h3 className="font-semibold text-amber-900 mb-1">Tip</h3>
                <p className="text-sm text-amber-800">{scenario.tips[currentIndex % scenario.tips.length]}</p>
              </div>
            </div>
          </div>
        )}

        {/* Dialogue history */}
        <div className="space-y-4 mb-6">
          {scenario.dialogues.slice(0, currentIndex).map((dialogue, idx) => (
            <DialogueBox
              key={idx}
              dialogue={dialogue}
              showTranslation={showTranslation}
            />
          ))}

          {/* Current dialogue */}
          <div className="relative">
            {currentDialogue.role === 'assistant' && !showFeedback && (
              <button
                onClick={handlePlayAssistant}
                className="absolute -top-3 right-4 bg-primary-500 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1 hover:bg-primary-600 transition-colors shadow-md z-10"
              >
                <Volume2 size={14} />
                Play
              </button>
            )}
            <DialogueBox
              dialogue={currentDialogue}
              isActive={true}
              showTranslation={showTranslation}
            />
          </div>
        </div>

        {/* User input section */}
        {isUserTurn && !showFeedback && (
          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {currentDialogue.translation ? 'Your turn (中文: ' + currentDialogue.translation + ')' : 'Your turn'}
            </h2>

            <VoiceRecorder
              onTranscript={handleTranscript}
              placeholder="Speak the response shown above..."
            />

            {userTranscript && (
              <button
                onClick={handleSubmit}
                className="w-full mt-4 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all shadow-md hover:shadow-lg"
              >
                Check Answer
              </button>
            )}
          </div>
        )}

        {/* Feedback section */}
        {showFeedback && isUserTurn && (
          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
            <Feedback
              userTranscript={userTranscript}
              expectedText={currentDialogue.text}
              feedback={null}
              onRetry={handleRetry}
              onContinue={handleContinue}
            />
          </div>
        )}

        {/* Continue button for assistant turns */}
        {currentDialogue.role === 'assistant' && !showFeedback && (
          <div className="flex justify-center gap-4 mt-6">
            {currentIndex > 0 && (
              <button
                onClick={handlePrevious}
                className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
              >
                Previous
              </button>
            )}
            <button
              onClick={handleContinue}
              className="px-8 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
            >
              {isLastDialogue ? 'Finish' : 'Continue'}
              {!isLastDialogue && <ArrowRight size={18} />}
            </button>
          </div>
        )}

        {/* Translation toggle */}
        <div className="flex justify-center mt-6">
          <button
            onClick={() => setShowTranslation(!showTranslation)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              showTranslation
                ? 'bg-primary-100 text-primary-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {showTranslation ? 'Hide' : 'Show'} Translations
          </button>
        </div>
      </main>
    </div>
  );
}
