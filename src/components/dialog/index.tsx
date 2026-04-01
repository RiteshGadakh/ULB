import { Suspense, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

import { AppBar, Box, Button, Dialog, IconButton, Toolbar, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import { type RootState } from "@redux/store";
import { closeDialog } from "@redux/reducer/dialogSlice";
import MapDialogComponents from "./MapDialogComponents";
import { Close } from "@mui/icons-material";
import CustomLoaderText from "@components/common/loader/CustomLoaderText";

const CommonDialogComponent = () => {
    const dispatch = useDispatch();
    const { isOpen, isFullScreen, title, size = "md", dialogType } = useSelector((state: RootState) => state.dialog);
    const DialogComponent = dialogType ? MapDialogComponents[dialogType] : null;

    const handleClose = useCallback(() => {
        dispatch(closeDialog());
    }, [dispatch]);

    return (
        <Dialog
            open={isOpen}
            fullScreen={isFullScreen}
            fullWidth
            maxWidth={size as "xs" | "sm" | "md" | "lg" | "xl"}
            slotProps={{
                paper: { sx: { borderRadius: isFullScreen ? 0 : 2, boxShadow: 5, overflowY: "unset", }, },
                backdrop: { sx: { backdropFilter: "blur(4px) sepia(8%)", backgroundColor: "rgba(0, 0, 0, 0.51)", }, },
            }}
        >
            {isFullScreen && (
                <AppBar elevation={7} sx={{ position: "relative", height: 59 }}>
                    <Toolbar sx={{ justifyContent: "space-between" }}>
                        <Typography variant="h5" fontWeight="h4.fontWeight">
                            {title}
                        </Typography>
                        <IconButton edge="start" color="inherit" onClick={handleClose}>
                            <CloseIcon />
                        </IconButton>
                    </Toolbar>
                </AppBar>
            )}
            <Suspense fallback={<CustomLoaderText height={'50vh'} />}>
                {DialogComponent ?
                    (
                        <DialogComponent />
                    ) : (
                        <>
                            {isOpen &&
                                <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
                                    <Typography variant="h6" color="text.secondary" textAlign="center">
                                        No component found for key: <strong>{dialogType || 'undefined'}</strong>
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" textAlign="center">
                                        Please check your drawer configuration or mapping.
                                    </Typography>
                                    <Button
                                        sx={{ borderRadius: 3 }}
                                        variant="outlined"
                                        color="error"
                                        onClick={() => handleClose()}
                                        endIcon={<Close />}
                                    >
                                        Cancel
                                    </Button>
                                </Box>}
                        </>)}
            </Suspense>
        </Dialog>
    );
};

export default CommonDialogComponent;
