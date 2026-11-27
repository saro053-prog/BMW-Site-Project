import React from 'react';

/**
 * Authentic Official BMW Roundel Emblem Component
 * Features precise Bavarian blue/white quadrants, outer black ring with curved 'B M W' typography,
 * and dual chrome silver metallic bezels.
 */
export default function BmwEmblem({ className = 'w-10 h-10' }) {
  return (
    <div className={`relative rounded-full shadow-lg shrink-0 ${className}`}>
      <svg className="w-full h-full filter drop-shadow-md select-none" viewBox="0 0 100 100">
        <defs>
          <radialGradient id="chromeRing" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#d1d5db" />
            <stop offset="85%" stopColor="#6b7280" />
            <stop offset="100%" stopColor="#1f2937" />
          </radialGradient>
          <linearGradient id="innerChrome" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#9ca3af" />
            <stop offset="100%" stopColor="#374151" />
          </linearGradient>
        </defs>

        {/* Outer Metallic Chrome Ring */}
        <circle cx="50" cy="50" r="49" fill="url(#chromeRing)" />
        <circle cx="50" cy="50" r="46.5" fill="#050505" stroke="#4b5563" strokeWidth="0.8" />

        {/* Official "B M W" Bold Lettering in Black Outer Ring */}
        <text
          x="26"
          y="26"
          fontFamily="'Arial Black', 'Helvetica Neue', Arial, sans-serif"
          fontWeight="900"
          fontSize="11.5"
          fill="#FFFFFF"
          textAnchor="middle"
          transform="rotate(-38 26 26)"
        >
          B
        </text>
        <text
          x="50"
          y="17"
          fontFamily="'Arial Black', 'Helvetica Neue', Arial, sans-serif"
          fontWeight="900"
          fontSize="12"
          fill="#FFFFFF"
          textAnchor="middle"
        >
          M
        </text>
        <text
          x="74"
          y="26"
          fontFamily="'Arial Black', 'Helvetica Neue', Arial, sans-serif"
          fontWeight="900"
          fontSize="11.5"
          fill="#FFFFFF"
          textAnchor="middle"
          transform="rotate(38 74 26)"
        >
          W
        </text>

        {/* Inner Chrome Separator Ring */}
        <circle cx="50" cy="50" r="32" fill="none" stroke="url(#innerChrome)" strokeWidth="1.2" />

        {/* Bavarian Blue & White Quadrants */}
        {/* Top-Left Quadrant: Pure White */}
        <path d="M 50 50 L 19 50 A 31 31 0 0 1 50 19 Z" fill="#FFFFFF" />
        {/* Top-Right Quadrant: Authentic BMW Blue */}
        <path d="M 50 50 L 50 19 A 31 31 0 0 1 81 50 Z" fill="#0066B1" />
        {/* Bottom-Right Quadrant: Pure White */}
        <path d="M 50 50 L 81 50 A 31 31 0 0 1 50 81 Z" fill="#FFFFFF" />
        {/* Bottom-Left Quadrant: Authentic BMW Blue */}
        <path d="M 50 50 L 50 81 A 31 31 0 0 1 19 50 Z" fill="#0066B1" />

        {/* Quadrant Divider Chrome Crosslines */}
        <line x1="50" y1="19" x2="50" y2="81" stroke="#9ca3af" strokeWidth="0.8" />
        <line x1="19" y1="50" x2="81" y2="50" stroke="#9ca3af" strokeWidth="0.8" />
        
        {/* Subtle Lens Sheen */}
        <circle cx="50" cy="50" r="31" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
      </svg>
    </div>
  );
}
