import React, { useState } from 'react';
import { cn } from './Button';
import fallbackImg from '../../assets/collections/fallback.jpg';

interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
}

export const LazyImage: React.FC<LazyImageProps> = ({ 
  src, 
  alt, 
  className, 
  wrapperClassName,
  ...props 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div className={cn("relative overflow-hidden", wrapperClassName)}>
      {/* Skeleton / Placeholder */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 skeleton z-0" />
      )}
      
      {/* Actual Image */}
      <img
        src={hasError ? fallbackImg : src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        onError={() => {
          // If it's already the fallback and it errors, we just stop to prevent infinite loop
          if (hasError) return;
          setIsLoaded(true);
          setHasError(true);
        }}
        className={cn(
          "w-full h-full object-cover transition-opacity duration-700",
          isLoaded ? "opacity-100" : "opacity-0",
          className
        )}
        {...props}
      />
    </div>
  );
};
