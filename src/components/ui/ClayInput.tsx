import React from 'react';
import { cn } from '../../lib/utils';

export function ClayInput({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn('clay-input w-full', className)}
      {...props}
    />
  );
}
