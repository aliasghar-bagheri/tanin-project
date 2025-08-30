"use client";

import { Suspense, useState } from "react";
import FilterRemover from "@/shared/components/filter-remover";
import { Button } from "@/shared/components/ui/button";
import FilterSelector from "@/shared/components/ui/filter-selector";
import Search from "@/shared/components/ui/search";
import BackButton from "@/shared/components/ui/back-button";
import InquiryBrandFormWrapper from "./inquiry-brand-form-wrapper";

export default function InquiryBrandListHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <BackButton />
      <div className="flex items-center justify-between gap-x-2">
        <div className="flex items-center gap-x-2">
          <Suspense>
            <Search name="search" placeholder="جستجو برند" />
            <FilterSelector
              name="status"
              placeholder="وضعیت برند"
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
        <InquiryBrandFormWrapper
          mode="CREATE"
          onOpen={setOpen}
          open={open}
          trigger={<Button>ایجاد برند</Button>}
        />
      </div>
    </>
  );
}
