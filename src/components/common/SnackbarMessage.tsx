import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { hideSnackbar } from '@redux/reducer/snackbarMessageSlice';
import type { RootState } from '@redux/store';

import { Slide, IconButton, Typography, Box, Paper } from '@mui/material';
import { Close, CheckCircle, Error, Info, Warning } from '@mui/icons-material';

const iconMap = {
    success: {
        icon: <CheckCircle sx={{ color: '#00C853', fontSize: 22 }} />,
        bg: '#E6F4EA',
        colors: '#00C853'
    },
    error: {
        icon: <Error sx={{ color: '#D32F2F', fontSize: 22 }} />,
        bg: '#FDECEA',
        colors: '#D32F2F'
    },
    warning: {
        icon: <Warning sx={{ color: '#F57C00', fontSize: 22 }} />,
        bg: '#FFF4E5',
        colors: '#F57C00'
    },
    info: {
        icon: <Info sx={{ color: '#0288D1', fontSize: 22 }} />,
        bg: '#E1F5FE',
        colors:'#0288D1'
    },
};

const AUTO_HIDE_DURATION = 3000;

const SnackbarMessage = () => {
    const dispatch = useDispatch();
    const { messages } = useSelector((state: RootState) => state.snackbar);
    const [openIds, setOpenIds] = useState<number[]>([]);

    useEffect(() => {
        const newMessages = messages.filter((msg) => !openIds.includes(msg.id));
        if (newMessages.length > 0) {
            newMessages.forEach((msg) => {
                setOpenIds((prev) => [...prev, msg.id]);
                setTimeout(() => {
                    handleClose(msg.id);
                }, AUTO_HIDE_DURATION);
            });
        }
    }, [messages]);

    const handleClose = (id: number) => {
        setOpenIds((prev) => prev.filter((i) => i !== id));
        dispatch(hideSnackbar(id));
    };

    return (
        <Box
            sx={{
                position: 'fixed',
                bottom: 24,
                right: 24,
                zIndex: 1500,
                display: 'flex',
                flexDirection: 'column',
                justifyContent:'center',
                gap: 2,
            }}
        >
            {messages.map((msg) => {
                const { icon, bg, colors } = iconMap[msg.type] || iconMap.info;
                const isOpen = openIds.includes(msg.id);

                return (
                    <Slide key={msg.id} direction="up" in={isOpen} mountOnEnter unmountOnExit>
                        <Paper
                            elevation={6}
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2,
                                px: 1,
                                borderLeft: `4px solid ${colors}`,
                                py: 1,
                                borderRadius: 2,
                                bgcolor: 'background.paper',
                                minWidth: 300,
                                maxWidth:450,
                                boxShadow: '0px 4px 20px rgba(0,0,0,0.1)',
                            }}
                        >
                            <Box
                                sx={{
                                    width: 36,
                                    height: 36,
                                    minWidth: 36,
                                    bgcolor: bg,
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                {icon}
                            </Box>

                            <Typography sx={{ flex: 1, fontWeight: 500, fontSize: 14 }}>
                                {msg.message}
                            </Typography>

                            <IconButton
                                size="small"
                                onClick={() => handleClose(msg.id)}
                                sx={{ color: 'text.secondary' }}
                            >
                                <Close fontSize="small" />
                            </IconButton>
                        </Paper>
                    </Slide>
                );
            })}
        </Box>
    );
};

export default SnackbarMessage;
