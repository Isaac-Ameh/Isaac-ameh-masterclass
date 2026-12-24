import React from 'react';
import type { ToolLogoKey } from '../types/course';

interface ToolLogoProps {
  logoKey: ToolLogoKey;
  className?: string;
}

export const TOOL_BRAND_HOVER: Record<
  ToolLogoKey,
  { borderHover: string; iconBgHover: string; shadowHover: string }
> = {
  chatgpt: {
    borderHover: 'hover:border-[#10A37F]/55',
    iconBgHover: 'group-hover:border-[#10A37F]/50 group-hover:bg-[#10A37F]/12',
    shadowHover: 'hover:shadow-[0_12px_30px_-14px_rgba(16,163,127,0.45)]',
  },
  claude: {
    borderHover: 'hover:border-[#D97757]/55',
    iconBgHover: 'group-hover:border-[#D97757]/50 group-hover:bg-[#D97757]/12',
    shadowHover: 'hover:shadow-[0_12px_30px_-14px_rgba(217,119,87,0.45)]',
  },
  gemini: {
    borderHover: 'hover:border-[#4285F4]/55',
    iconBgHover: 'group-hover:border-[#4285F4]/50 group-hover:bg-[#4285F4]/12',
    shadowHover: 'hover:shadow-[0_12px_30px_-14px_rgba(66,133,244,0.45)]',
  },
  stitch: {
    borderHover: 'hover:border-[#1A73E8]/55',
    iconBgHover: 'group-hover:border-[#1A73E8]/50 group-hover:bg-[#1A73E8]/12',
    shadowHover: 'hover:shadow-[0_12px_30px_-14px_rgba(26,115,232,0.45)]',
  },
  aistudio: {
    borderHover: 'hover:border-[#4285F4]/55',
    iconBgHover: 'group-hover:border-[#4285F4]/50 group-hover:bg-[#4285F4]/12',
    shadowHover: 'hover:shadow-[0_12px_30px_-14px_rgba(66,133,244,0.45)]',
  },
  supabase: {
    borderHover: 'hover:border-[#3ECF8E]/55',
    iconBgHover: 'group-hover:border-[#3ECF8E]/50 group-hover:bg-[#3ECF8E]/12',
    shadowHover: 'hover:shadow-[0_12px_30px_-14px_rgba(62,207,142,0.45)]',
  },
  clerk: {
    borderHover: 'hover:border-[#6C47FF]/55',
    iconBgHover: 'group-hover:border-[#6C47FF]/50 group-hover:bg-[#6C47FF]/12',
    shadowHover: 'hover:shadow-[0_12px_30px_-14px_rgba(108,71,255,0.45)]',
  },
  github: {
    borderHover: 'hover:border-[#D9AE5F]/55',
    iconBgHover: 'group-hover:border-[#D9AE5F]/50 group-hover:bg-[#D9AE5F]/12',
    shadowHover: 'hover:shadow-[0_12px_30px_-14px_rgba(217,174,95,0.35)]',
  },
  paystack: {
    borderHover: 'hover:border-[#00C3F7]/55',
    iconBgHover: 'group-hover:border-[#00C3F7]/50 group-hover:bg-[#00C3F7]/12',
    shadowHover: 'hover:shadow-[0_12px_30px_-14px_rgba(0,195,247,0.45)]',
  },
  resend: {
    borderHover: 'hover:border-[#D9AE5F]/55',
    iconBgHover: 'group-hover:border-[#D9AE5F]/50 group-hover:bg-[#D9AE5F]/12',
    shadowHover: 'hover:shadow-[0_12px_30px_-14px_rgba(217,174,95,0.35)]',
  },
  react: {
    borderHover: 'hover:border-[#38BDF8]/55',
    iconBgHover: 'group-hover:border-[#38BDF8]/50 group-hover:bg-[#38BDF8]/12',
    shadowHover: 'hover:shadow-[0_12px_30px_-14px_rgba(56,189,248,0.4)]',
  },
  mdn: {
    borderHover: 'hover:border-[#4285F4]/55',
    iconBgHover: 'group-hover:border-[#4285F4]/50 group-hover:bg-[#4285F4]/12',
    shadowHover: 'hover:shadow-[0_12px_30px_-14px_rgba(66,133,244,0.4)]',
  },
};

export const ToolLogo: React.FC<ToolLogoProps> = ({ logoKey, className = 'w-6 h-6' }) => {
  switch (logoKey) {
    case 'chatgpt':
      // Official OpenAI 6-petal interlocking blossom mark
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            fill="#10A37F"
            d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"
          />
        </svg>
      );
    case 'claude':
      // Official Anthropic Claude warm terracotta radiating starburst mark
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            fill="#D97757"
            d="M12.02 2.2c.48 0 .88.36.93.84l.56 5.65 3.63-4.38a.93.93 0 0 1 1.45 1.15l-3.03 4.82 5.38-1.93a.93.93 0 0 1 .65 1.75l-5.05 2.67 5.29 1.98a.93.93 0 0 1-.62 1.75l-5.48-1.35 3.45 4.49a.93.93 0 0 1-1.45 1.16l-4.01-4.07-.32 5.71a.93.93 0 0 1-1.86-.03l-.34-5.67-3.9 4.19a.93.93 0 0 1-1.41-1.21l3.31-4.58-5.46 1.56a.93.93 0 0 1-.56-1.77l5.21-2.18-5.12-2.46a.93.93 0 0 1 .76-1.7l5.39 1.78-3.17-4.73a.93.93 0 0 1 1.5-1.1l3.77 4.25.49-5.65a.93.93 0 0 1 .93-.85Z"
          />
        </svg>
      );
    case 'gemini':
      // Official Google Gemini 4-point curved star with Google blue-indigo-coral spectrum
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 1.5C12.35 7.45 16.55 11.65 22.5 12c-5.95.35-10.15 4.55-10.5 10.5-.35-5.95-4.55-10.15-10.5-10.5C7.45 11.65 11.65 7.45 12 1.5Z"
            fill="url(#officialGeminiGrad)"
          />
          <defs>
            <linearGradient id="officialGeminiGrad" x1="2.5" y1="2.5" x2="21.5" y2="21.5" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1BA1E3" />
              <stop offset="38%" stopColor="#4285F4" />
              <stop offset="72%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'stitch':
      // Google Stitch woven UI-ribbon mark
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.5 7.75A3.25 3.25 0 0 1 7.75 4.5h4.5a3.25 3.25 0 0 1 0 6.5h-4.5a3.25 3.25 0 0 1-3.25-3.25Z"
            fill="#4285F4"
          />
          <path
            d="M8.5 16.25A3.25 3.25 0 0 1 11.75 13h4.5a3.25 3.25 0 1 1 0 6.5h-4.5a3.25 3.25 0 0 1-3.25-3.25Z"
            fill="#34A853"
          />
          <path
            d="M14.2 5.2a2.6 2.6 0 0 1 3.68 0l.92.92a2.6 2.6 0 0 1 0 3.68l-8.98 8.98a2.6 2.6 0 0 1-3.68 0l-.92-.92a2.6 2.6 0 0 1 0-3.68L14.2 5.2Z"
            fill="#1A73E8"
            fillOpacity="0.92"
          />
          <circle cx="16.5" cy="7.5" r="1.45" fill="#FBBC04" />
        </svg>
      );
    case 'aistudio':
      // Google AI Studio architectural prism / studio-frame emblem (no sparkle clichés)
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.75" y="3.75" width="18.5" height="16.5" rx="4" fill="#1A73E8" fillOpacity="0.16" stroke="#4285F4" strokeWidth="1.75" />
          <path
            d="M9.4 9.1 6.3 12l3.1 2.9"
            stroke="#4285F4"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.6 9.1 17.7 12l-3.1 2.9"
            stroke="#60A5FA"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="m13.1 8.4-2.2 7.2" stroke="#93C5FD" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'supabase':
      // Official two-tone Supabase emerald lightning bolt
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M13.52 21.37c-.58.73-1.76.33-1.77-.61l-.2-11.96h8.26c1.49 0 2.33 1.72 1.4 2.89l-7.69 9.68Z"
            fill="url(#supabaseGradA)"
          />
          <path
            d="M13.52 21.37c-.58.73-1.76.33-1.77-.61l-.2-11.96h8.26c1.49 0 2.33 1.72 1.4 2.89l-7.69 9.68Z"
            fill="url(#supabaseGradB)"
            fillOpacity="0.25"
          />
          <path
            d="M10.48 2.63c.58-.73 1.76-.33 1.77.61l.09 11.96H4.19c-1.49 0-2.33-1.72-1.4-2.89l7.69-9.68Z"
            fill="#3ECF8E"
          />
          <defs>
            <linearGradient id="supabaseGradA" x1="11.5" y1="10.5" x2="19.8" y2="14.2" gradientUnits="userSpaceOnUse">
              <stop stopColor="#249361" />
              <stop offset="1" stopColor="#3ECF8E" />
            </linearGradient>
            <linearGradient id="supabaseGradB" x1="9.8" y1="7" x2="14.5" y2="15" gradientUnits="userSpaceOnUse">
              <stop stopColor="#000000" />
              <stop offset="1" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'clerk':
      // Official Clerk purple orbital C-ring emblem
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M16.95 5.45a8.4 8.4 0 1 0 0 13.1l-2.35-2.35a5.1 5.1 0 1 1 0-8.4l2.35-2.35Z"
            fill="#6C47FF"
          />
          <circle cx="12.2" cy="12" r="2.75" fill="#9E85FF" />
        </svg>
      );
    case 'github':
      // Official GitHub Octocat mark adapting via currentColor for dark & light themes
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'paystack':
      // Official Paystack 4-bar stepped cyan emblem
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="4" width="17" height="2.75" rx="1.375" fill="#00C3F7" />
          <rect x="3.5" y="8.75" width="17" height="2.75" rx="1.375" fill="#00C3F7" />
          <rect x="3.5" y="13.5" width="17" height="2.75" rx="1.375" fill="#00C3F7" />
          <rect x="3.5" y="18.25" width="9.8" height="2.75" rx="1.375" fill="#00C3F7" />
        </svg>
      );
    case 'resend':
      // Official Resend architectural geometric R monogram adapting via currentColor
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M5.75 4h7.15c3.25 0 5.35 1.75 5.35 4.55 0 2.25-1.35 3.85-3.6 4.3L18.85 20h-3.4l-3.75-6.65H8.85V20h-3.1V4Zm3.1 6.75h3.85c1.55 0 2.45-.8 2.45-2.15 0-1.35-.9-2.1-2.45-2.1H8.85v4.25Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#38BDF8" />
          <ellipse cx="12" cy="12" rx="9.2" ry="3.7" stroke="#38BDF8" strokeWidth="1.45" />
          <ellipse cx="12" cy="12" rx="9.2" ry="3.7" transform="rotate(60 12 12)" stroke="#38BDF8" strokeWidth="1.45" />
          <ellipse cx="12" cy="12" rx="9.2" ry="3.7" transform="rotate(120 12 12)" stroke="#38BDF8" strokeWidth="1.45" />
        </svg>
      );
    case 'mdn':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M3.5 18.5V5.5l4.5 6.2 4.5-6.2v13" stroke="#4285F4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 18.5v-13h2a3.3 3.3 0 0 1 0 6.6h-2" stroke="#D9AE5F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};
