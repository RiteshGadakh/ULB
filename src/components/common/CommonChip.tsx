import React, { FC, ReactElement } from 'react';
import { Chip, ChipProps } from '@mui/material';

interface CommonChipProps extends Omit<ChipProps, 'label' | 'color'> {
    label: string;
    color?: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';
    onClick?: () => void;
    icon?: ReactElement;
}
const CommonChip: FC<CommonChipProps> = ({ label, color = 'default', icon, onClick, sx, ...rest }) => {
    return (
        <Chip
            label={label}
            icon={icon}
            size="small"
            color={color}
            variant="outlined"
            sx={{
                textTransform: 'capitalize',
                cursor: onClick ? 'pointer' : 'default',
                ...sx,
            }}
            onClick={onClick}
            {...rest}
        />
    );
};

export default CommonChip;
