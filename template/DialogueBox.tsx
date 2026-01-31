'use client';

import { Dialogue } from '@/types';
import { useEffect, useState } from 'react';
import { SpeechSynthesizer } from '@/lib/speech';
import { Volume2, VolumeX } from 'lucide-react';

interface DialogueBoxProps {
  dialogue: Dialogue;
  isActive?: boolean;
  showTranslation?: boolean;
  onPlayComplete?: () => void;
}

export default function DialogueBox({
  dialogue,
  isActive = false,
  showTranslation = false,
  onPlayComplete,
}: DialogueBoxProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [synthesizer] = useState(() => new SpeechSynthesizer());

  useEffect(() => {
    // Stop speech when component unmounts
    return () => {
      synthesizer.stop();
    };
  }, [synthesizer]);

  const handlePlay = async () => {
    if (isPlaying) {
      synthesizer.stop();
      setIsPlaying(false);
      return;
    }

    setIsPlaying(true);
    try {
      await synthesizer.speak(dialogue.text);
      if (onPlayComplete) {
        onPlayComplete();
      }
    } catch (error) {
      console.error('Error playing audio:', error);
    } finally {
      setIsPlaying(false);
    }
  };

  const isAssistant = dialogue.role === 'assistant';
  const bgColor = isAssistant ? 'bg-primary-50 border-primary-200' : 'bg-green-50 border-green-200';
  const textColor = isAssistant ? 'text-gray-800' : 'text-gray-800';
  const avatar = isAssistant ? '🤖' : '👤';

  return (
    <div
      className={`flex gap-3 p-4 rounded-lg border-2 transition-all ${
        isActive ? `${bgColor} shadow-md` : 'bg-gray-50 border-gray-200'
      }`}
    >
      {/* Avatar */}
      <div className="flex-shrink-0">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${
            isAssistant ? 'bg-primary-100' : 'bg-green-100'
          }`}
        >
          {avatar}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <p className={`text-sm font-medium ${textColor} mb-1`}>
              {isAssistant ? 'Assistant' : 'You'}
            </p>
            <p className="text-gray-900 leading-relaxed">{dialogue.text}</p>
            {showTranslation && dialogue.translation && (
              <p className="text-gray-500 text-sm mt-2 italic">{dialogue.translation}</p>
            )}
          </div>

          {/* Play button */}
          <button
            onClick={handlePlay}
            disabled={!synthesizer.isAvailable()}
            className={`flex-shrink-0 p-2 rounded-full transition-all ${
              isPlaying
                ? 'bg-primary-500 text-white'
                : 'bg-white text-gray-600 hover:bg-primary-100 hover:text-primary-600'
            } ${!synthesizer.isAvailable() ? 'opacity-50 cursor-not-allowed' : ''}`}
            title={isPlaying ? 'Stop' : 'Play audio'}
          >
            {isPlaying ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}
