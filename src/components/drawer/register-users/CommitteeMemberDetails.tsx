import React from "react";
import {
    Box,
    Typography,
    Chip,
    Divider,
    Avatar,
    Paper,
    Grid,
    Stack,
    useTheme,
    alpha
} from "@mui/material";
import {
    Phone,
    CalendarMonth,
    AccessTime,
    History,
    WorkOutline,
    Circle
} from "@mui/icons-material";
import dayjs from "dayjs";
import parse from "html-react-parser";
import { useSelector } from "react-redux";
import { RootState } from "@redux/store";
import GlobalDrawerContent from "../GlobalDrawerContent";
import { postOptions } from "@components/dialog/register-users/CommiteeMemberForm";
import { CommitteeMember } from "@utils/dto/module/commitee-member.type";
import { BaseUrls } from "@utils/base-urls";
import { useDispatch } from "react-redux";
import { openDialog } from "@redux/reducer/dialogSlice";

// --- Helper for robust date formatting ---
const formatDate = (dateString?: string | null) => {
    if (!dateString || dateString === "0001-01-01T00:00:00Z") return "N/A";
    return dayjs(dateString).format("DD MMM, YYYY");
};

// --- Helper to get Status Color ---
const getStatusColor = (status?: string) => {
    const s = status?.toLowerCase() || "";
    if (s === "active") return "success";
    if (s === "inactive" || s === "suspended") return "error";
    if (s === "pending") return "warning";
    return "default";
};

// --- Reusable Info Row Component ---
const InfoItem = ({ icon, label, value, isDate = false }: { icon: React.ReactNode, label: string, value: React.ReactNode, isDate?: boolean }) => (
    <Box>
        <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
            <Box color="text.secondary" sx={{ '& svg': { fontSize: 18 } }}>
                {icon}
            </Box>
            <Typography variant="caption" fontWeight={600} color="text.secondary" textTransform="uppercase">
                {label}
            </Typography>
        </Stack>
        <Typography variant="body2" fontWeight={isDate ? 500 : 400} color="text.primary">
            {value}
        </Typography>
    </Box>
);

const CommitteeMemberDetails: React.FC = () => {
    const theme = useTheme();
    const dispatch = useDispatch()
    const member: CommitteeMember | null = useSelector((state: RootState) => state.drawer.drawerData);
    const handleViewProfile = (event: CommitteeMember) => {
        if (event.attachment) dispatch(openDialog({ dialogType: "PhotoViewer", title: `${event.name}`, size: "sm", payload: `${BaseUrls.S3_BUCKET_CDN_URL.url}/${event.attachment}` }));
    };
    // Handle Null Data Gracefully
    if (!member) {
        return (
            <GlobalDrawerContent
                drawerBody={
                    <Box p={4} textAlign="center">
                        <Typography color="text.secondary">No member data selected.</Typography>
                    </Box>
                }
            />
        );
    }

    return (

        <GlobalDrawerContent
            drawerBody={
                <Box sx={{ px: 1.5 }}>
                    <Paper
                        elevation={0}
                        sx={{
                            maxWidth: 900,
                            mx: "auto",
                            overflow: 'hidden',
                            border: `1px solid ${theme.palette.divider}`,
                            borderRadius: 2
                        }}
                    >
                        {/* 1. Visual Header with Gradient */}
                        <Box sx={{ p: 4, pb: 1 }} >
                            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems="center">
                                <Avatar
                                    onClick={() => handleViewProfile(member)}
                                    src={member.attachment ? BaseUrls.S3_BUCKET_CDN_URL.url + "/" + member.attachment : ""}
                                    alt={member.name}
                                    sx={{
                                        width: 100,
                                        cursor:'pointer',
                                        height: 100,
                                        border: `4px solid ${theme.palette.background.paper}`,
                                        boxShadow: theme.shadows[3],
                                        fontSize: 32,
                                        bgcolor: theme.palette.primary.main
                                    }}
                                >
                                    {/* Fallback to Initials if no image */}
                                    {member.name ? member.name.charAt(0).toUpperCase() : "U"}
                                </Avatar>

                                <Box textAlign={{ xs: 'center', sm: 'left' }} flex={1}>
                                    <Stack direction="row" spacing={2} alignItems="center" justifyContent={{ xs: 'center', sm: 'flex-start' }} mb={1}>
                                        <Typography variant="h4" fontWeight={700} color="text.primary">
                                            {member.name || "Unknown Member"}
                                        </Typography>
                                        {member.status && (
                                            <Chip
                                                label={member.status}
                                                color={getStatusColor(member.status) as any}
                                                size="small"
                                                variant="filled"
                                                sx={{ textTransform: 'capitalize', fontWeight: 600 }}
                                            />
                                        )}
                                    </Stack>

                                    <Box display="flex" flexWrap="wrap" gap={1} justifyContent={{ xs: 'center', sm: 'flex-start' }}>
                                        {member.post && member.post.length > 0 ? (
                                            member.post.slice(0, 3).map((p, i) => (
                                                <Chip
                                                    key={i}
                                                    icon={<WorkOutline sx={{ fontSize: '16px !important' }} />}
                                                    label={postOptions.find((item) => item.value === p)?.label || p}
                                                    size="small"
                                                    sx={{
                                                        bgcolor: 'background.paper',
                                                        borderColor: 'divider',
                                                        borderWidth: 1,
                                                        borderStyle: 'solid'
                                                    }}
                                                />
                                            ))
                                        ) : (
                                            <Typography variant="caption" color="text.secondary">No posts assigned</Typography>
                                        )}
                                    </Box>
                                </Box>
                            </Stack>
                        </Box>

                        <Box sx={{ p: 3 }}>
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <InfoItem
                                        icon={<Phone />}
                                        label="Contact Number"
                                        value={member.contact_number || <Typography component="span" fontStyle="italic" color="text.secondary">Not Provided</Typography>}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Stack direction="row" spacing={4}>
                                        <InfoItem
                                            icon={<CalendarMonth />}
                                            label="Start Date"
                                            value={formatDate(member.start_date)}
                                            isDate
                                        />
                                        <InfoItem
                                            icon={<History />}
                                            label="End Date"
                                            value={formatDate(member.end_date)}
                                            isDate
                                        />
                                    </Stack>
                                </Grid>



                                {/* 3. Perspective Section (Only render if exists) */}
                                {member.perspective && (<>
                                    <Grid size={{ xs: 12 }}>
                                        <Divider />
                                    </Grid>
                                    <Grid size={{ xs: 12 }}>
                                        <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                                            Perspective / Bio
                                        </Typography>
                                        <Box
                                            sx={{
                                                p: 2,
                                                borderRadius: 2,
                                                // bgcolor: alpha(theme.palette.action.hover, 0.5),
                                                border: `3px solid ${theme.palette.primary.main}`,
                                                fontSize: '0.95rem',
                                                color: 'text.secondary',
                                                '& p': { m: 0 }
                                            }}
                                        >
                                            {parse(member.perspective)}
                                        </Box>
                                    </Grid>
                                </>)}
                            </Grid>
                        </Box>

                        {/* 4. Footer Metadata */}
                        <Box
                            sx={{
                                p: 2,
                                borderTop: `1px solid ${theme.palette.divider}`,
                                display: 'flex',
                                justifyContent: 'flex-end',
                                gap: 3
                            }}
                        >
                            <Stack direction="row" spacing={1} alignItems="center">
                                <AccessTime sx={{ fontSize: 16, color: 'text.disabled' }} />
                                <Typography variant="caption" color="text.disabled">
                                    Created: {formatDate(member.created_at)}
                                </Typography>
                            </Stack>
                            {member.updated_at && (
                                <Stack direction="row" spacing={1} alignItems="center">
                                    <AccessTime sx={{ fontSize: 16, color: 'text.disabled' }} />
                                    <Typography variant="caption" color="text.disabled">
                                        Updated: {formatDate(member.updated_at)}
                                    </Typography>
                                </Stack>
                            )}
                        </Box>
                    </Paper>
                </Box>
            }
            isShowDrawerFooter={false}
        />
    );
};

export default CommitteeMemberDetails;