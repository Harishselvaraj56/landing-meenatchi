import React from 'react';
import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// eslint-disable-next-line react-refresh/only-export-components
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ComponentPropsWithoutRef<typeof motion.button> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, icon, ...props }, ref) => {
    const variants = {
      primary: 'bg-luxury-gold hover:bg-luxury-gold/80 text-white shadow-lg hover:shadow-luxury-gold/25',
      secondary: 'bg-white hover:bg-gray-100 text-charcoal-900 shadow-lg',
      outline: 'border-2 border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-white',
      ghost: 'hover:bg-white/10 text-white',
    };

    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg font-medium',
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          'relative inline-flex items-center justify-center gap-2 rounded-full transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] overflow-hidden group',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2">
          {icon}
          {children}
        </span>
        {/* Shimmer sweep effect on hover for all buttons */}
        <div className="absolute inset-0 h-full w-[200%] bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] skew-x-[-20deg] group-hover:translate-x-[50%] transition-transform duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)]" />
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
