import React from 'react';
import { Box, Grid, Paper, Typography, Chip, useTheme, Stack } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { NAVIGATE_ADMIN, NAVIGATE_ADMIN_PAGE, NAVIGATE_MASTER } from '@constant/urls.config';

const MASTER_CARDS = [
    {
        id: "panel-contractors",
        title: "Contractor Documents",
        icon: "👷",
        description: "PWD, EPF, ESIC, PAN, GST compliance",
        tag: "3 Expiring Soon",
        tagColor: "#f59e0b",
        gradient: "linear-gradient(135deg, #60a5fa 0%, #2563eb 100%)", // Blue Gradient
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.CONTRACTORS_MASTER}`,

    },
    {
        id: "manpower",
        title: "Manpower Approval",
        icon: "👷",
        description: "Manppower Approval",
        tag: "3 Expiring Soon",
        tagColor: "#f59e0b",
        gradient: "linear-gradient(135deg, #60a5fa 0%, #2563eb 100%)",
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.MANPOWER_MASTER}`,

    },
    {
        id: "panel-acts",
        title: "Acts / Rules / PWD SOR",
        icon: "📜",
        description: "Government acts, municipal rules, SOR",
        tagColor: "#3b82f6",
        gradient: "linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)", // Purple Gradient
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.ACTS_MASTER}`,
    },
    {
        id: "panel-officers",
        title: "Officers List",
        icon: "👤",
        description: "CMO, Executive Engineers, HODs",
        tag: "84 Officers",
        tagColor: "#10b981",
        gradient: "linear-gradient(135deg, #34d399 0%, #059669 100%)", // Green Gradient
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.OFFICER_MASTER}`,
    },
    {
        id: "panel-vehicles",
        title: "Vehicles",
        icon: "🚗",
        description: "Department vehicles, fuel & maintenance",
        tag: "38 Vehicles",
        tagColor: "#64748b",
        gradient: "linear-gradient(135deg, #fbbf24 0%, #d97706 100%)", // Amber Gradient
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.VEHICAL_MASTER}`,
    },
    {
        id: "panel-assets",
        title: "Fixed Assets",
        icon: "🏗",
        description: "Buildings, machinery, furniture",
        tag: "214 Assets",
        tagColor: "#3b82f6",
        gradient: "linear-gradient(135deg, #22d3ee 0%, #0891b2 100%)", // Cyan Gradient
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.ASSETS_MASTER}`,
    },
    {
        id: "panel-water",
        title: "Water Tanks",
        icon: "💧",
        description: "OHTs, maintenance",
        tag: "2 Frequent Repairs",
        tagColor: "#ef4444",
        gradient: "linear-gradient(135deg, #f472b6 0%, #db2777 100%)", // Pink Gradient
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.WATERTANK_MASTER}`,
    },
    {
        id: "panel-pump",
        title: "Power Pumps",
        icon: "🔩",
        description: "Pump details, codes, and maintenance tracking",
        tag: "Active Pumps",
        tagColor: "#0ea5e9",
        gradient: "linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)",
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.POWERPUMP_MASTER}`,
    },
    {
        id: "panel-grants",
        title: "Grant Register",
        icon: "🏦",
        description: "Mayor Fund & Councillor Fund tracking and exports",
        tag: "9 Active Grants",
        tagColor: "#3b82f6",
        gradient: "linear-gradient(135deg, #fb7185 0%, #e11d48 100%)", // Rose Gradient
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.GRANT_MASTER}`,
        fullWidth: false,
    },
    {
        id: "panel-comments",
        title: "Comment Master",
        icon: "📝",
        description: "Create, manage, and monitor all system comments and remarks in one place",
        tag: "9 Active Comments",
        tagColor: "#10b981",
        gradient: "linear-gradient(135deg, #34d399 0%, #059669 100%)",
        path: `/admin${NAVIGATE_MASTER.MASTERS}${NAVIGATE_MASTER.COMMENTS_MASTER}`,
        fullWidth: false,
    }
];
const MasterCards = () => {
    const navigate = useNavigate();

    return (
        <Box sx={{ p: 4, backgroundColor: "#f8fafc", minHeight: "100vh", }}>
            <Box sx={{ mb: 4, position: 'relative' }}>
                <Stack direction="column" spacing={1} sx={{ position: 'relative', zIndex: 1 }}>
                    <Typography
                        variant="h3"
                        sx={{
                            fontWeight: 900,
                            fontSize: 35,
                            color: "#0f172a",
                            letterSpacing: "-0.04em",
                            lineHeight: 1.1,
                        }}
                    >
                        Master Control
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                        <Typography
                            variant="body1"
                            sx={{
                                color: '#6366f1',
                                maxWidth: '800px',
                                lineHeight: 1.5,
                                position: 'relative',
                                pl: 2,
                                borderLeft: '3px solid #e2e8f0',
                                '& span': { color: '#0f172a', fontWeight: 600 }
                            }}
                        >
                            <span>Centralized management for municipal records, compliance protocols, and departmental assets</span>.
                        </Typography>
                    </Box>
                </Stack>
            </Box>

            <Grid container spacing={3}>
                {MASTER_CARDS.map((card) => (
                    <Grid size={{ xs: 12, md: card.fullWidth ? 12 : 3 }} key={card.id}>
                        <Paper
                            elevation={0}
                            onClick={() => navigate(card.path)}
                            sx={{
                                p: 2,
                                height: '100%',
                                cursor: 'pointer',
                                borderRadius: '24px',
                                position: 'relative',
                                overflow: 'hidden',
                                backgroundColor: '#ffffff',
                                border: '1px solid #e2e8f0',
                                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                '&:hover': {
                                    transform: 'translateY(-10px)',
                                    boxShadow: '0 30px 60px -12px rgba(50, 50, 93, 0.15), 0 18px 36px -18px rgba(0, 0, 0, 0.2)',
                                    borderColor: 'transparent',
                                    '& .icon-bg': {
                                        transform: 'scale(1.8)',
                                        opacity: 0.3,
                                    },
                                    '& .arrow-icon': {
                                        opacity: 1,
                                        right: '20px'
                                    }
                                },
                            }}
                        >
                            {/* Decorative Gradient Background Blur */}
                            <Box className="icon-bg" sx={{
                                position: 'absolute',
                                top: '-20px',
                                right: '-20px',
                                width: '120px',
                                height: '120px',
                                background: card.gradient,
                                borderRadius: '50%',
                                opacity: 0.05,
                                transition: 'all 0.5s ease',
                                zIndex: 0
                            }} />

                            <Box sx={{ position: 'relative', zIndex: 1 }}>
                                {/* Icon with Gradient Circle */}
                                <Box sx={{
                                    width: '60px',
                                    height: '60px',
                                    borderRadius: '16px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    background: card.gradient,
                                    boxShadow: '0 10px 20px -5px rgba(0,0,0,0.1)',
                                    mb: 3,
                                    fontSize: '28px'
                                }}>
                                    {card.icon}
                                </Box>

                                <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b', mb: 1 }}>
                                    {card.title}
                                </Typography>

                                <Typography variant="body2" sx={{ color: '#64748b', mb: 3, fontSize: '14px', lineHeight: 1.6 }}>
                                    {card.description}
                                </Typography>

                                {/* <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Chip
                                        label={card.tag}
                                        size="small"
                                        sx={{
                                            background: '#f1f5f9',
                                            color: card.tagColor,
                                            fontWeight: 700,
                                            fontSize: '11px',
                                            borderRadius: '8px',
                                            border: 'none'
                                        }}
                                    />
                                </Box> */}
                            </Box>
                        </Paper>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default MasterCards;