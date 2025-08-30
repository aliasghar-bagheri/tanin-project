import { Button } from "@/shared/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/shared/components/ui/tooltip";
import { toLocalDateString } from "@/shared/lib/utils";
import { Info } from "lucide-react";

interface I_UserTraceTooltipProps {
  userName: string;
  updatedAt: string;
}

export default function UserTraceTooltip({
  userName,
  updatedAt,
}: I_UserTraceTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon">
          <Info />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>
          {userName} -{" "}
          {toLocalDateString(updatedAt, {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
        <p></p>
      </TooltipContent>
    </Tooltip>
  );
}
