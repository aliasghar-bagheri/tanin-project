import FilterRemover from "@/shared/components/filter-remover";
import { Button } from "@/shared/components/ui/button";
import FilterSelector from "@/shared/components/ui/filter-selector";
import Search from "@/shared/components/ui/search";
import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export default function UsersListTableHeader() {
  return (
    <>
      <Link className="my-3" href="/">
        <Button variant="ghost" className="text-xl [&_svg]:size-5 font-medium">
          <ArrowRightIcon />
          لیست کاربران
        </Button>
      </Link>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-x-2">
          <Suspense>
            <Search name="search" placeholder="جستجو کاربر" />
            <FilterSelector
              name="sort_order"
              placeholder="مرتب سازی براساس"
              options={[
                {
                  label: "جدید ترین",
                  value: "desc",
                },
                {
                  label: "قدیمی ترین",
                  value: "asc",
                },
              ]}
            />
            <FilterSelector
              name="role"
              placeholder="نقش"
              options={[
                {
                  label: "مدیر کل",
                  value: "general_manager",
                },
                {
                  label: "مدیر بازرگانی",
                  value: "business_manager",
                },
                {
                  label: "مدیر حسابداری",
                  value: "accounting_manager",
                },
                {
                  label: "کارشناس استعلام",
                  value: "inquiry_expert",
                },
                {
                  label: "کارشناس حسابداری",
                  value: "accounting_expert",
                },
                {
                  label: "کارشناس بازرگانی",
                  value: "business_expert",
                },
              ]}
            />
            <FilterRemover />
          </Suspense>
        </div>
        <Link href="/users/create">
          <Button>ایجاد نقش</Button>
        </Link>
      </div>
    </>
  );
}
