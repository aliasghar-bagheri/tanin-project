import { Loader2Icon } from "lucide-react";

export default function SpinnerMini({ label = "درحال دریافت اطلاعات" }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 text-sm font-medium px-3 py-6 mx-auto w-full justify-center translate-y-8">
      <Loader2Icon className="animate-spin text-primary" />
      {label && <p>{label}</p>}
    </div>
  );
}
