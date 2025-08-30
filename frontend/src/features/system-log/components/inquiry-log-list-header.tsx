import FilterRemover from "@/shared/components/filter-remover";
import BackButton from "@/shared/components/ui/back-button";
import DateRangePicker from "@/shared/components/ui/date-range-picker";
import Search from "@/shared/components/ui/search";
import React, { Suspense } from "react";

export default function InquiryLogListHeader() {
  return (
    <>
      <BackButton />
      <div className="flex items-center gap-3 flex-wrap">
        <Suspense>
          <Search name="user_name" label="نام کاربر" />
          <DateRangePicker startDateName="of_date" endDateName="to_date" includeTime />
          <FilterRemover />
        </Suspense>
      </div>
    </>
  );
}
