import React from 'react';
import { Box } from '@mui/material';

interface CustomLoaderTextProps {
    height?: string | number; 
}

const CustomLoaderText: React.FC<CustomLoaderTextProps> = ({ height = '60vh' }) => {
    return (
        <Box display="flex" justifyContent="center" alignItems="center" height={height} py={2}>
            <div className="spinner"></div>
        </Box>
    );
};

export default CustomLoaderText;
