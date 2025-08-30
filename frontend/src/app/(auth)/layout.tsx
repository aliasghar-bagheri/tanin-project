import { ReactNode } from 'react';

export default function AuthenticationLayout({ children }: { children: ReactNode }) {
  return <div className="w-full min-h-screen flex items-center">{children}</div>;
}
