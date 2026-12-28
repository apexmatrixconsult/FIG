import React, { useEffect, useState } from 'react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1E3A8A]/10 via-[#FAF9F6] to-[#DC2626]/15 text-[#111827] p-6 text-center ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#1E3A8A]"
        >
          <circle cx="18" cy="18" r="16" stroke="currentColor" strokeWidth="1.5" />
          <path d="M18 9V27M12 15H24" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <p className="font-display text-sm font-semibold text-[#111827] max-w-[24ch]">
          {title || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
