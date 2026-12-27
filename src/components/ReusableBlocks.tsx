import React, { useState } from 'react';
import {
  ArrowUp,
  BadgeCheck,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  HelpCircle,
  Lightbulb,
  Play,
  XCircle,
} from 'lucide-react';
import type {
  KnowledgeCheck,
  OfficialDocResource,
  PromptComparison,
  PromptTemplate,
  TroubleshootingQA,
  VideoResource,
} from '../types/course';
import { ToolLogo } from './ToolLogos';

export const ImageWithFallback: React.FC<{
  src?: string;
  alt: string;
  className?: string;
}> = ({ src, alt, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-[#121722] text-slate-400 text-xs font-mono px-4 text-center ${className}`}
      >
        {alt}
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
};

export const CopyablePromptCard: React.FC<{ template: PromptTemplate }> = ({ template }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(template.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-xl border border-white/10 bg-[#0D1119] overflow-hidden">
      <div className="px-4 py-3 border-b border-white/10 bg-[#0A0D14] flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D9AE5F]">{template.tool}</p>
          <h5 className="font-display text-sm font-semibold text-white mt-0.5">{template.title}</h5>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.04] text-xs font-medium text-slate-200 hover:border-[#D9AE5F]/60 hover:text-white transition-colors cursor-pointer shrink-0"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy Prompt'}
        </button>
      </div>
      <div className="p-4 space-y-2.5">
        {template.useCase && <p className="text-xs text-slate-400">{template.useCase}</p>}
        <pre className="editorial-code-inset whitespace-pre-wrap font-mono text-xs text-slate-200 bg-[#07090D] border border-white/10 rounded-lg p-3.5 leading-relaxed">
          {template.prompt}
        </pre>
      </div>
    </div>
  );
};

export const PromptComparisonCard: React.FC<{ comparison: PromptComparison }> = ({ comparison }) => {
  const [view, setView] = useState<'both' | 'weak' | 'strong'>('both');
  const [copied, setCopied] = useState(false);

  const handleCopyStrong = async () => {
    try {
      await navigator.clipboard.writeText(comparison.strongPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0D1119] overflow-hidden">
      <div className="px-5 py-4 border-b border-white/10 bg-[#0A0D14] flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9AE5F]">
            Before &amp; After · Prompt Engineering Breakdown
          </p>
          <h4 className="font-display text-base font-semibold text-white mt-0.5">{comparison.title}</h4>
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-white/10 bg-[#141A26] p-1">
            {(['both', 'weak', 'strong'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setView(tab)}
                className={`px-2.5 py-1 rounded text-xs font-medium capitalize cursor-pointer transition-colors ${
                  view === tab ? 'bg-[#D9AE5F] text-[#07090D]' : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab === 'both' ? 'Side by Side' : tab}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleCopyStrong}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.04] text-xs font-medium text-slate-200 hover:border-[#D9AE5F]/60 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy Strong'}
          </button>
        </div>
      </div>

      <div className={`grid grid-cols-1 ${view === 'both' ? 'lg:grid-cols-2' : ''} divide-y lg:divide-y-0 lg:divide-x divide-white/10`}>
        {(view === 'both' || view === 'weak') && (
          <div className="p-5 space-y-3 bg-rose-950/[0.12]">
            <div className="flex items-center gap-2 text-rose-300 font-mono text-xs uppercase tracking-wider">
              <XCircle className="w-4 h-4 shrink-0" />
              Weak Beginner Prompt
            </div>
            <p className="editorial-prompt-inset font-mono text-xs text-rose-100/90 bg-[#07090D] border border-rose-400/20 rounded-lg p-3.5 leading-relaxed">
              &ldquo;{comparison.weakPrompt}&rdquo;
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              <span className="font-semibold text-rose-300">What AI gives back: </span>
              {comparison.weakOutcome}
            </p>
          </div>
        )}

        {(view === 'both' || view === 'strong') && (
          <div className="p-5 space-y-3 bg-emerald-950/[0.12]">
            <div className="flex items-center gap-2 text-emerald-300 font-mono text-xs uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Directed Masterclass Prompt
            </div>
            <p className="editorial-prompt-inset font-mono text-xs text-emerald-100/95 bg-[#07090D] border border-emerald-400/25 rounded-lg p-3.5 leading-relaxed">
              &ldquo;{comparison.strongPrompt}&rdquo;
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              <span className="font-semibold text-emerald-300">What AI gives back: </span>
              {comparison.strongOutcome}
            </p>
          </div>
        )}
      </div>

      <div className="px-5 py-3.5 border-t border-white/10 bg-[#0A0D14] flex items-start gap-2.5">
        <Lightbulb className="w-4 h-4 text-[#D9AE5F] shrink-0 mt-0.5" />
        <p className="text-xs text-slate-300 leading-relaxed">
          <span className="font-semibold text-white">Why this works: </span>
          {comparison.whyItWorks}
        </p>
      </div>
    </div>
  );
};

export const TroubleshootingQACard: React.FC<{ qa: TroubleshootingQA }> = ({ qa }) => {
  const [votes, setVotes] = useState(qa.votes);
  const [upvoted, setUpvoted] = useState(false);

  const toggleVote = () => {
    setUpvoted((prev) => {
      setVotes((v) => (prev ? v - 1 : v + 1));
      return !prev;
    });
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0D1119] overflow-hidden">
      <div className="p-5 flex gap-4">
        <div className="flex flex-col items-center shrink-0 pt-0.5">
          <button
            type="button"
            onClick={toggleVote}
            aria-label="Upvote helpful troubleshooting Q&A"
            className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
              upvoted
                ? 'border-[#D9AE5F] bg-[#D9AE5F]/15 text-[#E8C276]'
                : 'border-white/10 bg-[#141A26] text-slate-400 hover:text-white'
            }`}
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <span className="font-mono text-xs tabular-nums text-slate-300 mt-1.5">{votes}</span>
          <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-2" />
        </div>

        <div className="min-w-0 flex-1 space-y-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
              Real-World Troubleshooting Q&amp;A · Asked by {qa.askerRole}
            </p>
            <h5 className="font-display text-base font-semibold text-white mt-1 leading-snug">{qa.question}</h5>
            <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">{qa.context}</p>
          </div>

          {qa.errorSnippet && (
            <pre className="editorial-code-inset rounded-lg border border-rose-400/25 bg-[#07090D] p-3.5 font-mono text-xs text-rose-300 overflow-x-auto leading-relaxed">
              {qa.errorSnippet}
            </pre>
          )}

          <div className="text-[11px] font-mono text-slate-400 flex flex-wrap gap-x-3 gap-y-1">
            {qa.tags.map((tag) => (
              <span key={tag}>#{tag}</span>
            ))}
          </div>

          <div className="rounded-xl border border-emerald-400/20 bg-emerald-950/20 p-4 space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Accepted Plain-English Solution
            </p>
            <p className="text-sm text-slate-200 leading-relaxed">{qa.acceptedAnswer}</p>
            {qa.fixSteps.length > 0 && (
              <ol className="space-y-1.5 pt-1 text-xs text-slate-300">
                {qa.fixSteps.map((step, i) => (
                  <li key={step} className="flex items-start gap-2">
                    <span className="font-mono text-[#E8C276] tabular-nums shrink-0">{i + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const OfficialDocsStrip: React.FC<{ docs: OfficialDocResource[] }> = ({ docs }) => {
  if (!docs || docs.length === 0) return null;

  return (
    <div className="space-y-3">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9AE5F]">
          Official Tooling &amp; Verified Documentation
        </p>
        <p className="text-xs text-slate-400 mt-0.5">
          Bookmark the exact official references professionals consult when verifying AI output.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {docs.map((doc) => (
          <a
            key={doc.url}
            href={doc.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-white/10 bg-[#0D1119] hover:border-[#D9AE5F]/50 p-4 flex items-start gap-3.5 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg border border-white/10 bg-[#141A26] text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
              <ToolLogo logoKey={doc.logoKey} className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[11px] text-[#E8C276]">{doc.tool}</p>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#E8C276] shrink-0" />
              </div>
              <p className="font-display text-sm font-semibold text-white mt-0.5 group-hover:text-[#E8C276] transition-colors">
                {doc.title}
              </p>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">{doc.description}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export const YouTubeResourceCard: React.FC<{ video: VideoResource }> = ({ video }) => {
  const [embedOpen, setEmbedOpen] = useState(false);
  const thumbUrl = `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`;

  return (
    <div className="rounded-xl border border-white/10 bg-[#0D1119] overflow-hidden flex flex-col">
      <div className="relative aspect-video bg-[#07090D]">
        {embedOpen ? (
          <iframe
            src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setEmbedOpen(true)}
            className="group relative w-full h-full block cursor-pointer"
          >
            <ImageWithFallback src={thumbUrl} alt={video.title} className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07090D]/80 via-[#07090D]/20 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="w-12 h-12 rounded-full bg-[#D9AE5F] text-[#07090D] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                <Play className="w-5 h-5 fill-current ml-0.5" />
              </span>
            </div>
          </button>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
            <span className="text-slate-400 truncate">{video.creator}</span>
            <span className="inline-flex items-center gap-1 text-emerald-400 shrink-0">
              <BadgeCheck className="w-3.5 h-3.5" />
              Verified
            </span>
          </div>
          <h5 className="font-display text-sm font-semibold text-white mt-1 leading-snug">{video.title}</h5>
          <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{video.whatYouWillLearn}</p>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <button
            type="button"
            onClick={() => setEmbedOpen((v) => !v)}
            className="text-xs font-medium text-[#E8C276] hover:underline cursor-pointer"
          >
            {embedOpen ? 'Hide Player' : 'Watch Here'}
          </button>
          <a
            href={video.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
          >
            Open YouTube
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};

export const KnowledgeCheckCard: React.FC<{ check: KnowledgeCheck }> = ({ check }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;
  const isCorrect = selected === check.correctIndex;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0D1119] p-5 space-y-4">
      <div className="flex items-start gap-2.5">
        <HelpCircle className="w-5 h-5 text-[#D9AE5F] shrink-0 mt-0.5" />
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9AE5F]">Knowledge Check</p>
          <h5 className="font-display text-base font-semibold text-white mt-0.5">{check.question}</h5>
        </div>
      </div>

      <div className="space-y-2">
        {check.options.map((opt, idx) => {
          let cls = 'border-white/10 bg-[#121722] text-slate-200 hover:border-white/25';
          if (answered) {
            if (idx === check.correctIndex) {
              cls = 'border-emerald-400/50 bg-emerald-500/15 text-emerald-100';
            } else if (idx === selected) {
              cls = 'border-rose-400/50 bg-rose-500/15 text-rose-100';
            } else {
              cls = 'border-white/5 bg-[#0A0D14] text-slate-500';
            }
          }
          return (
            <button
              key={opt}
              type="button"
              onClick={() => setSelected(idx)}
              className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors cursor-pointer ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {answered && (
        <div
          className={`rounded-xl border p-3.5 text-sm ${
            isCorrect
              ? 'border-emerald-400/30 bg-emerald-950/25 text-emerald-200'
              : 'border-amber-400/30 bg-amber-950/25 text-amber-100'
          }`}
        >
          <span className="font-semibold mr-1.5">{isCorrect ? 'Spot on:' : 'Not quite:'}</span>
          {check.explanation}
        </div>
      )}
    </div>
  );
};
