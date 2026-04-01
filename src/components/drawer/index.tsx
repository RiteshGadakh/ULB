import { Suspense, useCallback, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import { Box, Button, Drawer, Typography } from '@mui/material';
import { Close } from '@mui/icons-material';

import type { RootState } from '@redux/store';
import MapDrawerComponents from './MapDrawerComponents';
import { closeDrawer } from '@redux/reducer/drawerSlice';
import ResponsiveEllipsisTitle from '@components/common/ResponsiveEllipsisTitle';
import CustomLoaderText from '@components/common/loader/CustomLoaderText';

const CommonDrawerComponent = () => {
    const { isFullScreen, drawerWidth, open, drawerType, title } = useSelector((state: RootState) => state.drawer);
    const DrawerComponents = drawerType ? MapDrawerComponents[drawerType] : null;
    const dispatch = useDispatch();
    const DEFAULT_DRAWER_WIDTH = 1400;

    const drawerWidthMapping = useMemo(() => ({
        xl: 1200,
        lg: 1000,
        md: 800,
        sm: 600,
    }), []);

    const getDrawerWidth = useCallback(() => {
        if (isFullScreen) return '100%';
        if (drawerWidth) return drawerWidthMapping[drawerWidth] || DEFAULT_DRAWER_WIDTH;
        return DEFAULT_DRAWER_WIDTH;
    }, [isFullScreen, drawerWidth, drawerWidthMapping]);

    const handleClose = useCallback(() => {
        dispatch(closeDrawer());
    }, [dispatch]);

    return (
        <Drawer anchor="right" open={open}
            slotProps={{
                paper: { sx: { maxWidth: getDrawerWidth(), width: '100%', boxShadow: 6, overflowY: 'unset', backgroundColor: 'background.paper', }, },
                backdrop: { sx: { backdropFilter: "blur(4px) sepia(8%)", backgroundColor: "rgba(0, 0, 0, 0.51)", }, },
            }}
        >
            <Box>
                <Box sx={{ bgcolor: 'primary.main', color: 'white', px: 2, height: 55, display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: 4, zIndex: 2, }} >
                    <ResponsiveEllipsisTitle title={title || ''} color="white" />
                    <Button onClick={handleClose} variant="contained" color="error" endIcon={<Close />}  > Close </Button>
                </Box>
                {DrawerComponents ? (
                    <Suspense fallback={<CustomLoaderText height={'100vh'} />}>
                        <DrawerComponents />
                    </Suspense>
                ) : (
                    <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
                        <Typography variant="h6" color="text.secondary" textAlign="center">
                            No component found for key: <strong>{drawerType || 'undefined'}</strong>
                        </Typography>
                        <Typography variant="body2" color="text.secondary" textAlign="center">
                            Please check your drawer configuration or mapping.
                        </Typography>
                        <Button
                            variant="outlined"
                            color="error"
                            onClick={() => dispatch(closeDrawer())}
                            endIcon={<Close />}
                        >
                            Cancel
                        </Button>
                    </Box>
                )}
            </Box>
        </Drawer>
    );
};

export default CommonDrawerComponent;
