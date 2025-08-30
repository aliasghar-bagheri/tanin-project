import Header from '@/shared/components/header/header';
import Sidebar from '@/shared/components/sidebar';
import { SidebarSkeleton } from '@/shared/components/ui/skeleton';
import { ReactNode, Suspense } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex">
      <aside className="max-h-screen w-[300px]">
        <Suspense fallback={<SidebarSkeleton />}>
          <Sidebar />
        </Suspense>
      </aside>

      <div className="h-screen flex flex-col flex-1">
        <Header />
        <main className="bg-gray-50 p-8 flex-1 lg:rounded-tr-3xl overflow-y-auto drop-shadow shadow-gray-100">
          {children}
        </main>
      </div>
    </div>
  );
}
