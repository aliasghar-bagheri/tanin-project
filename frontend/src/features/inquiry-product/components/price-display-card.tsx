import { convertToUSD, CurrencyCode, getPersianCurrencyName } from '@/shared/lib/data/currencies';
import { formatNumberWithCommas } from '@/shared/lib/utils';
import { memo, useCallback, useMemo } from 'react';

interface IPriceDisplayCardProps {
  amount: number;
  currency: string;
  showOriginal?: boolean;
  className?: string;
}

const PriceDisplayCard = ({
  amount,
  currency,
  showOriginal = true,
  className = '',
}: IPriceDisplayCardProps) => {
  const usdAmount = useMemo(
    () => convertToUSD(amount, currency as CurrencyCode),
    [amount, currency]
  );

  const formatAmount = useCallback((value: number | null) => {
    if (value === null) return '-';
    return formatNumberWithCommas(value);
  }, []);

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {showOriginal && (
        <div className="text-sm text-muted-foreground">
          مبلغ وارد شده: {formatAmount(amount)} {getPersianCurrencyName(currency)}
        </div>
      )}
      <div className="font-medium">مبلغ به دلار: {formatAmount(usdAmount)} $</div>
    </div>
  );
};

export default memo(PriceDisplayCard);
