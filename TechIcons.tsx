import React from 'react';
import type { TechIconId } from './portfolio';

export function TechIcon({
  id,
  className = 'w-5 h-5',
}: {
  id: TechIconId;
  className?: string;
}) {
  switch (id) {
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" fill="#E34F26" />
          <path d="M12 3.6v16.8l6-1.5L19.3 3.6H12z" fill="#EF652A" />
          <path
            d="M12 9.4H8.6l-.2-2.2H12V5H6.2l.6 6.6H12V9.4zm0 5.9l-.1.1-2.5-.7-.2-1.8H7l.3 3.6 4.7 1.3.1-.1v-2.4z"
            fill="#EBEBEB"
          />
          <path
            d="M12 9.4v2.2h3.1l-.3 3.1-2.8.7v2.4l4.7-1.3.7-7.1H12zm0-4.4v2.2h5.6l.2-2.2H12z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" fill="#1572B6" />
          <path d="M12 3.6v16.8l6-1.5L19.3 3.6H12z" fill="#33A9DC" />
          <path
            d="M12 9.4H6.8l.2 2.2H12V9.4zm0-4.4H6.4l.2 2.2H12V5zm0 10.3l-2.6-.7-.2-1.8H7l.3 3.6 4.7 1.3v-2.4z"
            fill="#EBEBEB"
          />
          <path
            d="M12 9.4v2.2h2.9l-.3 3.1-2.6.7v2.4l4.7-1.3.9-9.1H12V9.4zm0-4.4v2.2h5.5l.2-2.2H12z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path
            d="M12.9 17.5c.3.6.7 1 1.4 1 .6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1.1-1.8-2.4 0-1.2.9-2.1 2.3-2.1 1 0 1.7.3 2.2 1.2l-1.2.8c-.3-.5-.5-.7-1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1 .9l.4.2c1.3.5 2 1.1 2 2.4 0 1.4-1.1 2.2-2.6 2.2-1.4 0-2.4-.7-2.8-1.6l1.4-.7zm-5.4.1c.2.4.5.8 1 .8.5 0 .8-.2.8-1v-4.2h1.6v4.3c0 1.6-.9 2.4-2.3 2.4-1.2 0-2-.6-2.4-1.4l1.3-.9z"
            fill="#111827"
          />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#38BDF8" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#38BDF8"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#38BDF8"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#38BDF8"
            strokeWidth="1.4"
          />
        </svg>
      );

    case 'vuejs':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M2 4h4l6 10.4L18 4h4L12 21.3 2 4z" fill="#41B883" />
          <path d="M6 4h3.5L12 8.4 14.5 4H18l-6 10.4L6 4z" fill="#34495E" />
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.2l8.5 4.9v9.8L12 21.8l-8.5-4.9V7.1L12 2.2z"
            fill="#539E43"
          />
          <path
            d="M12 5.4l5.7 3.3v6.6L12 18.6l-5.7-3.3V8.7L12 5.4z"
            fill="#0D1114"
            fillOpacity="0.22"
          />
          <path
            d="M9.6 14.7c.4.4 1.1.7 2.2.7 1.3 0 2.1-.6 2.1-1.6 0-.9-.6-1.3-2-1.6-1-.2-1.3-.4-1.3-.8 0-.4.4-.7 1-.7.7 0 1.2.2 1.5.6l.9-.8c-.5-.6-1.3-.9-2.4-.9-1.3 0-2.2.7-2.2 1.7 0 .9.6 1.4 2 1.7 1 .2 1.3.4 1.3.8 0 .4-.4.7-1.1.7-.7 0-1.3-.3-1.7-.7l-.3.9z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 3C7.9 3 5 5.4 5 8.8c0 2.7 1.3 5 3.3 6.2.5.3.7.8.7 1.4V19c0 1.1.9 2 2 2 .8 0 1.5-.5 1.8-1.2l.4-1.1c.2-.5.7-.8 1.2-.8h1.1c1.9 0 3.5-1.6 3.5-3.5V8.8C19 5.4 16.1 3 12 3z"
            fill="#336791"
          />
          <circle cx="9.8" cy="8.8" r="1" fill="#FFFFFF" />
          <circle cx="14.2" cy="8.8" r="1" fill="#FFFFFF" />
          <path
            d="M12 12.2c-1 0-1.8.8-1.8 1.8v4.5"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M11.9 2.5c-4.4 0-4.1 1.9-4.1 1.9v2h4.2v.6H6.1S3.3 6.7 3.3 11.1c0 4.4 2.4 4.2 2.4 4.2h1.5v-2.1s-.1-2.4 2.4-2.4h4.1s2.3 0 2.3-2.2V4.8s.4-2.3-4.1-2.3zm-2.3 1.4a.8.8 0 110 1.6.8.8 0 010-1.6z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21.5c4.4 0 4.1-1.9 4.1-1.9v-2h-4.2v-.6h5.9s2.8.3 2.8-4.1c0-4.4-2.4-4.2-2.4-4.2h-1.5v2.1s.1 2.4-2.4 2.4h-4.1s-2.3 0-2.3 2.2v3.8s-.4 2.3 4.1 2.3zm2.3-1.4a.8.8 0 110-1.6.8.8 0 010 1.6z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'c':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.2l8.5 4.9v9.8L12 21.8l-8.5-4.9V7.1L12 2.2z"
            fill="#283593"
          />
          <path d="M20.5 7.1L12 12l8.5 4.9V7.1z" fill="#3949AB" />
          <path
            d="M15.4 14.3a4.2 4.2 0 01-3.4 1.7 4 4 0 010-8c1.4 0 2.7.7 3.4 1.8l-1.9 1.1a1.8 1.8 0 00-1.5-.8 1.9 1.9 0 000 3.8c.7 0 1.2-.3 1.5-.8l1.9 1.2z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M13.5 21.1c-.5.7-1.6.3-1.6-.5v-7.1h7.3c1.1 0 1.8 1.3 1 2.1l-6.7 5.5z"
            fill="#3ECF8E"
          />
          <path
            d="M10.5 2.9c.5-.7 1.6-.3 1.6.5v7.1H4.8c-1.1 0-1.8-1.3-1-2.1l6.7-5.5z"
            fill="#3ECF8E"
            fillOpacity="0.78"
          />
        </svg>
      );
  }
}

export function GitHubIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}
