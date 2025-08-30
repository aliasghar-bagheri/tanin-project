"use client";

import { useGetCompanySocialMedia } from "@/features/company/hooks/useCompany";
import { LoaderIcon } from "lucide-react";

interface SocialLinkProps {
  name: string;
  address: string;
}

function SocialLink({ name, address }: SocialLinkProps) {
  return (
    <a
      href={address}
      target="_blank"
      className="flex items-center gap-x-1 text-sm font-semibold text-gray-600 hover:text-blue-400 hover:underline"
    >
      {name}
    </a>
  );
}

export default function CompanySocialLinks({ companyId }: { companyId: string }) {
  const { data, isPending } = useGetCompanySocialMedia(companyId);

  return (
    <div className="flex flex-wrap gap-3">
      {isPending && <LoaderIcon className="animate-spin" />}
      {data &&
        data.map(social => (
          <SocialLink key={social.id} name={social.name} address={social.address} />
        ))}
    </div>
  );
}
