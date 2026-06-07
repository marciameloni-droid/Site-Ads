import React from "react";

interface AgencyLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export default function AgencyLogo({ className = "", size = 64, showText = true }: AgencyLogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative shrink-0 select-none" style={{ width: size, height: size }}>
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full drop-shadow-xl"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Definitions */}
          <defs>
            <radialGradient id="bgGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
              <stop offset="0%" stopColor="#1E3A8A" />
              <stop offset="40%" stopColor="#0B132B" />
              <stop offset="100%" stopColor="#050814" />
            </radialGradient>
            
            <linearGradient id="rocketGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>

            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>

            <linearGradient id="blueRing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="50%" stopColor="#1E40AF" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>

            {/* Path for upper arc text */}
            <path
              id="arcPathTop"
              d="M 60, 200 A 140, 140 0 0, 1 340, 200"
              fill="transparent"
            />
            {/* Path for bottom arc text */}
            <path
              id="arcPathBottom"
              d="M 340, 200 A 140, 140 0 0, 1 60, 200"
              fill="transparent"
            />
          </defs>

          {/* Outer Boundary and Rings */}
          <circle cx="200" cy="200" r="190" fill="url(#bgGradient)" stroke="url(#blueRing)" strokeWidth="8" />
          <circle cx="200" cy="200" r="150" fill="none" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="200" cy="200" r="135" fill="none" stroke="url(#blueRing)" strokeWidth="3" />

          {/* Core Graphic Group */}
          <g>
            {/* Star Sparkles */}
            <path d="M 280, 100 L 283, 105 L 288, 106 L 283, 111 L 284, 116 L 280, 112 L 276, 116 L 277, 111 L 272, 106 L 277, 105 Z" fill="#FDE047" opacity="0.8" />
            <path d="M 120, 220 L 122, 223 L 125, 224 L 122, 227 L 123, 230 L 120, 228 L 117, 230 L 118, 227 L 115, 224 L 118, 223 Z" fill="#FDE047" opacity="0.6" />
            <circle cx="310" cy="180" r="4" fill="#38BDF8" />
            <circle cx="280" cy="240" r="3.5" fill="#FDE047" />

            {/* Ascending Business Bar Graph */}
            {/* Bar 1 */}
            <rect x="150" y="160" width="16" height="40" rx="3" fill="#38BDF8" opacity="0.9" />
            {/* Bar 2 */}
            <rect x="174" y="135" width="16" height="65" rx="3" fill="#FBBF24" opacity="0.9" />
            {/* Bar 3 */}
            <rect x="198" y="105" width="16" height="95" rx="3" fill="#F97316" opacity="0.9" />
            {/* Ascending Arrow */}
            <path d="M 140, 165 L 170, 135 L 195, 120 L 220, 95" stroke="#FDE047" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 210, 95 L 222, 93 L 220, 105" fill="#FDE047" />

            {/* Shopping Cart Silhouette */}
            <path
              d="M 100, 150 L 125, 150 L 140, 240 L 240, 240 L 260, 170 L 132, 170"
              stroke="#38BDF8"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Cart Wheels */}
            <circle cx="155" cy="265" r="10" fill="#38BDF8" />
            <circle cx="225" cy="265" r="10" fill="#38BDF8" />
            <circle cx="155" cy="265" r="4" fill="#fff" />
            <circle cx="225" cy="265" r="4" fill="#fff" />

            {/* Dollar Sign inside the Cart */}
            <text x="175" y="215" fill="#F59E0B" fontSize="36" fontWeight="bold" fontFamily="system-ui">
              $
            </text>

            {/* Rocket ship launched with rich orange-gold plume */}
            {/* Fire trail arc */}
            <path
              d="M 110, 220 C 130, 245 200, 215 285, 140"
              stroke="url(#goldGrad)"
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <path
              d="M 130, 230 C 150, 250 210, 210 270, 155"
              stroke="#FFF"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />

            {/* Rocket Body */}
            {/* Rocket fuselage */}
            <path
              d="M 285, 135 L 305, 110 L 310, 85 L 285, 90 L 260, 110 Z"
              fill="url(#rocketGrad)"
            />
            {/* Rocket cockpit window */}
            <circle cx="290" cy="110" r="6" fill="#FFF" />
            <circle cx="290" cy="110" r="3" fill="#0B132B" />
            {/* Rocket Fins */}
            <path d="M 265, 116 L 250, 125 L 255, 110 Z" fill="#F59E0B" />
            <path d="M 284, 98 L 295, 80 L 280, 85 Z" fill="#F59E0B" />
          </g>

          {/* Typography Text wrapper path arches */}
          {/* Top text wrapping: ANÚNCIOS ONLINE E VENDAS */}
          <text fontSize="21" fontWeight="900" fontFamily="sans-serif" letterSpacing="5" fill="#FFFFFF">
            <textPath href="#arcPathTop" startOffset="50%" textAnchor="middle">
              ANÚNCIOS ONLINE E VENDAS
            </textPath>
          </text>

          {/* Inner banner slogan: IMPULSIONANDO SEU NEGÓCIO ONLINE */}
          <rect x="110" y="285" width="180" height="36" rx="6" fill="rgba(15, 23, 42, 0.85)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />
          <text x="200" y="303" fontSize="10" fontWeight="800" fontFamily="sans-serif" textAnchor="middle" fill="#FFFFFF" letterSpacing="0.5">
            IMPULSIONANDO SEU
          </text>
          <text x="200" y="315" fontSize="10" fontWeight="800" fontFamily="sans-serif" textAnchor="middle" fill="#FBBF24" letterSpacing="0.5">
            NEGÓCIO ONLINE
          </text>
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col text-left">
          <span className="font-display font-black text-xl leading-none tracking-tight text-white group-hover:text-amber-400 transition-colors whitespace-nowrap">
            Anúncios Online <span className="text-amber-400">e</span> Vendas
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-emerald-400 font-extrabold leading-none mt-1">
            Resultados & Escala
          </span>
        </div>
      )}
    </div>
  );
}
