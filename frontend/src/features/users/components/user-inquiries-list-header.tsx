import FilterRemover from "@/shared/components/filter-remover";
import FilterSelector from "@/shared/components/ui/filter-selector";
import Search from "@/shared/components/ui/search";
import React, { Suspense } from "react";

export default function UserInquiriesListHeader() {
  return (
    <div className="flex items-center gap-x-2">
      <Suspense>
        <Search name="search" placeholder="جستجو استعلامات" />
        <FilterSelector
          name="created_at"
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
        <FilterRemover />
      </Suspense>
    </div>
  );
}
