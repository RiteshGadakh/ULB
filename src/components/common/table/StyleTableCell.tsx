import { Theme } from '@emotion/react';
import { SxProps, TableCell, TableCellProps } from '@mui/material';
import React, { ReactNode } from 'react';
import dayjs from 'dayjs';

interface StyleTableCellProps extends TableCellProps {
    children?: ReactNode;
    formatDate?: boolean;
    textOverflow?: boolean;
    dateFormat?: 'short' | 'long' | string; // string allows custom dayjs format
    sx?: SxProps<Theme>;
}

const StyleTableCell: React.FC<StyleTableCellProps> = ({
    children,
    formatDate = false,
    textOverflow = true,
    dateFormat = 'DD MMM YYYY', // default short format
    sx = {},
    ...props
}) => {
    const formatDateValue = (date: string | number | Date) => {
        const parsed = dayjs(date);
        if (!parsed.isValid()) return 'Invalid Date';

        // Determine format
        let formatStr: string;
        if (dateFormat === 'short') formatStr = 'DD MMM YYYY';
        else if (dateFormat === 'long') formatStr = 'ddd, DD MMM YYYY';
        else formatStr = dateFormat; // custom format

        return parsed.format(formatStr);
    };

    let content = children;

    if (
        formatDate &&
        (typeof children === 'string' || typeof children === 'number' || children instanceof Date)
    ) {
        content = formatDateValue(children);
    }

    return (
        <TableCell
            sx={{
                overflow: textOverflow ? 'hidden' : 'visible',
                textOverflow: textOverflow ? 'ellipsis' : 'clip',
                whiteSpace: 'nowrap',
                ...sx,
            }}
            {...props}
        >
            {content}
        </TableCell>
    );
};

export default StyleTableCell;
