import localFont from 'next/font/local';

// Vazir Matn font
export const vazirMatnFont = localFont({
  src: [
    {
      path: '../../../public/fonts/vazir-matn/Vazirmatn-Bold.woff2',
      style: 'normal',
      weight: '700',
    },
    {
      path: '../../../public/fonts/vazir-matn/Vazirmatn-SemiBold.woff2',
      style: 'normal',
      weight: '600',
    },
    {
      path: '../../../public/fonts/vazir-matn/Vazirmatn-Medium.woff2',
      style: 'normal',
      weight: '500',
    },
    {
      path: '../../../public/fonts/vazir-matn/Vazirmatn-Regular.woff2',
      style: 'normal',
      weight: '400',
    },
    {
      path: '../../../public/fonts/vazir-matn/Vazirmatn-Light.woff2',
      style: 'normal',
      weight: '300',
    },
  ],
  display: 'swap',
  style: 'normal',
  variable: '--font-vazir-matn',
});
