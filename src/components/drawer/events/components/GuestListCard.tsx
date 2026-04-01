import React from "react";
import {
    Box,
    Card,
    CardContent,
    Typography,
    Avatar,
    Stack,
    Grid,
} from "@mui/material";
import { Person } from "@mui/icons-material";
import { EventDetails, Guest } from "@utils/dto/module/event.type";
import NoDataFound from "@components/common/table/NoDataFoundModule";

interface GuestListProps {
    guests: Guest[];
    eventDetails: EventDetails | null;
}

const GuestListCard: React.FC<GuestListProps> = ({ guests, eventDetails }) => {
    return (
        <Box p={3}>

            {/* Event Description */}
            <Box
                sx={{
                    mb: 3,
                    p: 2.5,
                    borderRadius: 3,
                    background: "#fafafa",
                    border: "1px solid #eee",
                }}
            >
                <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, mb: 1 }}
                >
                    Event Description
                </Typography>

                <Typography
                    variant="body1"
                    sx={{
                        color: "text.secondary",
                        whiteSpace: "pre-wrap",
                        lineHeight: 1.7,
                        fontSize: "0.95rem",
                    }}
                >
                    {eventDetails?.event_description || "No description available."}
                </Typography>
            </Box>

            {/* No Guest Found */}
            {guests && guests.length === 0 && (
                <NoDataFound height={""} moduleName={"Guests"} />
            )}

            {/* Guests List */}
            {guests && guests.length > 0 && (
                <Grid container spacing={2}>
                    <Grid size={{xs:12}}>
                        <Typography variant="h6" sx={{ fontWeight: 700 }} >
                            Guests
                        </Typography>
                    </Grid>

                    {guests.map((guest) => (
                        <Grid size={{xs:12, sm:6,md:4 }} key={guest.id}>
                            <Card
                                variant="outlined"
                                sx={{
                                    borderRadius: 4,
                                    pt: 2,
                                    px:2,
                                    background: "#ffffff",
                                    border: "1px solid #eaeaea",
                                    boxShadow:
                                        "0 4px 14px rgba(0,0,0,0.05)",
                                    transition: "all 0.25s ease",
                                    "&:hover": {
                                        transform: "translateY(-4px)",
                                        boxShadow:
                                            "0 8px 24px rgba(0,0,0,0.10)",
                                    },
                                }}
                            >
                                <CardContent sx={{ p: 0 }}>
                                    <Stack direction="row" spacing={2} alignItems="center">

                                        {/* Avatar */}
                                        <Avatar
                                            sx={{
                                                width: 62,
                                                height: 62,
                                                bgcolor: "primary.main",
                                                fontSize: 28,
                                                boxShadow:
                                                    "0 3px 12px rgba(25,118,210,0.3)",
                                            }}
                                        >
                                            <Person fontSize="large" />
                                        </Avatar>

                                        {/* Guest Details */}
                                        <Box flex={1}>
                                            <Typography
                                                variant="subtitle1"
                                                sx={{
                                                    fontWeight: 700,
                                                    fontSize: "1.05rem",
                                                    textTransform: "capitalize",
                                                }}
                                            >
                                                {guest.guest_name}
                                            </Typography>

                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    mt: 0.6,
                                                    color: "text.secondary",
                                                    lineHeight: 1.5,
                                                    fontSize: "0.9rem",
                                                }}
                                            >
                                                {guest.guest_details}
                                            </Typography>
                                        </Box>

                                    </Stack>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}
        </Box>
    );
};

export default GuestListCard;
