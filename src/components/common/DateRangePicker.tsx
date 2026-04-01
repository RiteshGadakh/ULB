import React, { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs, { Dayjs } from 'dayjs';

interface DateRangePickerProps {
    onChange: (startDate: any, endDate: any) => void;
    resetTrigger?: boolean;
    start_date?: string | Dayjs | null;
    end_date?: string | Dayjs | null
}

const DateRangePicker: React.FC<DateRangePickerProps> = ({ onChange, resetTrigger, start_date, end_date }) => {
    const [startDate, setStartDate] = useState<any>(start_date ? dayjs(start_date) : null);
    const [endDate, setEndDate] = useState<any>(end_date ? dayjs(end_date) : null);

    const handleStartDateChange = (date: any) => {
        setStartDate(date);
        if (date && endDate && date > endDate) setEndDate(null);
        hanelDateChange(date, endDate);
    };

    const handleEndDateChange = (date: any) => {
        setEndDate(date);
        hanelDateChange(startDate, date);
    };

    const hanelDateChange = (startDate: any, endDate: any) => {
        onChange(
            startDate ? startDate.format("YYYY-MM-DD") : null,
            endDate ? endDate.format("YYYY-MM-DD") : null
        );
    };

    // 🔹 Sync internal state with props
    useEffect(() => {
        setStartDate(start_date ? dayjs(start_date) : null);
    }, [start_date]);

    useEffect(() => {
        setEndDate(end_date ? dayjs(end_date) : null);
    }, [end_date]);

    // Reset trigger
    useEffect(() => {
        if (resetTrigger) {
            setStartDate(null);
            setEndDate(null);
            onChange(null, null);
        }
    }, [resetTrigger]);

    return (
        <Box display="flex" alignItems="center">
            <DatePicker
                label="Start Date"
                format="DD-MM-YYYY"
                value={startDate}
                onChange={handleStartDateChange}
                slotProps={{
                    textField: { fullWidth: true, size: "small" },
                }}
            />
            <Box mx={1}>to</Box>
            <DatePicker
                label="End Date"
                format="DD-MM-YYYY"
                value={endDate}
                minDate={startDate}
                onChange={handleEndDateChange}
                slotProps={{
                    textField: { fullWidth: true, size: "small" },
                }}
            />
        </Box>
    );
};


export default DateRangePicker;