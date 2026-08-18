import React, { useEffect, useState } from 'react';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDateFns} from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

const MonthYearInterval = ({ data, setData }) => {
  const currentDate = new Date();
  const [startDate, setStartDate] = useState(new Date(currentDate.getFullYear() - 1, currentDate.getMonth(), currentDate.getDate()));
  const [endDate, setEndDate] = useState(currentDate);

  useEffect(() => {
    const filteredData = data?.filter(item => {
      const itemDate = new Date(item.year, item.month - 1, 1); // Constructing date with month and year from the data

      startDate.setHours(0, 0, 0, 0);
      endDate.setHours(0, 0, 0, 0);

      return itemDate >= startDate && itemDate <= endDate;
    });

    setData(filteredData || []);
  }, [startDate, endDate, data, setData]);

  return (
    <div>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <DemoContainer components={['DatePicker']}>
          <DatePicker
            views={['year', 'month']}
            label="Start Month/Year"
            value={startDate}
            onChange={(date) => setStartDate(date)}
            format='MM/yyyy'
          />

          <DatePicker
            views={['year', 'month']}
            label="End Month/Year"
            value={endDate}
            onChange={(date) => setEndDate(date)}
            format='MM/yyyy'
          />
        </DemoContainer>
      </LocalizationProvider>
    </div>
  );
};

export default MonthYearInterval;
