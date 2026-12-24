import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Globe,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { api } from '../lib/api';
import type { CertificateRecord } from '../types/course';
import { CertificateShowcase } from './CertificateShowcase';

interface CertificateVerifyViewProps {
  initialCode?: string;
  onBackToOverview: () => void;
  onCodeChange?: (code: string) => void;
}

export const CertificateVerifyView: React.FC<CertificateVerifyViewProps> = ({
  initialCode = '',
  onBackToOverview,
  onCodeChange,
}) => {
  const [inputCode, setInputCode] = useState(initialCode);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    verified: boolean;
    certificate: CertificateRecord;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searchedCode, setSearchedCode] = useState(initialCode);

  const runVerification = async (codeToCheck: string) => {
    const clean = codeToCheck.trim().toUpperCase();
    if (!clean) {
      setError('Enter a Certificate Verification ID (for example: IAM-2026-XXXXXX).');
      setResult(null);
      return;
    }
    setLoading(true);
    setError(null);
    setSearchedCode(clean);
    if (onCodeChange) onCodeChange(clean);
    try {
      const res = await api.verifyCertificate(clean);
      setResult(res);
    } catch (err) {
      setResult(null);
      setError(
        err instanceof Error
          ? err.message
          : 'No certificate could be found for that Verification ID.',
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setInputCode(initialCode);
    if (initialCode.trim()) {
      void runVerification(initialCode);
    } else {
      setResult(null);
      setError(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runVerification(inputCode);
  };

  return (
    <div className="bg-[#07090D] min-h-[calc(100vh-4rem)] text-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="no-print flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToOverview}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Isaac Ameh Masterclass
          </button>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D9AE5F]">
            Public Credential Verification
          </span>
        </div>

        {/* Search Header */}
        <section className="no-print rounded-2xl border border-white/10 bg-[#0D1119] p-6 sm:p-8 space-y-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#E8C276]">
              <ShieldCheck className="w-4 h-4 text-[#D9AE5F]" />
              Isaac Ameh Masterclass Registry
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Verify a Certificate of Completion
            </h1>
            <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
              Clients, recruiters, and collaborators can confirm that a learner completed all curriculum modules and deployed an independent capstone portfolio.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value.toUpperCase())}
                placeholder="Enter Verification ID (e.g. IAM-2026-4F9A2C)"
                className="w-full rounded-xl border border-white/15 bg-[#07090D] pl-10 pr-4 py-3 text-sm font-mono text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D9AE5F]"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-sm px-6 py-3 cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              {loading ? 'Checking...' : 'Verify Certificate'}
            </button>
          </form>
        </section>

        {/* Loading State */}
        {loading && (
          <div className="rounded-2xl border border-white/10 bg-[#0D1119] p-10 text-center font-mono text-xs text-slate-400">
            Verifying credential {searchedCode}...
          </div>
        )}

        {/* Error / Not Found State */}
        {!loading && error && (
          <div className="rounded-2xl border border-rose-400/30 bg-rose-950/20 p-6 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-rose-200">Verification Not Found</p>
              <p className="text-xs text-rose-200/80 leading-relaxed">{error}</p>
            </div>
          </div>
        )}

        {/* Verified or Revoked Result */}
        {!loading && result && (
          <div className="space-y-6 animate-fade-rise">
            {result.verified ? (
              <div className="no-print rounded-2xl border border-emerald-400/30 bg-emerald-950/20 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-emerald-200">
                      Authentic Certificate Verified · {result.certificate.certificateCode}
                    </p>
                    <p className="text-xs text-emerald-100/80 leading-relaxed">
                      Issued to <strong className="text-white">{result.certificate.recipientName}</strong> for completing{' '}
                      {result.certificate.completedLessonsCount}/{result.certificate.totalLessonsCount} masterclass lessons and submitting a live capstone portfolio.
                    </p>
                  </div>
                </div>

                {result.certificate.portfolioUrl && (
                  <a
                    href={result.certificate.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 font-medium text-xs px-4 py-2.5 whitespace-nowrap shrink-0"
                  >
                    <Globe className="w-4 h-4" />
                    Inspect Live Portfolio
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-amber-400/30 bg-amber-950/25 p-5 sm:p-6 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-amber-200">
                    Certificate Revoked · {result.certificate.certificateCode}
                  </p>
                  <p className="text-xs text-amber-100/80 leading-relaxed">
                    This certificate is no longer active.
                    {result.certificate.revokedReason
                      ? ` Reason: ${result.certificate.revokedReason}`
                      : ''}
                  </p>
                </div>
              </div>
            )}

            {result.verified && <CertificateShowcase certificate={result.certificate} />}
          </div>
        )}
      </div>
    </div>
  );
};
