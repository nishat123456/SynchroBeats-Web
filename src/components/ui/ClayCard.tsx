import React from 'react';
import { cn } from '../../lib/utils';

export function ClayCard({ className, interactive, ...props }: React.HTMLAttributes<HTMLDivElement> & { interactive?: boolean }) {
  return (
    <div
      className={cn(
        'clay-card p-6 md:p-8',
        interactive && 'clay-card-interactive cursor-pointer',
        className
      )}
      {...props}
    />
  );
}
