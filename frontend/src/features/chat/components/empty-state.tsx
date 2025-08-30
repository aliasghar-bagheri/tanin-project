'use client';

import { MessageSquare } from 'lucide-react';

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4 md:p-8 text-center mx-auto">
      <div className="flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary/10 mb-4">
        <MessageSquare className="h-7 w-7 md:h-8 md:w-8 text-primary" />
      </div>
      <h3 className="text-lg md:text-xl font-semibold mb-2">گفتگویی انتخاب نشده</h3>
      <p className="text-muted-foreground max-w-md text-sm md:text-base">
        گفتگویی را از نوار کناری انتخاب کنید یا یک گفتگوی جدید رو آغاز کنید
      </p>
    </div>
  );
}
