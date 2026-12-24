import React, { useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Globe,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import type { CertificateRecord } from '../types/course';

interface CertificateShowcaseProps {
  certificate: CertificateRecord;
  onOpenVerifyPage?: (code: string) => void;
  onUpdateRecipientName?: (nextName: string) => Promise<void>;
  compact?: boolean;
}

function formatCertificateDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return iso.slice(0, 10);
  }
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function downloadCertificatePng(cert: CertificateRecord, verifyUrl: string) {
  const width = 2400;
  const height = 1696;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Deep Obsidian Editorial Backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, '#07090D');
  bgGrad.addColorStop(0.5, '#0C1018');
  bgGrad.addColorStop(1, '#07090D');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle warm gold radial aura at top center
  const glow = ctx.createRadialGradient(width / 2, 220, 40, width / 2, 220, 960);
  glow.addColorStop(0, 'rgba(217, 174, 95, 0.14)');
  glow.addColorStop(1, 'rgba(217, 174, 95, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Outer & Inner Architectural Hairline Gold Frames
  ctx.strokeStyle = 'rgba(217, 174, 95, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(56, 56, width - 112, height - 112);

  ctx.strokeStyle = 'rgba(217, 174, 95, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(76, 76, width - 152, height - 152);

  // Corner brass brackets
  ctx.strokeStyle = '#E8C276';
  ctx.lineWidth = 5;
  const corners = [
    [56, 56, 1, 1],
    [width - 56, 56, -1, 1],
    [56, height - 56, 1, -1],
    [width - 56, height - 56, -1, -1],
  ];
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * 48);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * 48, cy);
    ctx.stroke();
  }

  // Brand Emblem Box (IA)
  drawRoundedRect(ctx, width / 2 - 44, 132, 88, 88, 16);
  ctx.fillStyle = '#D9AE5F';
  ctx.fill();
  ctx.fillStyle = '#07090D';
  ctx.font = '700 42px "Bricolage Grotesque", "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('IA', width / 2, 178);

  // Issuer Kicker
  ctx.fillStyle = '#E8C276';
  ctx.font = '600 22px "IBM Plex Mono", monospace';
  ctx.fillText('ISAAC AMEH MASTERCLASS  ·  INDEPENDENT PRACTICAL CURRICULUM', width / 2, 266);

  // Main Certificate Title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 72px "Bricolage Grotesque", "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Certificate of Completion', width / 2, 348);

  // Gold Hairline Rule
  ctx.strokeStyle = 'rgba(217, 174, 95, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 140, 404);
  ctx.lineTo(width / 2 + 140, 404);
  ctx.stroke();

  // Presented To
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('This certifies that', width / 2, 464);

  // Recipient Name
  ctx.fillStyle = '#F3D89B';
  ctx.font = '700 84px "Bricolage Grotesque", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(cert.recipientName, width / 2, 558);

  // Completion Statement
  ctx.fillStyle = '#CBD5E1';
  ctx.font = '400 27px "Plus Jakarta Sans", sans-serif';
  const statement = `has completed all ${cert.totalLessonsCount} masterclass lessons and deployed an independent capstone portfolio under the mentorship of ${cert.instructorName} in Building Professional Websites with AI.`;
  const stmtLines = wrapCanvasText(ctx, statement, 1740);
  stmtLines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, 636 + idx * 40);
  });

  // Two-Column Skills & Projects Panel
  const panelY = 760;
  const panelH = 440;
  const colW = 980;
  const leftX = 160;
  const rightX = width - 160 - colW;

  // Left Panel: Core Competencies Mastered
  drawRoundedRect(ctx, leftX, panelY, colW, panelH, 22);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#D9AE5F';
  ctx.font = '600 20px "IBM Plex Mono", monospace';
  ctx.fillText('COMPETENCIES & STACK LEARNED', leftX + 42, panelY + 54);

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
  cert.skillsLearned.slice(0, 6).forEach((skill, idx) => {
    ctx.fillStyle = '#D9AE5F';
    ctx.fillText('•', leftX + 42, panelY + 114 + idx * 52);
    ctx.fillStyle = '#E2E8F0';
    ctx.fillText(skill, leftX + 72, panelY + 114 + idx * 52);
  });

  // Right Panel: Practical Builds & Portfolio
  drawRoundedRect(ctx, rightX, panelY, colW, panelH, 22);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#D9AE5F';
  ctx.font = '600 20px "IBM Plex Mono", monospace';
  ctx.fillText('GUIDED BUILDS & CAPSTONE PORTFOLIO', rightX + 42, panelY + 54);

  cert.projectsCompleted.slice(0, 5).forEach((proj, idx) => {
    ctx.fillStyle = '#34D399';
    ctx.fillText('✓', rightX + 42, panelY + 114 + idx * 50);
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(proj, rightX + 78, panelY + 114 + idx * 50);
  });

  if (cert.portfolioUrl) {
    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 19px "IBM Plex Mono", monospace';
    const trimmedUrl =
      cert.portfolioUrl.length > 58 ? `${cert.portfolioUrl.slice(0, 55)}...` : cert.portfolioUrl;
    ctx.fillText(`Portfolio: ${trimmedUrl}`, rightX + 42, panelY + 392);
  }

  // Footer Row: Signature | Issued Date | Verification ID
  const footerY = 1350;

  // Left: Instructor Signature
  ctx.textAlign = 'left';
  ctx.fillStyle = '#F3D89B';
  ctx.font = 'italic 600 44px Georgia, serif';
  ctx.fillText(cert.instructorName, 160, footerY);
  ctx.strokeStyle = 'rgba(217, 174, 95, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(160, footerY + 26);
  ctx.lineTo(620, footerY + 26);
  ctx.stroke();
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 20px "IBM Plex Mono", monospace';
  ctx.fillText('LEAD INSTRUCTOR · ISAAC AMEH MASTERCLASS', 160, footerY + 62);

  // Center: Date Issued
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 30px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(formatCertificateDate(cert.issuedAt), width / 2, footerY);
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 20px "IBM Plex Mono", monospace';
  ctx.fillText('DATE OF COMPLETION', width / 2, footerY + 62);

  // Right: Verification Code
  ctx.textAlign = 'right';
  ctx.fillStyle = '#E8C276';
  ctx.font = '700 32px "IBM Plex Mono", monospace';
  ctx.fillText(cert.certificateCode, width - 160, footerY);
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 20px "IBM Plex Mono", monospace';
  ctx.fillText('VERIFICATION ID', width - 160, footerY + 62);

  // Bottom verification URL footnote
  ctx.textAlign = 'center';
  ctx.fillStyle = '#64748B';
  ctx.font = '400 19px "IBM Plex Mono", monospace';
  ctx.fillText(
    `Verify authenticity online at ${verifyUrl}  ·  Non-accredited independent practical masterclass certificate`,
    width / 2,
    1575,
  );

  const link = document.createElement('a');
  link.download = `Isaac-Ameh-Masterclass-Certificate-${cert.certificateCode}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export const CertificateShowcase: React.FC<CertificateShowcaseProps> = ({
  certificate,
  onOpenVerifyPage,
  onUpdateRecipientName,
  compact = false,
}) => {
  const [copied, setCopied] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(certificate.recipientName);
  const [savingName, setSavingName] = useState(false);
  const [nameError, setNameError] = useState<string | null>(null);

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const verifyPath = `/verify/${certificate.certificateCode}`;
  const fullVerifyUrl = `${origin}${verifyPath}`;

  const handleCopyVerifyLink = async () => {
    try {
      await navigator.clipboard.writeText(fullVerifyUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted frame
    }
  };

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onUpdateRecipientName) return;
    const trimmed = nameDraft.trim();
    if (trimmed.length < 2) {
      setNameError('Enter at least 2 characters.');
      return;
    }
    setSavingName(true);
    setNameError(null);
    try {
      await onUpdateRecipientName(trimmed);
      setEditingName(false);
    } catch (err) {
      setNameError(err instanceof Error ? err.message : 'Unable to update name.');
    } finally {
      setSavingName(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Action Toolbar (Hidden when printing) */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => downloadCertificatePng(certificate, fullVerifyUrl)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-xs px-4 py-2.5 cursor-pointer transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            Download High-Res PNG
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] hover:border-[#D9AE5F]/50 text-slate-100 font-medium text-xs px-4 py-2.5 cursor-pointer transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-4 h-4 text-[#E8C276]" />
            Print / Save PDF
          </button>

          <button
            type="button"
            onClick={handleCopyVerifyLink}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] hover:border-[#D9AE5F]/50 text-slate-200 font-medium text-xs px-4 py-2.5 cursor-pointer transition-colors whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                Verification Link Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#E8C276]" />
                Copy Verify Link
              </>
            )}
          </button>

          {onOpenVerifyPage && (
            <button
              type="button"
              onClick={() => onOpenVerifyPage(certificate.certificateCode)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 hover:border-[#D9AE5F]/40 text-xs text-[#E8C276] px-3.5 py-2.5 cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              <ShieldCheck className="w-4 h-4" />
              Open Public Verify Page
            </button>
          )}
        </div>

        {onUpdateRecipientName && !editingName && (
          <button
            type="button"
            onClick={() => {
              setNameDraft(certificate.recipientName);
              setEditingName(true);
            }}
            className="text-xs text-slate-400 hover:text-[#E8C276] underline underline-offset-4 cursor-pointer"
          >
            Edit name on certificate
          </button>
        )}
      </div>

      {/* Inline Name Editor */}
      {editingName && onUpdateRecipientName && (
        <form
          onSubmit={handleSaveName}
          className="no-print rounded-xl border border-white/10 bg-[#0A0D14] p-4 flex flex-col sm:flex-row sm:items-center gap-3"
        >
          <div className="flex-1 space-y-1">
            <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Full Name Displayed on Certificate
            </label>
            <input
              type="text"
              value={nameDraft}
              onChange={(e) => setNameDraft(e.target.value)}
              maxLength={100}
              className="w-full rounded-lg border border-white/15 bg-[#07090D] px-3 py-2 text-sm text-white focus:outline-none focus:border-[#D9AE5F]"
            />
            {nameError && <p className="text-xs text-rose-300">{nameError}</p>}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="submit"
              disabled={savingName}
              className="rounded-lg bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-xs px-4 py-2 cursor-pointer"
            >
              {savingName ? 'Saving...' : 'Save Name'}
            </button>
            <button
              type="button"
              onClick={() => setEditingName(false)}
              className="rounded-lg border border-white/15 text-xs text-slate-300 px-3 py-2 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Printable Certificate Canvas — Always maintains archival Obsidian & Warm Gold craft */}
      <div
        id="printable-certificate"
        className={`certificate-canvas relative rounded-2xl border-2 border-[#D9AE5F]/55 bg-[#07090D] text-slate-100 overflow-hidden shadow-2xl ${
          compact ? 'p-6 sm:p-8' : 'p-6 sm:p-10 lg:p-12'
        }`}
      >
        {/* Subtle Gold Inner Hairline Border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-xl border border-[#D9AE5F]/25"
        />

        {/* Subtle Top Architectural Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_at_top,rgba(217,174,95,0.14),transparent_70%)]"
        />

        <div className="relative z-10 space-y-8">
          {/* Header Emblem & Title */}
          <div className="text-center space-y-3 pt-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#D9AE5F] text-[#07090D] font-display font-bold text-lg shadow-sm">
              IA
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#E8C276]">
              Isaac Ameh Masterclass · Independent Practical Curriculum
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Certificate of Completion
            </h2>
            <div className="w-24 h-px bg-[#D9AE5F]/50 mx-auto" />
          </div>

          {/* Recipient Block */}
          <div className="text-center space-y-2.5 max-w-3xl mx-auto">
            <p className="text-sm text-slate-400">This certifies that</p>
            <p className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F3D89B] tracking-tight break-words">
              {certificate.recipientName}
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed pt-1">
              has completed all{' '}
              <span className="font-semibold text-white tabular-nums">
                {certificate.totalLessonsCount} masterclass lessons
              </span>{' '}
              and deployed an independent capstone portfolio under the mentorship of{' '}
              <span className="font-semibold text-white">{certificate.instructorName}</span> in{' '}
              <span className="text-[#E8C276] font-medium">Building Professional Websites with AI</span>.
            </p>
          </div>

          {/* Proof of What Was Learned (2 Columns) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            <div className="rounded-xl border border-white/10 bg-[#0D1119]/90 p-5 space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D9AE5F]">
                Competencies &amp; Stack Learned
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                {certificate.skillsLearned.map((skill) => (
                  <li key={skill} className="flex items-start gap-2.5">
                    <span className="text-[#D9AE5F] mt-0.5 shrink-0">•</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#0D1119]/90 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D9AE5F]">
                  Guided Builds &amp; Capstone Portfolio
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                  {certificate.projectsCompleted.map((proj) => (
                    <li key={proj} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{proj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {certificate.portfolioUrl && (
                <div className="pt-3 border-t border-white/10">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-1">
                    Verified Live Portfolio
                  </p>
                  <a
                    href={certificate.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300 hover:text-emerald-200 break-all"
                  >
                    <Globe className="w-3.5 h-3.5 shrink-0" />
                    {certificate.portfolioUrl}
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Signature, Issue Date & Verification Code Footer */}
          <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 items-end">
            <div className="space-y-1.5">
              <p className="font-serif italic text-2xl text-[#F3D89B] leading-none">
                {certificate.instructorName}
              </p>
              <div className="w-44 h-px bg-[#D9AE5F]/40" />
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Lead Instructor · Isaac Ameh Masterclass
              </p>
            </div>

            <div className="sm:text-center space-y-1">
              <p className="text-sm font-semibold text-white">
                {formatCertificateDate(certificate.issuedAt)}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Date of Completion
              </p>
            </div>

            <div className="sm:text-right space-y-1">
              <p className="inline-flex sm:justify-end items-center gap-1.5 font-mono text-sm font-bold text-[#E8C276] tabular-nums">
                <Award className="w-4 h-4 text-[#D9AE5F]" />
                {certificate.certificateCode}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Verification ID
              </p>
            </div>
          </div>

          {/* Honest Credential Footnote */}
          <div className="pt-2 text-center">
            <p className="font-mono text-[10px] text-slate-500">
              Verify online at {verifyPath} · Certificate of Completion for an independent practical skills masterclass (not an accredited academic degree)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
