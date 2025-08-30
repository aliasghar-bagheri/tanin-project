'use client';

import { cn } from '@/shared/lib/utils';
import Link, { LinkProps } from 'next/link';
import { usePathname } from 'next/navigation';
import { forwardRef, memo, ReactNode } from 'react';

interface NavLinkProps extends LinkProps {
  children?: ReactNode;
  className?: string;
  isPathEqual?: string;
}

const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(
  ({ className, isPathEqual, children, ...props }, ref) => {
    const pathname = usePathname();

    return (
      <Link
        className={cn(
          'flex items-center text-foreground/50 gap-x-4 p-3 text-base hover:text-primary',
          className,
          {
            'text-primary font-bold': pathname === isPathEqual,
          }
        )}
        ref={ref}
        {...props}>
        {children}
      </Link>
    );
  }
);

NavLink.displayName = 'NavLink';

export default memo(NavLink);
