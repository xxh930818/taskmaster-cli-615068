'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { Mic, MicOff, Loader2 } from 'lucide-react';
import { SpeechRecognizer } from '@/lib/speech';

interface VoiceRecorderProps {
  onTranscript: (text: string) => void;
  onError?: (error: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export default function VoiceRecorder({
  onTranscript,
  onError,
  disabled = false,
  placeholder = 'Tap the microphone and speak...',
}: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(true);
  const [isInitializing, setIsInitializing] = useState(false);
  const recognizerRef = useRef<SpeechRecognizer | null>(null);
  const finalTranscriptRef = useRef('');

  // Initialize recognizer
  useEffect(() => {
    try {
      const recognizer = new SpeechRecognizer();
      if (!recognizer.isAvailable()) {
        setIsSupported(false);
        if (onError) {
          onError('Speech recognition is not supported. Please use Chrome or Edge.');
        }
        return;
      }
      recognizerRef.current = recognizer;

      recognizer.onResult((text, isFinal) => {
        if (isFinal) {
          finalTranscriptRef.current = text;
          setTranscript(text);
          onTranscript(text);
        } else {
          setTranscript(text);
        }
      });

      recognizer.onError((error) => {
        console.error('Speech recognition error:', error);
        setIsRecording(false);
        if (onError) {
          onError(error);
        }
      });
    } catch (error) {
      console.error('Failed to initialize speech recognizer:', error);
      setIsSupported(false);
      if (onError) {
        onError('Failed to initialize speech recognition.');
      }
    }
  }, [onError, onTranscript]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recognizerRef.current) {
        recognizerRef.current.stop();
      }
    };
  }, []);

  const toggleRecording = useCallback(async () => {
    if (!recognizerRef.current || disabled) {
      return;
    }

    if (isRecording) {
      // Stop recording
      recognizerRef.current.stop();
      setIsRecording(false);
      return;
    }

    // Start recording
    setIsInitializing(true);
    try {
      // Clear previous transcript
      finalTranscriptRef.current = '';
      setTranscript('');
      onTranscript('');

      await new Promise((resolve) => setTimeout(resolve, 100));
      recognizerRef.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Failed to start recording:', error);
      if (onError) {
        onError('Failed to start recording. Please check microphone permissions.');
      }
    } finally {
      setIsInitializing(false);
    }
  }, [isRecording, disabled, onError, onTranscript]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        // Let parent handle the submit
      }
    },
    []
  );

  return (
    <div className="space-y-3">
      {/* Transcript display */}
      <div className="min-h-[100px] p-4 bg-gray-50 rounded-lg border-2 border-gray-200 transition-colors">
        {transcript ? (
          <p className="text-gray-900 text-lg">{transcript}</p>
        ) : (
          <p className="text-gray-400 italic">{placeholder}</p>
        )}
        {isRecording && !transcript && (
          <div className="flex items-center gap-2 text-primary-600 mt-2">
            <div className="flex gap-1">
              <span className="w-1 h-4 bg-primary-500 rounded animate-pulse" />
              <span className="w-1 h-4 bg-primary-500 rounded animate-pulse delay-100" />
              <span className="w-1 h-4 bg-primary-500 rounded animate-pulse delay-200" />
            </div>
            <span className="text-sm">Listening...</span>
          </div>
        )}
      </div>

      {/* Recording button */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={toggleRecording}
          disabled={disabled || !isSupported || isInitializing}
          className={`relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
            isRecording
              ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-200'
              : 'bg-primary-500 hover:bg-primary-600 text-white shadow-lg shadow-primary-200'
          } ${
            disabled || !isSupported || isInitializing
              ? 'opacity-50 cursor-not-allowed'
              : 'hover:scale-105 active:scale-95'
          }`}
          title={isRecording ? 'Stop recording' : 'Start recording'}
        >
          {isInitializing ? (
            <Loader2 size={24} className="animate-spin" />
          ) : isRecording ? (
            <MicOff size={24} />
          ) : (
            <Mic size={24} />
          )}

          {/* Pulse animation when recording */}
          {isRecording && (
            <>
              <span className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-75" />
              <span className="absolute inset-0 rounded-full bg-red-500 animate-pulse opacity-50" />
            </>
          )}
        </button>

        <div className="text-sm text-gray-600">
          {!isSupported ? (
            <span className="text-red-500">Speech recognition not supported</span>
          ) : (
            <span>{isRecording ? 'Tap to stop' : 'Tap to speak'}</span>
          )}
        </div>
      </div>

      {/* Browser support hint */}
      {!isSupported && (
        <div className="text-xs text-center text-gray-500 mt-2 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
          Speech recognition works best in Chrome or Edge browsers. Make sure you allow microphone
          access.
        </div>
      )}
    </div>
  );
}
