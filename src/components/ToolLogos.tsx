import React from 'react';
import type { ToolLogoKey } from '../types/course';

interface ToolLogoProps {
  logoKey: ToolLogoKey;
  className?: string;
}

export const ToolLogo: React.FC<ToolLogoProps> = ({ logoKey, className = 'w-6 h-6' }) => {
  switch (logoKey) {
    case 'chatgpt':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.75a4.6 4.6 0 0 1 4.18 2.66 4.6 4.6 0 0 1 3.74 5.95 4.6 4.6 0 0 1-1.92 6.62 4.6 4.6 0 0 1-6 3.27 4.6 4.6 0 0 1-6.18-2.66 4.6 4.6 0 0 1-3.74-5.95 4.6 4.6 0 0 1 1.92-6.62A4.6 4.6 0 0 1 12 2.75Z"
            stroke="#10A37F"
            strokeWidth="1.6"
          />
          <circle cx="12" cy="12" r="3" stroke="#10A37F" strokeWidth="1.5" />
          <path d="M12 5.5v3.5M12 15v3.5M6.37 8.75l3.03 1.75M14.6 13.5l3.03 1.75M17.63 8.75 14.6 10.5M9.4 13.5l-3.03 1.75" stroke="#10A37F" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'claude':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3v18M3 12h18M5.64 5.64l12.72 12.72M18.36 5.64 5.64 18.36M8.5 3.6 15.5 20.4M20.4 8.5 3.6 15.5"
            stroke="#D97757"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5C12.8 8.2 15.8 11.2 21.5 12c-5.7.8-8.7 3.8-9.5 9.5-.8-5.7-3.8-8.7-9.5-9.5 5.7-.8 8.7-3.8 9.5-9.5Z"
            fill="url(#geminiGrad)"
          />
          <defs>
            <linearGradient id="geminiGrad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop stopColor="#60A5FA" />
              <stop offset="0.55" stopColor="#818CF8" />
              <stop offset="1" stopColor="#E8C276" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'stitch':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="3" stroke="#E8C276" strokeWidth="1.6" />
          <path d="M3.5 9.5h17M9.5 9.5v10" stroke="#E8C276" strokeWidth="1.4" />
          <path d="M13 13.5h4.5M13 16.5h3" stroke="#93C5FD" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'aistudio':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="m8 10 2.5 2L8 14" stroke="#E8C276" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12.5 14H16" stroke="#60A5FA" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M13.3 20.6c-.55.7-1.68.32-1.7-.57L11.4 13H5.2c-1.1 0-1.72-1.26-1.03-2.12l6.53-8.18c.55-.7 1.68-.32 1.7.57l.2 7.03h6.2c1.1 0 1.72 1.26 1.03 2.12l-6.53 8.18Z"
            fill="#3ECF8E"
          />
        </svg>
      );
    case 'clerk':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="#8B5CF6" strokeWidth="1.7" />
          <circle cx="12" cy="10" r="2.75" fill="#A78BFA" />
          <path d="M7.5 17.5a5.5 5.5 0 0 1 9 0" stroke="#C4B5FD" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.75a9.25 9.25 0 0 0-2.92 18.03c.46.08.63-.2.63-.44v-1.56c-2.57.56-3.11-1.24-3.11-1.24-.42-1.07-1.03-1.35-1.03-1.35-.84-.57.06-.56.06-.56.93.07 1.42.95 1.42.95.83 1.42 2.17 1.01 2.7.77.08-.6.32-1.01.59-1.24-2.05-.23-4.21-1.03-4.21-4.57 0-1.01.36-1.83.95-2.48-.1-.23-.41-1.17.09-2.44 0 0 .78-.25 2.55.95a8.88 8.88 0 0 1 4.64 0c1.77-1.2 2.54-.95 2.54-.95.51 1.27.19 2.21.1 2.44.59.65.95 1.47.95 2.48 0 3.55-2.16 4.33-4.22 4.56.33.29.63.85.63 1.72v2.55c0 .25.17.53.64.44A9.25 9.25 0 0 0 12 2.75Z"
            fill="#E2E8F0"
          />
        </svg>
      );
    case 'paystack':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4.5" width="16" height="2.6" rx="1.3" fill="#00C3F7" />
          <rect x="4" y="9" width="16" height="2.6" rx="1.3" fill="#00C3F7" />
          <rect x="4" y="13.5" width="16" height="2.6" rx="1.3" fill="#00C3F7" />
          <rect x="4" y="18" width="9.5" height="2.6" rx="1.3" fill="#00C3F7" />
        </svg>
      );
    case 'resend':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.5 4.5h6.7c2.9 0 4.8 1.65 4.8 4.25 0 2.15-1.35 3.65-3.45 4.05L18.5 19.5h-3.1l-3.6-6.25H9.2v6.25H6.5V4.5Zm2.7 6.45h3.75c1.5 0 2.35-.8 2.35-2.15 0-1.3-.85-2.05-2.35-2.05H9.2v4.2Z"
            fill="#F8FAFC"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#38BDF8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.7" stroke="#38BDF8" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(60 12 12)" stroke="#38BDF8" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(120 12 12)" stroke="#38BDF8" strokeWidth="1.4" />
        </svg>
      );
    case 'mdn':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 18V6l4.5 6L13 6v12" stroke="#93C5FD" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16.5 18V6h1.8a3.2 3.2 0 0 1 0 6.4h-1.8" stroke="#E8C276" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};
