import { ReactNode } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../../shared/components/ui/avatar";

export interface ProfileCardProps {
  name: string;
  avatarUrl?: string | null;
  children?: ReactNode;
  description?: string;
}

export default function ProfileCard({
  name,
  avatarUrl,
  children,
  description = "",
}: ProfileCardProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-6 p-6 bg-white rounded-xl shadow-sm border border-gray-100 text-right">
      <div className="flex w-96 items-end sm:items-start border-l pl-6">
        <Avatar className="size-16">
          <AvatarImage src={avatarUrl || ""} alt={name} />
          <AvatarFallback>{name[0]}</AvatarFallback>
        </Avatar>

        <div className="flex-1 ms-3 space-y-3">
          <div className="text-gray-700 text-lg space-y-2">
            <p className="font-semibold text-gray-800">{name}</p>
          </div>
          {children}
        </div>
      </div>

      <div className="flex-1 text-gray-700 text-sm">
        <h3 className="font-semibold text-gray-800 mb-2">توضیحات بیشتر</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}
