interface IUserRegisteredInquiry {
  user_id: number;
  user_name: string;
}

interface ITechnicalCode {
  tecnical_code: string;
}

interface ISystemReports {
  month: string;
  month_name: string;
  month_number: number;
  status_breakdown: {
    under_review: number;
    rejected: number;
    confirmed: number;
    purchased: number;
  };
  total_inquiries: number;
  year: number;
}

export { type IUserRegisteredInquiry, type ITechnicalCode, type ISystemReports };
