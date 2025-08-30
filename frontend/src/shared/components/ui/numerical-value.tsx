import { formatNumberWithCommas } from "@/shared/lib/utils";

interface NumericalValueProps {
  value: string | number;
  className?: string;
}

export default function NumericalValue({ value, className = "" }: NumericalValueProps) {
  return <span className={className}>{formatNumberWithCommas(value)}</span>;
}
