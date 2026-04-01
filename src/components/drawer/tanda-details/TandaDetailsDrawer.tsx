import React, { JSX, useCallback, useEffect, useState } from "react";
import { Box, Grid, Paper, Typography, Avatar, Stack, Divider, Chip, Card, CardHeader, CardContent, Button, TableContainer, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";
import {
    WorkOutline, School, LocalHospital, DirectionsBus, AccountCircle, LocalActivity, LocationCityOutlined, LocationCityTwoTone, MaleOutlined, FemaleOutlined,
    HomeWorkOutlined, AllOutOutlined, Person, InfoOutlineRounded, Settings, Info, Group, MusicNote, OtherHouses, DragIndicator, RocketLaunch, SportsSoccer, MenuBook,
    FitnessCenter, Water, ChildCare, People, Grass, Place, SchoolOutlined, Vaccines, Pets, LocalDrink, HouseSiding, Bolt, Store, Business, InfoOutlined, TempleHindu, Description, Phone,
    Landscape,
    Public,
    SquareFoot,
    AssignmentTurnedIn,
    Event,
    EventAvailable,
    LocationOn,
    CalendarMonth,
    Groups,
    Engineering,
    Straighten,
    Category,
    CheckCircleOutline,
    LocationCity,
    PinDrop,
    Map,
    Schedule,
    Autorenew,
    CheckCircle,
    HelpOutline,
    Cancel,
    BoyOutlined,
    GirlOutlined,
    TransgenderOutlined,
    AccountBalance
} from "@mui/icons-material";
import GlobalDrawerContent from "@components/drawer/GlobalDrawerContent";
import { useSelector } from "react-redux";
import { RootState } from "@redux/store";
import { TandaInformationDetailsService } from "@utils/services/tanda.service";
import { Tanda, TandaMember } from "@utils/dto";
import CustomLoaderText from "@components/common/loader/CustomLoaderText";
import BasicInfoDetails from "@components/drawer/tanda-details/BasicInfo";
import TandaFacilityStep02 from "@components/drawer/tanda-details/TandaFacilityStep02";
import TandaDevelopmentWorkInfoStep03 from "@components/drawer/tanda-details/TandaDevelopmentWorkInfoStep03";
import TandaSamitiInfo04 from "@components/drawer/tanda-details/TandaSamitiInfoStep04";
import TandaImportantPersonsInfo from "@components/drawer/tanda-details/TandaMainPerson05";
import TandaInfoCommitteeStep06 from "@components/drawer/tanda-details/TandaInfoCommitte06";

type InfoCardItemProps = {
    label: string;
    value?: React.ReactNode;
    icon?: React.ReactNode;
};

type SectionConfig = {
    id: string;
    title: string;
};

const sections: SectionConfig[] = [
    {
        id: "basic_info",
        title: "प्राथमिक माहिती",
    },
    {
        id: "tanda_facility",
        title: "तांडा सुविधा",
    },
    {
        id: "tanda_development",
        title: "तांड्यातील विकास कामे",
    },
    {
        id: "tanda_samiti",
        title: `तांडा समिती सदस्य`,
    },
    {
        id: "important_persons",
        title: `तांड्यातील प्रमुख व्यक्ती`,
    },
    {
        id: "info_collection",
        title: `माहिती संकलन समिती`,
    },
    // {
    //     id: "government",
    //     title: `Govt. Nominated Members / शासन नामनिर्देशित सदस्य`,
    // },
    // {
    //     id: "administrative",
    //     title: `Administrative Members / प्रशासकीय सदस्य`,
    // },
];

// --------- COMPONENT ---------
const TandaDetailsDrawer: React.FC = () => {

    const tandaUuid: string = useSelector((state: RootState) => state?.drawer?.drawerData);
    const [tanda, setTanda] = useState<Tanda | null>(null);
    const [loading, setLoading] = useState(false);

    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    const InfoItem: React.FC<InfoCardItemProps> = ({ label, value, icon }) => {
        const isStatus = value === "Yes" || value === "No";
        return (
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                spacing={2}
                sx={{
                    py: 1.2,
                    px: 1,
                    mr: 5,
                    borderRadius: 1.5,
                    transition: "all 0.25s ease",
                    cursor: "default",

                    "&:hover": {
                        backgroundColor: "rgba(25, 118, 210, 0.06)",
                        transform: "translateX(2px)",
                    },
                }}
            >
                <Stack direction="row" spacing={0.8} alignItems="center">
                    {icon && (
                        <Box
                            sx={{
                                width: 30,
                                height: 30,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                borderRadius: "50%",
                                backgroundColor: "rgba(25,118,210,0.12)",
                                color: "primary.main",
                                transition: "all 0.25s ease",
                                "& svg": { fontSize: 18 },

                                "&:hover": {
                                    backgroundColor: "primary.main",
                                    color: "#fff",
                                },
                            }}
                        >
                            {icon}
                        </Box>
                    )}

                    <Typography
                        variant="body2"
                        fontWeight={600}
                        color="text.secondary"
                    >
                        {label}
                    </Typography>
                </Stack>

                {isStatus ? (
                    <Chip
                        label={value === "Yes" ? "Yes / होय" : "No / नाही"}
                        size="small"
                        sx={{
                            fontWeight: 600,
                            bgcolor: value === "Yes"
                                ? "rgba(46,125,50,0.15)"
                                : "rgba(211,47,47,0.15)",
                            color: value === "Yes"
                                ? "success.main"
                                : "error.main",
                        }}
                    />
                ) : (
                    <Typography
                        variant="body2"
                        fontWeight={600}
                        textAlign="right"
                        sx={{
                            maxWidth: "60%",
                            wordBreak: "break-word",
                            color: value ? "text.primary" : "text.disabled",
                        }}
                    >
                        {value || "—"}
                    </Typography>
                )}
            </Stack>
        );
    };

    const renderMemberCard = (member: TandaMember, idx: number) => (


        <TableBody>
            <TableRow key={member.uuid ?? idx} hover>
                {/* Sr No */}
                <TableCell>{idx + 1}</TableCell>

                <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Avatar
                            sx={{
                                width: 25,
                                height: 25,
                                color: "white",
                            }}
                        >
                            <Person />
                        </Avatar>

                        <Box>
                            <Typography fontWeight={700} variant="body1">
                                {member.name || "Unknown Member"}
                            </Typography>
                        </Box>
                    </Stack>
                </TableCell>

                <TableCell>
                    {member.designation ? (
                        <Chip
                            label={`Post: ${member.designation}`}
                            icon={<WorkOutline />}
                            size="small"
                            color="primary"
                            variant="outlined"
                            sx={{ fontWeight: 600 }}
                        />
                    ) : (
                        "-"
                    )}
                </TableCell>

                {/* Contact */}
                <TableCell>
                    {member.mobile_no ? (
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Phone fontSize="small" />
                            <Typography variant="body2" color="text.secondary" fontWeight="bold">
                                {member.mobile_no}
                            </Typography>
                        </Stack>
                    ) : (
                        "-"
                    )}
                </TableCell>
            </TableRow>
        </TableBody>
    );

    const ConditionalInfoGroup = ({
        condition,
        title,
        items,
    }: {
        condition: boolean;
        title?: string;
        items: { icon: JSX.Element; label: string; value: any }[];
    }) => {
        if (!condition) return null;

        // hide empty values automatically
        const filteredItems = items.filter(
            (item) => item.value !== "" && item.value !== null && item.value !== undefined
        );

        if (filteredItems.length === 0) return null;

        return (
            <Card
                sx={{
                    p: 2,
                    mb: 2,
                    borderRadius: 2,
                    width: '100%',
                    bgcolor: "background.default",
                    border: "1px dashed",
                    borderColor: "divider",
                    transition: "all 0.3s ease",
                    "&:hover": {
                        boxShadow: 3,
                        borderColor: "primary.main",
                    },
                }}
            >
                {title && (
                    <>
                        <Typography
                            sx={{
                                fontSize: 15,
                                fontWeight: 600,
                                mb: 1,
                                color: "text.primary",
                            }}
                        >
                            {title}
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                    </>
                )}

                <Grid container spacing={2}>
                    {filteredItems.map((item, idx) => (
                        <Grid key={idx} size={{ xs: 12, sm: 6, md: 4 }}>
                            <InfoItem
                                icon={item.icon}
                                label={item.label}
                                value={item.value}
                            />
                        </Grid>
                    ))}
                </Grid>
            </Card>
        );
    };

    const fetchTandaInformationDetails = useCallback(async () => {
        setLoading(true);

        const { code, data } = await TandaInformationDetailsService({ uuid: tandaUuid });
        if (code === 200 && data) {
            const tandaData: Tanda = {
                id: data.id,
                uuid: data.uuid,
                tanda_name: data.tanda_name,
                taluka_id: data.taluka_id,
                taluka_name: data.taluka_name,
                district_id: data.district_id,
                district_name: data.district_name,

                male_population: data.male_population,
                female_population: data.female_population,
                boy_population: data.boy_population,
                girl_population: data.girl_population,
                other_population: data.other_population,
                total_population: data.total_population,

                male_population_2026: data.male_population_2026,
                female_population_2026: data.female_population_2026,
                boy_population_2026: data.boy_population_2026,
                girl_population_2026: data.girl_population_2026,
                other_population_2026: data.other_population_2026,
                total_population_2026: data.total_population_2026,

                gram_panchayat_name: data.gram_panchayat_name,
                has_gram_panchayat_building: data.has_gram_panchayat_building,
                gp_building_repair: data.gp_building_repair,
                gp_building_proposal: data.gp_building_proposal,
                is_land_available: data.is_land_available,
                land_type: data.land_type,
                land_area: data.land_area,

                has_matoshri_proposal: data.has_matoshri_proposal,
                is_independent_gram_panchayat: data.is_independent_gram_panchayat,
                is_eligible_as_per_norms: data.is_eligible_as_per_norms,
                is_proposal_submitted_to_department: data.is_proposal_submitted_to_department,
                proposal: data.proposal,

                is_gp_building: data.is_gp_building,
                is_gp_building_condition: data.is_gp_building_condition,
                population_as_per_gr: data.population_as_per_gr,
                submitted_gp_proposal: data.submitted_gp_proposal,
                proposal_submitted_authorities: data.proposal_submitted_authorities,

                resolution_date: data.resolution_date,
                submission_date: data.submission_date,
                concerned_officer: data.concerned_officer,

                tanda_total_houses: Number(data.tanda_total_houses),
                total_housing_scheme_info: data.total_housing_scheme_info,
                approved_houses: Number(data.approved_houses),
                remaining_houses: Number(data.remaining_houses),

                tanda_total_houses_obc: Number(data.tanda_total_houses_obc),
                total_housing_scheme_info_obc: data.total_housing_scheme_info_obc,
                approved_houses_obc: Number(data.approved_houses_obc),
                remaining_houses_obc: Number(data.remaining_houses_obc),

                tanda_facility: data.tanda_facility || [],
                tanda_development_works: data.tanda_development_works || [],
                tanda_samiti: data.tanda_samiti || [],
                tanda_important_persons: data.tanda_important_persons || [],
                information_collection_committee_member: data.information_collection_committee_member || [],
                government_appointed_member: data.government_appointed_member || [],
                administrative_member: data.administrative_member || []
            };
            setTanda(tandaData);
        } else {
            setTanda(null);
        }
        setLoading(false);
    }, [tandaUuid]);

    useEffect(() => {
        fetchTandaInformationDetails();
    }, [fetchTandaInformationDetails]);

    if (!tanda || loading) {
        return (
            <Box p={4} textAlign="center">
                <CustomLoaderText />
            </Box>
        );
    }

    return (
        <GlobalDrawerContent
            drawerBody={
                <>
                    <Box
                        sx={{
                            position: "sticky",
                            top: { xs: 0, sm: 0 },
                            zIndex: 999,
                            bgcolor: "rgba(255,255,255,0.95)",
                            borderRadius: { xs: 2, sm: 4 },
                            backdropFilter: "blur(6px)",
                            py: { xs: 1, sm: 1.5 },
                            px: { xs: 1, sm: 2 },
                            mb: 1,
                            boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
                            display: "flex",
                            flexWrap: "wrap",
                            gap: { xs: 1, sm: 1.5 },
                            overflow: "hidden",
                            borderBottom: "1px solid #eee",
                        }}
                    >
                        {sections.map((sec) => (
                            <Button
                                key={sec.id}
                                onClick={() => scrollToSection(sec.id)}
                                sx={{
                                    px: { xs: 1.5, sm: 2.5 },
                                    py: { xs: 0.6, sm: 0.9 },
                                    minWidth: { xs: "45%", sm: "auto" },
                                    textTransform: "none",
                                    fontWeight: 600,
                                    fontSize: { xs: "13px", sm: "14px", md: "15px" },
                                    borderRadius: 25,
                                    color: "#444",
                                    backgroundColor: "#ffca28",
                                    transition: "all 0.25s ease",
                                    "&:hover": {
                                        backgroundColor: "#f7f7f7",
                                        color: "#000",
                                        boxShadow: "0px 3px 8px rgba(0,0,0,0.15)",
                                    },
                                }}
                            >
                                {sec.title}
                            </Button>
                        ))}
                    </Box>

                    <Box sx={{ px: 1, width: "100%", }}>
                        {/* Basic Info */}
                        <Box id='basic_info' sx={{ scrollMarginTop: "85px", }}>
                            <BasicInfoDetails tandaDetails={tanda} />
                        </Box>

                        {/* Tanda Facility */}
                        {(tanda?.tanda_facility?.length > 0) && (
                            <Box id="tanda_facility" sx={{ scrollMarginTop: "85px" }}>
                                <TandaFacilityStep02 facilities={tanda?.tanda_facility} />
                            </Box>
                        )}

                        {/* Tanda Development Works */}
                        {(tanda?.tanda_development_works?.length > 0) && (
                            <Box id="tanda_development" sx={{ scrollMarginTop: "85px", }}>
                                <TandaDevelopmentWorkInfoStep03 developmentWorks={tanda?.tanda_development_works} />
                            </Box>
                        )}

                        {/* Tanda Samiti */}
                        <Grid container spacing={2}>
                            {tanda?.tanda_samiti?.length > 0 && (
                                <Grid size={{ xs: 12, md: 12 }}>
                                    <Box id="tanda_samiti" sx={{ scrollMarginTop: "100px" }}>
                                        <TandaSamitiInfo04 members={tanda.tanda_samiti} />
                                    </Box>
                                </Grid>
                            )}

                            {/* Right: Important Persons */}
                            {tanda?.tanda_important_persons?.length > 0 && (
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Box id="important_persons" sx={{ scrollMarginTop: "100px" }}>
                                        <TandaImportantPersonsInfo persons={tanda.tanda_important_persons} />
                                    </Box>
                                </Grid>
                            )}
                        </Grid>

                        <Divider sx={{ mt: 2, }} />

                        {/* Information Collection Committee Members */}
                        <Grid container spacing={2} id="info_collection" sx={{ scrollMarginTop: "85px", mt: 2 }}>
                            {/* LEFT COLUMN */}
                            <Grid size={{ xs: 12, md: 6 }}>
                                <TandaInfoCommitteeStep06
                                    title="Information Collection Committee / माहिती संकलन समिती सदस्य"
                                    members={tanda.information_collection_committee_member}
                                />
                            </Grid>

                            {/* RIGHT COLUMN */}
                            <Grid size={{ xs: 12, md: 6 }}>
                                <TandaInfoCommitteeStep06
                                    title="Administrative Members / प्रशासकीय सदस्य"
                                    members={tanda.administrative_member}
                                />
                            </Grid>
                        </Grid>

                    </Box>
                </>
            }
        />
    );
};

export default TandaDetailsDrawer;
