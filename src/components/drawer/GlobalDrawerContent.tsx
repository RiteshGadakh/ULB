import React, { useCallback } from 'react';
import { Box, Button, SxProps, useTheme } from '@mui/material';
import { Close } from '@mui/icons-material';
import { useDispatch } from 'react-redux';

import { closeDrawer } from '@redux/reducer/drawerSlice';
import { Theme } from '@emotion/react';
import { closeDialog } from '@redux/reducer/dialogSlice';

type GlobalDrawerContentProps = {
    drawerBody: React.ReactNode;
    drawerFooter?: React.ReactNode;
    isShowDrawerFooter?: boolean;
    DrawerContentStyles?: SxProps<Theme>;
};

const GlobalDrawerContent: React.FC<GlobalDrawerContentProps> = ({ drawerBody, drawerFooter, isShowDrawerFooter = true, DrawerContentStyles = {}, }) => {
    const dispatch = useDispatch();
    const theme = useTheme();

    const handleClose = useCallback(() => {
        dispatch(closeDrawer());
        dispatch(closeDialog());
    }, [dispatch]);

    return (
        <Box sx={{ backgroundColor: 'background.default', display: 'flex', flexDirection: 'column', height: '100vh' }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 59px)', maxHeight: 'calc(100vh - 59px)', ...DrawerContentStyles, }}>
                <Box sx={{ flex: '1 1', overflowY: 'auto', py: 1.5 }}>
                    {drawerBody}
                </Box>
                {isShowDrawerFooter && (
                    <Box sx={{ borderTop: `1px solid ${theme.palette.divider}`, px: 2, py: 1, bgcolor: 'grey.100', position: 'sticky', bottom: 0, zIndex: 2, display: 'flex', justifyContent: 'flex-end', gap: 1.5, }} >
                        <Button variant="outlined" color="error" onClick={handleClose} endIcon={<Close />}  > Cancel </Button>
                        {drawerFooter}
                    </Box>
                )}
            </Box>
        </Box>
    );
};

export default GlobalDrawerContent;
