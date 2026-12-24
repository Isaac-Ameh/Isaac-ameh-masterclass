import { useState } from 'react';
import { Check, CheckCircle2, Copy, ExternalLink, HelpCircle, PlayCircle, XCircle } from 'lucide-react';
import type { KnowledgeCheck, PromptTemplate, VideoResource } from '../types/course';

export function formatNaira(amount: number): string {
  return `₦${Math.round(amount).toLocaleString('en-NG')}`;
}

export function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50/60 border border-slate-200 ${className}`}
      >
        <div className="w-10 h-10 rounded-lg border border-slate-300/80 bg-white flex items-center justify-center mb-3 text-[#1D4ED8] font-display font-semibold text-sm">
          BA
        </div>
        <p className="text-sm font-semibold text-slate-800">{fallbackTitle}</p>
        {fallbackSubtitle && <p className="text-xs text-slate-500 mt-1 max-w-xs">{fallbackSubtitle}</p>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function CopyablePromptCard({ prompt }: { prompt: PromptTemplate }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs text-slate-500">
            {prompt.tool} <span aria-hidden="true">·</span> Copyable AI Prompt Template
          </p>
          <h4 className="text-sm font-semibold text-slate-900 mt-0.5">{prompt.title}</h4>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#047857]" />
              <span className="text-[#047857]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Prompt</span>
            </>
          )}
        </button>
      </div>
      <div className="p-5 space-y-3">
        {prompt.useCase && <p className="text-xs text-slate-600">{prompt.useCase}</p>}
        <pre className="p-4 rounded-lg bg-[#0F172A] text-slate-100 font-mono text-xs leading-relaxed whitespace-pre-wrap overflow-x-auto">
          {prompt.prompt}
        </pre>
      </div>
    </div>
  );
}

export function YouTubeResourceCard({ video }: { video: VideoResource }) {
  const [thumbFailed, setThumbFailed] = useState(false);
  const safeHref = isSafeExternalUrl(video.youtubeUrl) ? video.youtubeUrl : '#';
  const thumbUrl = video.videoId ? `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg` : '';

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col sm:flex-row">
      <div className="sm:w-56 shrink-0 bg-slate-100 relative aspect-video sm:aspect-auto">
        {thumbUrl && !thumbFailed ? (
          <img
            src={thumbUrl}
            alt={video.title}
            referrerPolicy="no-referrer"
            onError={() => setThumbFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full min-h-[130px] flex flex-col items-center justify-center bg-slate-900 text-slate-200 p-4 text-center">
            <PlayCircle className="w-8 h-8 text-white/80 mb-2" />
            <span className="text-xs font-medium text-slate-300">{video.creator}</span>
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <p className="text-xs text-slate-500">
            Recommended YouTube Resource <span aria-hidden="true">·</span> {video.creator}
          </p>
          <h4 className="text-base font-semibold text-slate-900 mt-1">{video.title}</h4>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{video.whatYouWillLearn}</p>
        </div>
        <div>
          <a
            href={safeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <span>Watch on YouTube</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function KnowledgeCheckCard({ check }: { check: KnowledgeCheck }) {
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;
  const isCorrect = selected === check.correctIndex;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
      <div className="flex items-start gap-2.5">
        <HelpCircle className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-medium text-slate-500">Knowledge Check</p>
          <h4 className="text-base font-semibold text-slate-900 mt-0.5">{check.question}</h4>
        </div>
      </div>

      <div className="space-y-2">
        {check.options.map((opt, idx) => {
          const isPicked = selected === idx;
          const showCorrect = answered && idx === check.correctIndex;
          const showWrong = answered && isPicked && idx !== check.correctIndex;

          return (
            <button
              key={opt}
              type="button"
              onClick={() => setSelected(idx)}
              className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                showCorrect
                  ? 'border-[#047857] bg-[#ECFDF5] text-slate-900 font-medium'
                  : showWrong
                    ? 'border-[#BE123C] bg-[#FFF1F2] text-slate-900'
                    : isPicked
                      ? 'border-[#1D4ED8] bg-[#EFF6FF] text-slate-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>{opt}</span>
              {showCorrect && <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0" />}
              {showWrong && <XCircle className="w-4 h-4 text-[#BE123C] shrink-0" />}
            </button>
          );
        })}
      </div>

      {answered && (
        <div
          className={`p-4 rounded-lg border text-sm ${
            isCorrect
              ? 'border-[#047857]/30 bg-[#ECFDF5]/60 text-slate-800'
              : 'border-[#B45309]/30 bg-[#FFFBEB] text-slate-800'
          }`}
        >
          <p className="font-semibold mb-1">{isCorrect ? 'Correct understanding' : 'Not quite — review this distinction'}</p>
          <p className="text-slate-700 leading-relaxed">{check.explanation}</p>
        </div>
      )}
    </div>
  );
}
