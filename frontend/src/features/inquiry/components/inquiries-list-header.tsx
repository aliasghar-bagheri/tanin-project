import { Suspense } from "react";
import InquiryPageOptions from "@/features/inquiry/components/inquiry-page-options";
import FilterRemover from "@/shared/components/filter-remover";
import { Button } from "@/shared/components/ui/button";
import FilterSelector from "@/shared/components/ui/filter-selector";
import Search from "@/shared/components/ui/search";
import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

export default function InquiriesListHeader() {
  return (
    <>
      <Link className="my-3" href="/">
        <Button variant="ghost" className="text-xl [&_svg]:size-5 font-medium">
          <ArrowRightIcon />
          برگشت
        </Button>
      </Link>
      <div className="flex items-center justify-between gap-x-2">
        <div className="flex items-center gap-x-2">
          <Suspense>
            <Search name="search" placeholder="جستجو استعلام" />
            <Search name="commodity_search" placeholder="جستجو کالا" />
            <FilterSelector
              name="created_at"
              placeholder="مرتب سازی براساس"
              options={[
                {
                  label: "جدیدترین",
                  value: "desc",
                },
                {
                  label: "قدیمی ترین",
                  value: "asc",
                },
              ]}
            />
            <FilterSelector
              name="status"
              placeholder="وضعیت استعلام"
              options={[
                {
                  label: "پیش نویس",
                  value: "under_review",
                },
                {
                  label: "پروژه خرید",
                  value: "purchased",
                },
                {
                  label: "کامل شده",
                  value: "confirmed",
                },
                {
                  label: "مختومه",
                  value: "rejected",
                },
              ]}
            />
            <FilterRemover />
          </Suspense>
        </div>
        <InquiryPageOptions />
      </div>
    </>
  );
}
