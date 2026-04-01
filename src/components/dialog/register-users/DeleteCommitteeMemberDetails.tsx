import React, { useState } from "react";
import {
    Button,
    DialogContent,
    Typography,
    Box,
    Stack,
    useTheme,
    alpha,
    Paper,
    Alert
} from "@mui/material";
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import { useDispatch, useSelector } from "react-redux";
import { closeDialog } from "@redux/reducer/dialogSlice";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { RootState } from "@redux/store";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import GlobalDialogContent from "../GlobalDialogContent";
import { DeleteCommitteeMemberservice } from "@utils/services/committe.member.service";
import { CommitteeMember } from "@utils/dto/module/commitee-member.type";

const DeleteCommitteeMemberDetails = () => {
    const theme = useTheme();
    const dispatch = useDispatch();

    // Typed Selector
    const payload: CommitteeMember | null = useSelector((state: RootState) => state.dialog.payload);
    const moduleRefresh = useSelector((state: RootState) => state.refresh.commitee);

    const [loading, setLoading] = useState(false);

    const handleClose = () => {
        if (!loading) dispatch(closeDialog());
    };

    const handleDelete = async () => {
        if (!payload?.id) return;

        setLoading(true);
        try {
            const payloadData = { id: payload.id };
            const { code, message } = await DeleteCommitteeMemberservice(payloadData);

            if (code === 200) {
                dispatch(closeDialog());
                dispatch(setModuleRefresh({ moduleName: 'commitee', refresh: !moduleRefresh }));
                dispatch(showSnackbar({ type: "success", message: message }));
            } else {
                dispatch(showSnackbar({ type: "error", message: message }));
            }
        } catch (error) {
            dispatch(showSnackbar({ type: "error", message: "An unexpected error occurred." }));
        } finally {
            setLoading(false);
        }
    };

    return (
        <GlobalDialogContent
            dialogBody={
                <DialogContent sx={{ p: 0 }}>
                    <Box sx={{ p: 3, textAlign: 'center' }}>

                        {/* 1. Animated Icon Container */}
                        <Box
                            sx={{
                                width: 72,
                                height: 72,
                                borderRadius: '50%',
                                bgcolor: alpha(theme.palette.error.main, 0.1),
                                color: theme.palette.error.main,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 20px auto',
                                border: `4px solid ${alpha(theme.palette.error.main, 0.05)}`,
                            }}
                        >
                            <DeleteOutlineIcon sx={{ fontSize: 36 }} />
                        </Box>

                        <Typography variant="h5" fontWeight={700} gutterBottom>
                            Delete Member?
                        </Typography>

                        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                            You are about to permanently remove the following member from the committee:
                        </Typography>

                        {/* 2. Highlighted Target Name */}
                        <Paper
                            elevation={0}
                            sx={{
                                bgcolor: alpha(theme.palette.primary.main, 0.08),
                                py: 1.5,
                                px: 2,
                                mb: 3,
                                borderRadius: 2,
                                border: `1px dashed ${theme.palette.primary.main}`
                            }}
                        >
                            <Typography variant="subtitle1" fontWeight={600} color="primary.main">
                                {payload?.name || "Unknown Member"} |  {payload?.status}
                            </Typography>
                        </Paper>

                        {/* 3. Warning Strip */}
                        <Alert
                            severity="info"
                            icon={<WarningAmberRoundedIcon fontSize="small" />}
                            sx={{
                                color: 'secondary.main',
                                justifyContent: 'center',
                                alignItems: 'center',
                                border: 'none', // Alerts sometimes have borders, this removes it to match your look
                                '& .MuiAlert-icon': {
                                    color: 'secondary.main',
                                    padding: 0,
                                    mr: 1
                                }
                            }}
                        >
                            <Typography variant="caption" fontWeight={600}>
                                This action cannot be undone.
                            </Typography>
                        </Alert>
                    </Box>
                </DialogContent>
            }
            dialogFooter={
                <Button
                    onClick={handleDelete}
                    variant="contained"
                    color="error"
                    disabled={loading}
                    startIcon={!loading && <DeleteOutlineIcon />}
                >
                    {loading ? "Deleting..." : "Delete Member"}
                </Button>
            }
        />
    );
};

export default DeleteCommitteeMemberDetails;