import React from 'react';
import { Box, Grid, Skeleton, Card, CardContent, Stack } from '@mui/material';

const DashboardSkeleton = () => {
    return (
        <Box sx={{ p: 3, bgcolor: '#f5f7fa', minHeight: '90vh' }}>

            {/* --- HEADER SECTION --- */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                {/* Logo/Title Area */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Skeleton variant="circular" width={50} height={50} />
                    <Box>
                        <Skeleton variant="text" width={200} height={30} />
                        <Skeleton variant="text" width={150} height={20} />
                    </Box>
                </Box>

                {/* Top Right Summary Chips */}
                <Stack direction="row" spacing={2}>
                    <Skeleton variant="rectangular" width={120} height={50} sx={{ borderRadius: 2 }} />
                    <Skeleton variant="rectangular" width={120} height={50} sx={{ borderRadius: 2 }} />
                </Stack>
            </Box>

            {/* --- TABS NAVIGATION --- */}
            <Skeleton variant="rectangular" width="100%" height={48} sx={{ mb: 3, borderRadius: 1 }} />

            {/* --- MAIN CONTENT GRID --- */}
            <Grid container spacing={3}>

                {/* LEFT COL: Population Overview (Large Card) */}
                <Grid size={{ xs: 12, md: 7, lg: 8 }}>
                    <Card sx={{ height: '100%', p: 2, borderRadius: 3 }}>
                        <CardContent>
                            {/* Card Title */}
                            <Skeleton variant="text" width="40%" height={30} sx={{ mb: 2 }} />

                            {/* Big Total Number */}
                            <Skeleton variant="text" width="20%" height={60} sx={{ mb: 4 }} />

                            {/* Male Row */}
                            <Box sx={{ mb: 3 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Skeleton variant="circular" width={30} height={30} />
                                    <Skeleton variant="text" width={50} />
                                </Box>
                                <Skeleton variant="rectangular" height={15} width="100%" sx={{ borderRadius: 5 }} />
                            </Box>

                            {/* Female Row */}
                            <Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Skeleton variant="circular" width={30} height={30} />
                                    <Skeleton variant="text" width={50} />
                                </Box>
                                <Skeleton variant="rectangular" height={15} width="100%" sx={{ borderRadius: 5 }} />
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                {/* RIGHT COL: Stacked Summary Cards */}
                <Grid size={{ xs: 12, md: 5, lg: 4 }}>

                    <Stack spacing={3} sx={{ height: '100%' }}>

                        {/* Tanda Areas Card */}
                        <Card sx={{ flex: 1, display: 'flex', alignItems: 'center', p: 2, borderRadius: 3 }}>
                            <Skeleton variant="circular" width={50} height={50} sx={{ mr: 2 }} />
                            <Box sx={{ width: '100%' }}>
                                <Skeleton variant="text" width="60%" />
                                <Skeleton variant="text" width="30%" height={40} />
                            </Box>
                        </Card>

                        {/* Gram Panchayats Card */}
                        <Card sx={{ flex: 1, display: 'flex', alignItems: 'center', p: 2, borderRadius: 3 }}>
                            <Skeleton variant="circular" width={50} height={50} sx={{ mr: 2 }} />
                            <Box sx={{ width: '100%' }}>
                                <Skeleton variant="text" width="60%" />
                                <Skeleton variant="text" width="30%" height={40} />
                            </Box>
                        </Card>

                    </Stack>
                </Grid>

                {/* --- BOTTOM ROW: 4 Status Cards (Donut Charts) --- */}
                {/* We map 4 items to create the bottom row */}
                {[1, 2, 3, 4].map((item) => (
                    <Grid size={{ xs: 12, md: 3, sm: 6 }} key={item}>

                        <Card sx={{ p: 2, borderRadius: 3, height: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

                            {/* Title */}
                            <Skeleton variant="text" width="70%" sx={{ mb: 2 }} />

                            {/* Circular Progress (Donut) */}
                            <Skeleton variant="circular" width={80} height={80} sx={{ mb: 2 }} />

                            {/* Bottom Legend (Yes/No) */}
                            <Box sx={{ display: 'flex', justifyContent: 'space-around', width: '100%' }}>
                                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    <Skeleton variant="text" width={30} />
                                    <Skeleton variant="text" width={20} />
                                </Box>
                                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    <Skeleton variant="text" width={30} />
                                    <Skeleton variant="text" width={20} />
                                </Box>
                            </Box>

                        </Card>
                    </Grid>
                ))}

            </Grid>
        </Box>
    );
};

export default DashboardSkeleton;