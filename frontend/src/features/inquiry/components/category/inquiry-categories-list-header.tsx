"use client";

import { Suspense, useState } from "react";
import FilterRemover from "@/shared/components/filter-remover";
import { Button } from "@/shared/components/ui/button";
import FilterSelector from "@/shared/components/ui/filter-selector";
import Search from "@/shared/components/ui/search";
import InquiryCategoryFormWrapper from "./inquiry-category-wrapper";
import BackButton from "@/shared/components/ui/back-button";

export default function InquiryCategoriesListHeader() {
  const [open, onOpen] = useState(false);

  return (
    <>
      <BackButton />
      <div className="flex items-center justify-between gap-x-2">
        <div className="flex items-center gap-x-2">
          <Suspense>
            <Search name="search" placeholder="جستجو دسته بندی" />
            <FilterSelector
              name="status"
              placeholder="وضعیت دسته بندی"
              options={[
                {
                  label: "فعال",
                  value: "active",
                },
                {
                  label: "غیر فعال",
                  value: "deactive",
                },
              ]}
            />
            <FilterRemover />
          </Suspense>
        </div>
        <InquiryCategoryFormWrapper
          mode="CREATE"
          open={open}
          onOpen={onOpen}
          trigger={<Button>ایجاد دسته بندی</Button>}
        />
      </div>
    </>
  );
}
