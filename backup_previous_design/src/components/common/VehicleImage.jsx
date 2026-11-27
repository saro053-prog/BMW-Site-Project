import React, { useState } from 'react';

/**
 * High-Performance Resilient Automotive Image Component
 * Automatically provides skeleton pulse loader and precision SVG blueprint fallback.
 * Uses key-based reconciliation to ensure zero stale error states on source update.
 */
export default function VehicleImage({
  src,
  alt,
  className = '',
  vehicleName = 'BMW Model',
  fallbackColor = '#14161f'
}) {
  return (
    <VehicleImageInner
      key={src || 'empty'}
      src={src}
      alt={alt}
      className={className}
      vehicleName={vehicleName}
      fallbackColor={fallbackColor}
    />
  );
}

function VehicleImageInner({
  src,
  alt,
  className,
  vehicleName,
  fallbackColor
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Skeleton loader / gradient glow while loading */}
      {!loaded && !error && (
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 animate-pulse flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-sky-500/30 border-t-sky-400 rounded-full animate-spin" />
        </div>
      )}

      {error ? (
        // Automotive blueprint SVG fallback
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
          style={{ background: `radial-gradient(circle at center, #1b202d 0%, ${fallbackColor} 100%)` }}
        >
          <svg className="w-24 h-14 text-sky-400/50 mb-3" viewBox="0 0 100 50" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M 5 35 Q 25 35 30 25 L 40 15 Q 50 10 70 15 L 85 25 Q 95 30 95 35 L 5 35 Z" strokeDasharray="2,2" />
            <circle cx="25" cy="35" r="7" stroke="currentColor" />
            <circle cx="75" cy="35" r="7" stroke="currentColor" />
            <path d="M 40 18 L 65 18 L 68 25 L 35 25 Z" opacity="0.6" />
          </svg>
          <span className="text-xs uppercase tracking-widest text-zinc-400 font-mono">{vehicleName}</span>
          <span className="text-[10px] text-zinc-500 tracking-wider mt-1">Official Blueprint Visual</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt || vehicleName}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`w-full h-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
}
