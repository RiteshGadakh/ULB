import { Button, ButtonProps, IconButton, SxProps, Theme, Tooltip } from '@mui/material';
import React from 'react';

interface CommonIconButtonProps {
    icon: React.ReactNode;
    tooltip: React.ReactNode | string;
    onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
    onMouseEnter?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    onMouseLeave?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    onFocus?: (event: React.FocusEvent<HTMLButtonElement>) => void;
    onBlur?: (event: React.FocusEvent<HTMLButtonElement>) => void;
    colorTheme?: 'edit' | 'delete' | 'view' | 'reset' | 'revise';
    sx?: SxProps<Theme>;
    edge?: 'start' | 'end' | false;
    disabled?:boolean
}


interface CommonButtonProps extends ButtonProps {
    color?: 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning';
    variant?: 'text' | 'outlined' | 'contained';
    startIcon?: React.ReactNode;
    endIcon?: React.ReactNode;
    tooltip?: string;
    children: React.ReactNode;
}

const themeStyles = {
    edit: {
        color: '#388e3c',
        borderColor: '#e8f5e9',
        '&:hover': { backgroundColor: '#c8e6c9' },
    },
    delete: {
        color: '#d32f2f',
        borderColor: '#ffebee',
        '&:hover': { backgroundColor: '#ffcdd2' },
    },
    view: {
        color: '#1976d2',
        borderColor: '#e3f2fd',
        '&:hover': { backgroundColor: '#bbdefb' },
    },
    reset: {
        color: '#256072',
        borderColor: '#f2f5fa',
        '&:hover': { backgroundColor: '#f2f5fa' },
    },
    revise: {
        color: '#9c27b0',
        borderColor: '#f2f5fa',
        '&:hover': { backgroundColor: '#9c27b01c' },
    },
};


export const CommonIconButton: React.FC<CommonIconButtonProps> = ({ icon, tooltip, onClick, colorTheme = 'edit', sx, onMouseEnter, onMouseLeave, onFocus, onBlur, disabled, edge }) => {
    return (
        <Tooltip title={tooltip} arrow>
            <IconButton
                onClick={onClick}
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                onFocus={onFocus}
                onBlur={onBlur}
                disabled={disabled}
                edge={edge}
                sx={{
                    borderRadius: '20%',
                    padding: 0.5,
                    border: '2px solid',
                    ...(themeStyles[colorTheme] || {}),
                    ...sx,
                }}
            >
                {icon}
            </IconButton>
        </Tooltip>
    );
};


export const CommonButton: React.FC<CommonButtonProps> = ({ color = 'primary', variant = 'outlined', startIcon, endIcon, tooltip, children, ...rest }) => {
    const button = (
        <Button
            color={color}
            variant={variant}
            startIcon={startIcon}
            endIcon={endIcon}
            {...rest}
        >
            {children}
        </Button>
    );

    return tooltip ? <Tooltip arrow title={tooltip}>{button}</Tooltip> : button;
};
