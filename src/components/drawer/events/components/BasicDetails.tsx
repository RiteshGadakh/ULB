import React from "react";
import { Avatar, Box, Typography } from "@mui/material";
import LocationOn from "@mui/icons-material/LocationOn";
import {
    DateRange,
    CorporateFare,
    Circle,
    Person,
    PersonOffOutlined,
    PeopleAltOutlined,
} from "@mui/icons-material";
import useResponsive from "../../../../hooks/useResponsive";
import { openDialog } from "../../../../redux/reducer/dialogSlice";
import { useDispatch } from "react-redux";
import { EventData, EventDetails } from "@utils/dto/module/event.type";
import CommonChip from "@components/common/CommonChip";
import { getStatusChipColor } from "@pages/admin/events";
import { BaseUrls } from "@utils/base-urls";
import dayjs from "dayjs";

type Props = {
    eventDetails?: EventData | null;
};

const BasicDetails: React.FC<Props> = ({ eventDetails }) => {
    const { isMobile } = useResponsive();
    const dispatch = useDispatch()
    const handleNgoStatusUpdate = async (ngo: any) => {
        dispatch(openDialog({ title: 'Approve or Reject NGO', dialogType: 'NGOApproveRejectForm', size: 'sm', isFullScreen: false, status: '', payload: { uuid: ngo.uuid } }));
    }
    const handleViewProfile = (event: EventDetails | undefined) => {
        if (event) dispatch(openDialog({ dialogType: "PhotoViewer", title: `${event.event_name}`, size: "sm", payload: `${BaseUrls.S3_BUCKET_CDN_URL.url}/${event.banner_photo}` }));
    };
    return (
        <Box sx={{ px: 1, pb: 1 }}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: isMobile ? "column" : "row",
                    alignItems: isMobile ? "center" : "flex-start",
                    justifyContent: "space-between",
                    gap: isMobile ? 2 : 0,
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: isMobile ? "column" : "row",
                        alignItems: isMobile ? "center" : "flex-start",
                        gap: 2,
                        textAlign: isMobile ? "center" : "left",
                        width: "100%",
                    }}
                >
                    <Avatar
                        onClick={() => handleViewProfile(eventDetails?.event)}
                        sx={{
                            width: 90,
                            height: 90,
                            cursor: 'pointer',
                            fontSize: "3em",
                            backgroundColor: "info.light",
                            transition: "0.3s",
                            "&:hover": {
                                boxShadow: 4,
                                transform: "scale(1.03)"
                            }
                        }}
                        src={eventDetails?.event.banner_photo ? `${BaseUrls.S3_BUCKET_CDN_URL.url}/${eventDetails?.event.banner_photo}` : undefined}

                    >
                        <CorporateFare sx={{ width: 60, height: 60 }} />
                    </Avatar>

                    <Box sx={{ width: "100%" }}>
                        <Typography
                            variant="h1"
                            fontSize="1.3rem"
                            fontWeight={600}
                            color="text.primary"
                            sx={{ mb: 1 }}
                        >
                            {eventDetails?.event.event_name}   <CommonChip icon={<Circle sx={{ fontSize: 10 }} />} label={eventDetails?.event?.status || "-"} color={getStatusChipColor(eventDetails?.event?.status || '')} />

                        </Typography>
                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: isMobile ? "column" : "row",
                                alignItems: isMobile ? "center" : "flex-start",
                                flexWrap: "wrap",
                                gap: 1,
                                mb: 1.5,
                            }}
                        >
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 0.5,
                                }}
                            >
                                <DateRange fontSize="small" sx={{ color: "grey" }} />
                                {eventDetails?.event?.event_date ? dayjs(eventDetails.event.event_date).format("DD MMM YYYY") : "-"} {' - '}
                                {eventDetails?.event?.event_time || '--'}
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>

                                {!isMobile && <Typography>|</Typography>}
                                <CommonChip
                                    icon={
                                        (eventDetails?.event?.attendance_count ?? 0) > 0 ? (
                                            <PeopleAltOutlined fontSize="small" />
                                        ) : (
                                            <PersonOffOutlined fontSize="small" />
                                        )
                                    }
                                    label={
                                        (eventDetails?.event?.attendance_count ?? 0) > 0
                                            ? `${eventDetails?.event?.attendance_count} Attended`
                                            : "No Attendance"
                                    }
                                    color={(eventDetails?.event?.attendance_count ?? 0) > 0 ? "success" : "default"}
                                />
                            </Box>


                        </Box>

                        {/* Address and Status */}
                        <Box sx={{ display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "center" : "flex-start", gap: 1, }} >
                            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                                <LocationOn fontSize="small" sx={{ color: "grey" }} />
                                <Typography variant="body1" sx={{ wordBreak: "break-word", }} >
                                    {eventDetails?.event.venue}
                                </Typography>
                            </Box>

                            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }} >
                                {!isMobile && <Typography>|</Typography>}

                                <Person fontSize="small" sx={{ color: "grey" }} />
                                <Typography variant="body1">{eventDetails?.event?.created_by_name}</Typography>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};

export default BasicDetails;
