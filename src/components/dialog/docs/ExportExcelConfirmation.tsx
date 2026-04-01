import React, { useCallback, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Box, Typography, CircularProgress } from '@mui/material';
import { RootState } from '../../../redux/store';
import GlobalDialogContent from '../GlobalDialogContent';
import { closeDialog } from '../../../redux/reducer/dialogSlice';
import SaveAltIcon from '@mui/icons-material/SaveAlt';
import { ImportTandaExcelService } from '@utils/services/tanda.service';
import { showSnackbar } from '@redux/reducer/snackbarMessageSlice';

const ImportExcelConfirmationDialog: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const { payload } = useSelector((state: RootState) => state.dialog);

    const importExcelList = useCallback(async () => {
        if (!payload) {
            dispatch(showSnackbar({ type: 'error', message: 'Invalid request data.' }));
            return;
        }

        try {
            setLoading(true);

            const response = await ImportTandaExcelService(payload);

            if (response?.data) {
                const blob = new Blob([response.data], {
                    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                });

                const url = window.URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = 'Tanda_Samiti_List.xlsx';
                document.body.appendChild(link);
                link.click();
                link.remove();
                window.URL.revokeObjectURL(url);

                dispatch(showSnackbar({
                    type: 'success',
                    message: 'Excel downloaded successfully.',
                }));

                dispatch(closeDialog());
            } else {
                throw new Error('Empty response');
            }
        } catch (error) {
            dispatch(showSnackbar({
                type: 'error',
                message: 'Failed to download Excel.',
            }));
        } finally {
            setLoading(false);
        }
    }, [payload, dispatch]);


    return (
        <Box>
            <GlobalDialogContent
                dialogBody={
                    <Box
                        sx={{
                            p: 2,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 2,
                            textAlign: 'center',
                        }}
                    >
                        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                            Confirm Import
                        </Typography>

                        <Typography variant="body1" sx={{ color: '#757575' }}>
                            Are you sure you want to generate/import the Excel list for
                            <strong> {payload?.label || 'Tanda'} </strong>
                            with the applied filters?
                        </Typography>
                    </Box>
                }
                dialogFooter={
                    <Button
                        variant="contained"
                        color="success"
                        endIcon={
                            loading
                                ? <CircularProgress size={16} color="inherit" />
                                : <SaveAltIcon fontSize="small" />
                        }
                        onClick={importExcelList}
                        disabled={loading}
                    >
                        {loading ? 'Processing...' : 'Import Excel'}
                    </Button>
                }
            />
        </Box>
    );
};

export default ImportExcelConfirmationDialog;
