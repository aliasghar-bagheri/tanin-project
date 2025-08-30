import Image from 'next/image';

interface ILogoProps {
  width?: number;
  height?: number;
  className?: string;
}

export default function Logo({ width = 120, height = 89, className = '' }: ILogoProps) {
  return (
    <Image src="/images/logo.png" width={width} height={height} alt="logo" className={className} />
  );
}
