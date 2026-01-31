'use client';

import { CheckCircle2, XCircle, AlertCircle, Lightbulb } from 'lucide-react';

interface FeedbackProps {
  userTranscript: string;
  expectedText: string;
  feedback: string | null;
  similarity?: number;
  onRetry?: () => void;
  onContinue?: () => void;
}

function calculateSimilarity(str1: string, str2: string): number {
  const normalize = (s: string) => s.toLowerCase().trim().replace(/[^\w\s]/g, '');
  const s1 = normalize(str1);
  const s2 = normalize(str2);

  if (s1 === s2) return 1;
  if (s1.length === 0 || s2.length === 0) return 0;

  const longer = s1.length > s2.length ? s1 : s2;
  const shorter = s1.length > s2.length ? s2 : s1;

  if (longer.length === 0) return 1;

  const costs: number[] = [];
  for (let i = 0; i <= longer.length; i++) {
    let lastValue = i;
    for (let j = 0; j <= shorter.length; j++) {
      if (i === 0) {
        costs[j] = j;
      } else if (j > 0) {
        let newValue = costs[j - 1];
        if (longer.charAt(i - 1) !== shorter.charAt(j - 1)) {
          newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
        }
        costs[j - 1] = lastValue;
        lastValue = newValue;
      }
    }
    if (i > 0) costs[shorter.length] = lastValue;
  }

  const maxLength = longer.length;
  const levenshteinDistance = costs[shorter.length];
  return (maxLength - levenshteinDistance) / maxLength;
}

export default function Feedback({
  userTranscript,
  expectedText,
  feedback,
  similarity: externalSimilarity,
  onRetry,
  onContinue,
}: FeedbackProps) {
  const similarity = externalSimilarity ?? calculateSimilarity(userTranscript, expectedText);

  const getFeedbackLevel = () => {
    if (similarity >= 0.8) return 'excellent';
    if (similarity >= 0.6) return 'good';
    if (similarity >= 0.4) return 'fair';
    return 'needs-improvement';
  };

  const level = getFeedbackLevel();

  const levelConfig = {
    excellent: {
      icon: <CheckCircle2 size={24} />,
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      textColor: 'text-green-800',
      title: 'Excellent!',
      description: 'You spoke very clearly.',
    },
    good: {
      icon: <CheckCircle2 size={24} />,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-800',
      title: 'Good job!',
      description: 'You did well, with minor differences.',
    },
    fair: {
      icon: <AlertCircle size={24} />,
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      textColor: 'text-yellow-800',
      title: 'Not bad!',
      description: 'Keep practicing to improve your pronunciation.',
    },
    'needs-improvement': {
      icon: <XCircle size={24} />,
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      textColor: 'text-orange-800',
      title: 'Keep trying!',
      description: 'Listen to the example and try again.',
    },
  };

  const config = levelConfig[level];

  return (
    <div className={`rounded-lg border-2 p-6 ${config.bgColor} ${config.borderColor}`}>
      {/* Header with icon and title */}
      <div className="flex items-center gap-3 mb-4">
        <div className={`${config.textColor}`}>{config.icon}</div>
        <div>
          <h3 className={`font-semibold text-lg ${config.textColor}`}>{config.title}</h3>
          <p className="text-sm text-gray-600">{config.description}</p>
        </div>
      </div>

      {/* Comparison */}
      <div className="space-y-3 mb-4">
        <div>
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
            You said:
          </div>
          <div className="bg-white rounded-lg p-3 border border-gray-200">
            <p className="text-gray-900">{userTranscript || <em className="text-gray-400">Nothing recorded</em>}</p>
          </div>
        </div>

        <div>
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
            Expected:
          </div>
          <div className="bg-white rounded-lg p-3 border border-gray-200">
            <p className="text-gray-900">{expectedText}</p>
          </div>
        </div>
      </div>

      {/* Custom feedback */}
      {feedback && (
        <div className="mb-4">
          <div className="flex items-start gap-2 bg-blue-50 rounded-lg p-3 border border-blue-200">
            <Lightbulb size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-blue-800 mb-1">Tip</div>
              <p className="text-sm text-blue-700">{feedback}</p>
            </div>
          </div>
        </div>
      )}

      {/* Similarity score */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm mb-1">
          <span className="text-gray-600">Match score</span>
          <span className={`font-semibold ${config.textColor}`}>{Math.round(similarity * 100)}%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              level === 'excellent'
                ? 'bg-green-500'
                : level === 'good'
                  ? 'bg-blue-500'
                  : level === 'fair'
                    ? 'bg-yellow-500'
                    : 'bg-orange-500'
            }`}
            style={{ width: `${similarity * 100}%` }}
          />
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3">
        {onRetry && (
          <button
            onClick={onRetry}
            className="flex-1 px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-colors font-medium"
          >
            Try Again
          </button>
        )}
        {onContinue && (
          <button
            onClick={onContinue}
            className={`flex-1 px-4 py-2 rounded-lg text-white font-medium transition-colors ${
              level === 'needs-improvement'
                ? 'bg-gray-400 hover:bg-gray-500'
                : 'bg-primary-500 hover:bg-primary-600'
            }`}
          >
            Continue
          </button>
        )}
      </div>
    </div>
  );
}

export { calculateSimilarity };
