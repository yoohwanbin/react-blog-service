import { formatDate } from '@/utils/formatDate';

const DateText = ({ customDate }: { customDate?: string }) => (
  <span>{formatDate(customDate)}</span>
);

export default DateText;
