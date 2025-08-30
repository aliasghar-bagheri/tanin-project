import BackButton from "@/shared/components/ui/back-button";

export default function NotFoundPage() {
  return (
    <div className="w-full h-screen py-5 flex flex-col items-center justify-center gap-y-5">
      <h1 className="text-7xl font-semibold">404</h1>
      <p className="font-semibold text-gray-800 text-xl">پیدا نشد</p>
      <p className="text-gray-600">متاسفانه شرکتی که به دنبال آن هستید یافت نشد</p>
      <BackButton />
    </div>
  );
}
