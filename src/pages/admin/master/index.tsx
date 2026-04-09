import React from 'react';
import { Box, Grid, Paper, Typography, Stack, alpha, SvgIconProps } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
    Engineering,
    MenuBook,
    Badge,
    DirectionsCar,
    Foundation,
    Opacity,
    SettingsInputComponent,
    AccountBalance,
    Comment,
    ArrowForward,
    Settings,
    EditLocation,
    Lightbulb
} from '@mui/icons-material';
import { NAVIGATE_MASTER } from '@constant/urls.config';
import PageHead from '@components/common/page/PageHead';
import PageContent from '@components/common/page/PageContent';

const MASTER_CARDS = [
    {
        id: "panel-contractors",
        title: "Contractors",
        icon: <Engineering />,
        description: "PWD, EPF, ESIC, PAN, GST compliance",
        gradient: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)", // Blue
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.CONTRACTORS_MASTER}`,
    },
    {
        id: "manpower",
        title: "Manpower",
        icon: <Badge />,
        description: "Staffing approvals and deployment tracking",
        gradient: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)", // Purple
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.MANPOWER_MASTER}`,
    },
    {
        id: "panel-acts",
        title: "Acts & Rules",
        icon: <MenuBook />,
        description: "Government acts, municipal rules, PWD SOR",
        gradient: "linear-gradient(135deg, #ec4899 0%, #be185d 100%)", // Pink
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.ACTS_MASTER}`,
    },
    {
        id: "panel-officers",
        title: "Authority",
        icon: <Badge />,
        description: "CMO, Executive Engineers, and HOD Directory",
        gradient: "linear-gradient(135deg, #10b981 0%, #047857 100%)", // Emerald
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.AUTHORITY_MASTER}`,
    },
    {
        id: "panel-vehicles",
        title: "Vehicles",
        icon: <DirectionsCar />,
        description: "Department vehicles, fuel & maintenance",
        gradient: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)", // Amber
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.VEHICAL_MASTER}`,
    },
    {
        id: "panel-assets",
        title: "Fixed Assets",
        icon: <Foundation />,
        description: "Buildings, machinery, and office furniture",
        gradient: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)", // Cyan
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.ASSETS_MASTER}`,
    },
    {
        id: "panel-water",
        title: "Water Tanks",
        icon: <Opacity />,
        description: "OHTs, reservoir maintenance and monitoring",
        gradient: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)", // Sky
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.WATERTANK_MASTER}`,
    },
    {
        id: "panel-pump",
        title: "Pumps",
        icon: <SettingsInputComponent />,
        description: "Pump details, codes, and repair tracking",
        gradient: "linear-gradient(135deg, #6366f1 0%, #4338ca 100%)", // Indigo
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.POWERPUMP_MASTER}`,
    },
    {
        id: "panel-grants",
        title: "Grants",
        icon: <AccountBalance />,
        description: "Mayor & Councillor Fund tracking and reports",
        gradient: "linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)", // Rose
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.GRANT_MASTER}`,
    },
    {
        id: "panel-comments",
        title: "Comments",
        icon: <Comment />,
        description: "Centralized system remarks and feedback",
        gradient: "linear-gradient(135deg, #64748b 0%, #334155 100%)", // Slate
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.COMMENTS_MASTER}`,
    },
    {
        id: "panel-electricity",
        title: "Electricity Meter",
        icon: <Lightbulb />,
        description: "Electricity Meter Master ",
        gradient: "linear-gradient(135deg, #64748b 0%, #334155 100%)", // Slate
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.ELECTRICITY_MASTER}`,
    },

];

const MasterCards = () => {
    const navigate = useNavigate();

    return (
        <PageContent>
            <PageHead
                primary="Masters"
                back={<Settings />}

            />
            <Grid container spacing={2} sx={{ position: 'relative', zIndex: 1., p: 3 }}>
                {MASTER_CARDS.map((card) => (
                    <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={card.id}>
                        <Paper
                            elevation={0}
                            onClick={() => navigate(card.path)}
                            sx={{
                                p: 3,
                                height: '200px',
                                cursor: 'pointer',
                                borderRadius: '24px',
                                position: 'relative',
                                overflow: 'hidden',
                                display: 'flex',
                                flexDirection: 'column',
                                transition: 'all 0.3s ease-in-out',
                                border: '1px solid',
                                borderColor: 'divider',
                                backgroundColor: alpha('#ffffff', 0.8),
                                backdropFilter: 'blur(10px)',
                                '&:hover': {
                                    transform: 'translateY(-8px)',
                                    boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
                                    borderColor: 'primary.main',
                                    '& .arrow-btn': { opacity: 1, transform: 'translateX(0)' },
                                    '& .icon-container': { transform: 'scale(1.1)' }
                                },
                            }}
                        >
                            {/* Background Accent */}
                            <Box sx={{
                                position: 'absolute',
                                top: -20,
                                right: -20,
                                width: 100,
                                height: 100,
                                background: card.gradient,
                                opacity: 0.08,
                                borderRadius: '50%',
                            }} />

                            <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                                <Box className="icon-container" sx={{
                                    width: 48,
                                    height: 48,
                                    borderRadius: '14px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    background: card.gradient,
                                    color: '#fff',
                                    transition: 'transform 0.3s ease',
                                    boxShadow: '0 8px 16px -4px rgba(0,0,0,0.2)'
                                }}>
                                    {card.icon}
                                </Box>
                                <ArrowForward className="arrow-btn" sx={{
                                    opacity: 0,
                                    color: 'primary.main',
                                    transition: 'all 0.3s ease',
                                    transform: 'translateX(-10px)'
                                }} />
                            </Stack>

                            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b', mb: 1, fontSize: '1.1rem' }}>
                                {card.title}
                            </Typography>

                            <Typography variant="body2" sx={{
                                color: '#64748b',
                                fontSize: '0.875rem',
                                lineHeight: 1.5,
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden'
                            }}>
                                {card.description}
                            </Typography>
                        </Paper>
                    </Grid>
                ))}
            </Grid>
        </PageContent>
    );
};

export default MasterCards;