import React, { useEffect, useState } from 'react';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDateFns} from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';


const TimePeriod = ({data , setData}) => {
 
  const currentDate = new Date();
  const [startDate, setStartDate] = useState(new Date( currentDate.getFullYear() - 1,currentDate.getMonth(),currentDate.getDate()     ) );
  const [endDate, setEndDate] = useState(currentDate);

  useEffect(()=>{
    const filteredData = data?.filter(item => {

    const itemDate = new Date(item.date_of_transaction);

    itemDate.setHours(0, 0, 0, 0);
    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(0, 0, 0, 0);

      return itemDate >= startDate && itemDate <= endDate;
    });
setData(filteredData || [])
  },[startDate,endDate ])

  return (
    <div>
     <LocalizationProvider dateAdapter={AdapterDateFns}>
      <DemoContainer components={['DatePicker']}>

        <DatePicker
          label="Start Date"
          value={startDate}
          onChange={(date) => setStartDate(date)}
          format='dd/MM/yyyy'
         
        />

        <DatePicker
          label="End Date"
          value={endDate}
          onChange={(date) => setEndDate(date)}
          format='dd/MM/yyyy'

        />
</DemoContainer>
</LocalizationProvider>
    
    </div>
  );
};

export default TimePeriod;
