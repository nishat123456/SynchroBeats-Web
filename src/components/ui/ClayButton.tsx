import React from 'react';
import { cn } from '../../lib/utils';

interface ClayButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

export function ClayButton({ className, variant = 'primary', ...props }: ClayButtonProps) {
  return (
    <button
      className={cn(
        variant === 'primary' ? 'clay-button' : 'clay-button-secondary',
        'px-6 py-3 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
        className
      )}
      {...props}
    />
  );
}
