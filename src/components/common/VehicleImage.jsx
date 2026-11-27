import React, { useState } from 'react';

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
  const imgRef = React.useRef(null);

  React.useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && !error && (
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 animate-pulse flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-sky-500/30 border-t-sky-400 rounded-full animate-spin" />
        </div>
      )}

      {error ? (
        <img
          src="/images/hero/bmw_i8_reveal_front.jpg"
          alt={alt || vehicleName}
          className="w-full h-full object-cover"
        />
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt || vehicleName}
          loading="eager"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`w-full h-full object-cover transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
}

