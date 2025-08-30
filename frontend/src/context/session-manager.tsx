"use client";

import { useAuth } from "../features/auth/context/auth-context";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Button } from "@/shared/components/ui/button";
import { useIdleTimeout } from "@/shared/hooks/use-idle-timeout";

export default function SessionManager() {
  const { signOut } = useAuth();
  const [showWarning, setShowWarning] = useState(false);

  const TIMEOUT_DURATION = 30 * 60 * 1000; // 30 minutes

  const handleLogout = () => signOut();
  const handleWarning = () => setShowWarning(!showWarning);

  useIdleTimeout(TIMEOUT_DURATION, handleLogout, handleWarning);

  return (
    <Dialog open={showWarning} onOpenChange={handleWarning}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="mx-auto">هشدار اتمام زمان لاگین کاربر</DialogTitle>
          <DialogDescription className="py-3 text-center">
            سشن شما به دلیل عدم فعالیت تا 10 دقیقه دیگر به منقضی میشود.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex gap-5">
          <Button
            type="button"
            variant="ghost"
            className="flex-1 text-destructive hover:text-destructive"
            onClick={handleLogout}
          >
            خروج
          </Button>
          <Button type="button" className="flex-1" onClick={handleWarning}>
            باقی بماند
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
