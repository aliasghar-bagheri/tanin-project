'use client';

import Link from 'next/link';
import { filterNavigationByRole } from '@/shared/lib/utils';
import { SIDEBAR_LINKS } from '@/shared/constants/sidebarLinks';
import Logo from './logo';
import NavLink from './nav-link';
import { useAuth } from '@/features/auth/context/auth-context';
import { memo, useMemo } from 'react';

const SidebarComponent = () => {
  const { user } = useAuth();

  const filteredNavItems = useMemo(
    () => filterNavigationByRole(SIDEBAR_LINKS, user?.roles || null),
    [user]
  );

  return (
    <div className="h-full flex w-full flex-col p-5">
      <Link href="/" className="flex items-center justify-center">
        <Logo />
      </Link>
      <nav className="flex-1 overflow-y-auto mt-14">
        <ul className="h-full overflow-y-auto">
          {filteredNavItems.map((linkItem) => {
            const Icon = linkItem.icon;
            return (
              <li key={linkItem.href}>
                <NavLink href={linkItem.href} isPathEqual={linkItem.href}>
                  <Icon />
                  {linkItem.label}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

const Sidebar = memo(SidebarComponent);

export default Sidebar;
