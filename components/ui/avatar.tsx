'use client';

import * as React from 'react';
import { cn } from '../../lib/utils';

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(({ className, name, ...props }, ref) => {
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((segment) => segment[0])
    .join('')
    .toUpperCase();

  return (
    <div
      ref={ref}
      className={cn(
        'flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500 text-sm font-semibold text-white',
        className
      )}
      {...props}
    >
      {initials}
    </div>
  );
});
Avatar.displayName = 'Avatar';
export { Avatar };
