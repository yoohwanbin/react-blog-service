import { Calendar } from '@/components/Atoms/ui/calendar';
import { useState } from 'react';

const CalendarCustom = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="rounded-md border h-96"
    />
  );
};

export default CalendarCustom;
