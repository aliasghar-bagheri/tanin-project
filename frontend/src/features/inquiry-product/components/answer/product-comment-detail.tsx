import { ReactNode } from 'react';

interface IProductCommentDetail {
  label: string;
  value: ReactNode;
}

export default function ProductCommentDetail({ value, label }: IProductCommentDetail) {
  return (
    <div className="text-gray-500">
      {label}: <span className="text-gray-900">{value}</span>
    </div>
  );
}
