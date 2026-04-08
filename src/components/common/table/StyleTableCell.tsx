import type { Theme } from '@emotion/react';
import { type SxProps, TableCell, type TableCellProps } from '@mui/material';
import React, { type ReactNode } from 'react';

interface StyleTableCellProps extends TableCellProps {
    children?: ReactNode;
    formatDate?: boolean;
    textOverflow?: boolean;
    dateFormat?: string;
    sx?: SxProps<Theme>;
}

const StyleTableCell: React.FC<StyleTableCellProps> = ({
    children,
    formatDate = false,
    textOverflow = true,
    dateFormat = 'short',
    sx = {},
    ...props
}) => {
    const formatDateValue = (date: Date | string | number) => {
        const parsedDate = date instanceof Date ? date : new Date(date);

        if (isNaN(parsedDate.getTime())) return 'Invalid Date';

        // Format: DD-MM-YYYY
        const day = parsedDate.getDate().toString().padStart(2, '0');
        const month = (parsedDate.getMonth() + 1).toString().padStart(2, '0');
        const year = parsedDate.getFullYear();

        return `${day}/${month}/${year}`;
    };


    let content = children;

    if (formatDate && (typeof children === 'string' || typeof children === 'number' || children instanceof Date)) {
        const date = new Date(children);
        content = isNaN(date.getTime()) ? 'Invalid Date' : formatDateValue(date);
    }

    return (
        <TableCell
            sx={{
                overflow: textOverflow ? 'hidden' : 'visible',
                textOverflow: textOverflow ? 'ellipsis' : 'clip',
                whiteSpace: 'nowrap',
                border: '1px solid',
                // borderRight: '1px solid',
                borderColor: 'grey.300',
                ...sx,
            }}
            {...props}
        >
            {content}
        </TableCell>
    );
};

export default StyleTableCell;
