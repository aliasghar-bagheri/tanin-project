import { Button } from "@/shared/components/ui/button";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import Search from "@/shared/components/ui/search";
import Filter from "@/shared/components/ui/filter-selector";
import FilterRemover from "@/shared/components/filter-remover";
import { Suspense } from "react";

export default function CompanyTableHeader() {
  return (
    <>
      <Link className="my-3" href="/">
        <Button variant="ghost" className="text-xl [&_svg]:size-5 font-medium">
          <ArrowRightIcon />
          داشبورد
        </Button>
      </Link>

      <div className="flex items-center justify-between gap-x-2">
        <div className="flex items-center gap-x-2">
          <Suspense>
            <Search placeholder="جستجو شرکت" />
            <Filter
              name="sort_order"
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
              placeholder="مرتب سازی براساس"
            />
            <Filter
              name="type"
              options={[
                {
                  label: "مشتری",
                  value: "customer",
                },
                {
                  label: "تامین کننده",
                  value: "supplier",
                },
              ]}
              placeholder="جایگاه"
            />
            <FilterRemover />
          </Suspense>
        </div>
        <Link href="/companies/create">
          <Button>ایجاد شرکت جدید</Button>
        </Link>
      </div>
    </>
  );
}
