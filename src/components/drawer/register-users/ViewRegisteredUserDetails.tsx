import React from "react";
import {
    Box,
    Grid,
    Card,
    CardContent,
    Avatar,
    Typography,
    Chip,
    Divider,
    Stack,
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
} from "@mui/material";
import {
    Email as EmailIcon,
    Phone as PhoneIcon,
    Home as HomeIcon,
    Badge as BadgeIcon,
    Person as PersonIcon,
    Circle,
    Person,
} from "@mui/icons-material";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@redux/store";
import GlobalDrawerContent from "../GlobalDrawerContent";
import { getStatusChipColor } from "@pages/admin/registered-users";
import CommonChip from "@components/common/CommonChip";
import { UserDetails } from "@utils/dto/module/register-user.type";

const InfoRow: React.FC<{ label: string; value?: React.ReactNode; icon?: React.ReactNode }> = ({ label, value, icon, }) => (
    <ListItem>
        <ListItemAvatar>
            <Avatar sx={{ bgcolor: "transparent", color: "text.secondary" }}>{icon}</Avatar>
        </ListItemAvatar>
        <ListItemText primary={<Typography sx={{ fontSize: 13 }}>{label}</Typography>} secondary={value || "-"} />
    </ListItem>
);


const UserDetailsPage = () => {
    const dispatch = useDispatch();
    const user: UserDetails = useSelector(
        (state: RootState) => state.drawer.drawerData
    );

    return (
        <GlobalDrawerContent
            drawerBody={
                <Box sx={{ px: { xs: 1, md: 2 } }}>
                    <Grid container spacing={2}>
                        {/* Left card */}
                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <Card
                                elevation={0}
                                sx={{ border: "1px solid", borderColor: "divider", borderRadius: 3 }}
                            >
                                <Stack alignItems="center" spacing={2} sx={{ mt: 3 }}>
                                    <Avatar
                                        sx={{
                                            width: 96,
                                            height: 96,
                                            bgcolor: "primary.main",
                                        }}
                                    >
                                        <Person sx={{ width: 64, height: 64 }} />
                                    </Avatar>

                                    <Box textAlign="center">
                                        <Typography variant="h5" fontWeight={700}>
                                            {user.name}
                                        </Typography>
                                        <Typography variant="body2">
                                            {user.designation || "-"}
                                        </Typography>

                                        <Stack direction="row" justifyContent="center" mt={1}>
                                            <Chip
                                                size="small"
                                                label={user.user_type.replace("_", " ").toUpperCase()}
                                            />
                                        </Stack>
                                    </Box>
                                </Stack>

                                <CardContent>
                                    <List>
                                        <InfoRow
                                            label="Email"
                                            value={user.email}
                                            icon={<EmailIcon fontSize="small" />}
                                        />
                                        <Divider component="li" />
                                        <InfoRow
                                            label="Mobile"
                                            value={user.mobile}
                                            icon={<PhoneIcon fontSize="small" />}
                                        />
                                        <Divider component="li" />
                                        <InfoRow
                                            label="Address"
                                            value={user.address}
                                            icon={<HomeIcon fontSize="small" />}
                                        />
                                    </List>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Right card */}
                        <Grid size={{ xs: 12, sm: 6, md: 8 }}>
                            <Card
                                elevation={0}
                                sx={{ border: "1px solid", borderColor: "divider", borderRadius: 3, p: 3 }}
                            >
                                <Box
                                    display="flex"
                                    justifyContent="space-between"
                                    alignItems="center"
                                    flexWrap="wrap"
                                    gap={2}
                                >
                                    <Typography variant="h6" fontWeight={700}>
                                        User Information
                                    </Typography>

                                    <CommonChip
                                        icon={<Circle sx={{ fontSize: 10 }} />}
                                        label={user.status}
                                        color={getStatusChipColor(user.status)}
                                    />
                                </Box>

                                <Divider sx={{ my: 2 }} />

                                <Grid container spacing={2}>
                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <List>
                                            <InfoRow
                                                label="District"
                                                value={user.district}
                                                icon={<HomeIcon fontSize="small" />}
                                            />
                                            <Divider component="li" />
                                            <InfoRow
                                                label="Taluka"
                                                value={user.taluka}
                                                icon={<HomeIcon fontSize="small" />}
                                            />
                                            <Divider component="li" />
                                            <InfoRow
                                                label="User Type"
                                                value={user.user_type.replace("_", " ")}
                                                icon={<PersonIcon fontSize="small" />}
                                            />
                                        </List>
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <List>
                                            <InfoRow
                                                label="Created By"
                                                value={user.created_by}
                                                icon={<BadgeIcon fontSize="small" />}
                                            />
                                            <Divider component="li" />
                                            <InfoRow
                                                label="Updated By"
                                                value={user.updated_by || "-"}
                                                icon={<BadgeIcon fontSize="small" />}
                                            />
                                            <Divider component="li" />
                                            <InfoRow
                                                label="Active"
                                                value={user.is_active ? "Yes" : "No"}
                                                icon={<Circle fontSize="small" />}
                                            />
                                        </List>
                                    </Grid>
                                </Grid>
                            </Card>
                        </Grid>
                    </Grid>
                </Box>
            }
            isShowDrawerFooter={false}
        />
    );
};

export default UserDetailsPage;