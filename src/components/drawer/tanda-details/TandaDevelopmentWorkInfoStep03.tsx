import {
    Avatar, Box, Card, CardContent, Divider, Grid, Typography, Table,
    TableHead, TableRow, TableCell, TableBody, TableContainer, Paper, Chip
} from "@mui/material";

import {
    ChildCare, MenuBook, Grass, People, FitnessCenter, DirectionsBus,
    SportsSoccer, RocketLaunch, DragIndicator, OtherHouses, MusicNote,
    Person, Phone, LocationOn, Category, Straighten, CheckCircle, Cancel,
    Groups,
    Water,
    Source,
    BeenhereRounded,
    SportsGymnastics
} from "@mui/icons-material";

import ConditionalInfoGroup from "./ConditionalInfoGroup";
import InfoItem from "./InfoItem";

interface Props {
    developmentWorks: any[];
}

const TandaDevelopmentWorkInfoStep03 = ({ developmentWorks }: Props) => {
    if (!developmentWorks?.length) return null;

    return (
        <Box id="tanda_development_work" sx={{ scrollMarginTop: "85px" }}>
            <Card sx={{ border: "1px solid #e0e0e0", borderRadius: 2, boxShadow: 2, mb: 2 }}>
                {/* Header */}
                <Box
                    display="flex"
                    alignItems="center"
                    gap={2}
                    sx={{
                        backgroundColor: "#fff3e0",
                        px: 3,
                        py: 2,
                        borderTopLeftRadius: 8,
                        borderTopRightRadius: 8,
                    }}
                >
                    <Box
                        sx={{
                            width: 38,
                            height: 38,
                            borderRadius: "50%",
                            backgroundColor: "tomato",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "white",
                            fontWeight: "bold",
                            fontSize: 18,
                        }}
                    >
                        C
                    </Box>

                    <Typography variant="h6" fontWeight={700}>
                        Tanda Development Works / तांड्यातील विकास कामे
                    </Typography>
                </Box>

                <Divider />

                <CardContent>
                    {developmentWorks.map((work: any, idx: number) => (
                        <Grid container spacing={2} key={idx} mb={2}>
                            {/* Anganwadi */}
                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <InfoItem icon={<ChildCare />} label="तांड्यात अंगणवाडी आहे का?" value={work.has_anganwadi} />
                            </Grid>

                            <ConditionalInfoGroup
                                condition={work.has_anganwadi === "Yes"}
                                title="अंगणवाडी तपशील"
                                items={[
                                    { icon: <LocationOn />, label: "अंगणवाडीचे नाव", value: work.anganwadi_name },
                                    { icon: <Person />, label: "अंगणवाडी सेविका नाव", value: work.anganwadi_sevika_name },
                                    { icon: <Phone />, label: "अंगणवाडी सेविका संपर्क क्रमांक", value: work.anganwadi_sevika_contact },
                                ]}
                            />

                            <ConditionalInfoGroup
                                condition={work.has_anganwadi === "No"}
                                title="अंगणवाडी माहिती"
                                items={[
                                    { icon: <LocationOn />, label: "गावाचे नाव", value: work.anganwadi_village_name },
                                    { icon: <LocationOn />, label: "अंगणवाडीचे नाव", value: work.anganwadi_name },
                                    { icon: <Person />, label: "अंगणवाडी सेविका नाव", value: work.anganwadi_sevika_name },
                                    { icon: <Phone />, label: "अंगणवाडी सेविका संपर्क क्रमांक", value: work.anganwadi_sevika_contact },
                                    { icon: <CheckCircle />, label: "जागा आहे का? ", value: work.anganwadi_area_available },
                                    { icon: <Category />, label: "जागा प्रकार", value: work.anganwadi_area_type },
                                    { icon: <Straighten />, label: "क्षेत्रफळ ", value: work.anganwadi_area },
                                    { icon: <Straighten />, label: "अंतर (कि.मी.)", value: work.anganwadi_distance },
                                ]}
                            />

                            {/* Library */}
                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <InfoItem icon={<MenuBook />} label="तांड्यात वाचनालय आहे का?" value={work.has_library} />
                            </Grid>

                            <ConditionalInfoGroup
                                condition={work.has_library === "Yes"}
                                title="तांड्याच्या लायब्ररीची माहिती"
                                items={[
                                    { icon: <LocationOn />, label: "वाचनालयाचे नाव", value: work.library_name },
                                    { icon: <Person />, label: "वाचनालय व्यवस्थापकाचे नाव", value: work.library_manager_name },
                                    { icon: <Phone />, label: "संपर्क क्रमांक", value: work.library_manager_contact },
                                ]}
                            />

                            <ConditionalInfoGroup
                                condition={work.has_library === "No"}
                                title="वाचनालय जागा माहिती"
                                items={[
                                    { icon: <CheckCircle />, label: "जागा आहे का?", value: work.library_area_available },
                                    { icon: <Category />, label: "जागा उपलब्ध होऊ शकते का", value: work.library_space_source },
                                    { icon: <Straighten />, label: "क्षेत्रफळ (किमान ५ गुंठे)", value: work.library_area },
                                ]}
                            />

                            {/* Cremation Ground */}
                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <InfoItem icon={<Grass />} label="तांड्यात स्मशान भूमी आहे का?" value={work.has_cremation_ground} />
                            </Grid>

                            <ConditionalInfoGroup
                                condition={work.has_cremation_ground === "Yes"}
                                title="तांड्यातील स्मशान भूमीची माहिती"
                                items={[
                                    { icon: <CheckCircle />, label: "स्मशानभूमी सुस्थितीत आहे का?", value: work.cremation_repair_required },
                                    { icon: <Straighten />, label: "स्मशान भूमी बांधकाम क्षेत्रफळ", value: work.cremation_building_area },
                                    { icon: <Straighten />, label: "क्षेत्रफळ (किमान ५ गुंठे)", value: work.cremation_area },
                                ]}
                            />

                            <ConditionalInfoGroup
                                condition={work.has_cremation_ground === "No"}
                                title="स्मशानभूमी जागा माहिती"
                                items={[
                                    { icon: <CheckCircle />, label: "जागा आहे का? ", value: work.cremation_area_available },
                                    { icon: <Category />, label: "जागा प्रकार", value: work.cremation_area_type },
                                    { icon: <Straighten />, label: "क्षेत्रफळ (किमान ५ गुंठे)", value: work.cremation_area },
                                    { icon: <LocationOn />, label: "जागा उपलब्ध होऊ शकते का ", value: work.cremation_space_source },
                                    { icon: <CheckCircle />, label: "शासकीय योजनेतून प्रस्ताव सादर केला आहे का?", value: work.cremation_proposal_submitted },
                                    { icon: <Category />, label: "कोणत्या योजनेतून प्रस्ताव सादर केला आहे?", value: work.cremation_scheme_submitted_under },
                                ]}
                            />

                            {/* Community Hall */}
                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <InfoItem icon={<People />} label="तांड्यात सामाजिक सभागृह आहे का? " value={work.has_community_hall} />
                            </Grid>

                            <ConditionalInfoGroup
                                condition={work.has_community_hall === "Yes"}
                                title="तांड्यातील सामाजिक सभागृह माहिती"
                                items={[
                                    { icon: <CheckCircle />, label: "सामाजिक सभागृहास दुरुस्तीची गरज आहे का?", value: work.samajik_sabhagruh_repair_required },
                                ]}
                            />

                            <ConditionalInfoGroup
                                condition={work.has_community_hall === "No"}
                                title="सामाजिक सभागृह नसल्याची कारणे"
                                items={[
                                    { icon: <CheckCircle />, label: "जागा आहे का? ", value: work.hall_area_available },
                                    { icon: <Category />, label: "जागा प्रकार", value: work.hall_area_type },
                                    { icon: <LocationOn />, label: "जागा उपलब्ध होऊ शकते का ", value: work.samajik_sabhagruh_space_source },
                                    { icon: <Straighten />, label: "क्षेत्रफळ (किमान ५ गुंठे)", value: work.hall_area },
                                    { icon: <CheckCircle />, label: "शासकीय योजनेतून प्रस्ताव सादर केला आहे का?", value: work.cremation_proposal_submitted },
                                    { icon: <Category />, label: "कोणत्या योजनेतून प्रस्ताव सादर केला आहे?", value: work.cremation_scheme_submitted_under },
                                ]}
                            />

                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <InfoItem icon={<FitnessCenter />} label="पाणीपुरवठा योजना आहे का ?" value={work.has_water_supply_scheme} />
                            </Grid>

                            <ConditionalInfoGroup
                                condition={work.has_water_supply_scheme === "Yes"}
                                title="पाणीपुरवठा माहिती"
                                items={[
                                    { icon: <CheckCircle />, label: "नळ पाणीपुरवठा योजना मंजूर झाली आहे का?", value: work.tap_water_scheme_approved },
                                    { icon: <Water />, label: "नियमित पाणी पुरवठा होतो का?", value: work.regular_water_supply },
                                    { icon: <Source />, label: "पाणी पुरवठ्याचा स्रोत", value: work.water_source },
                                    { icon: <BeenhereRounded />, label: "कोणत्या योजनेमधून लाभ मिळाला आहे?", value: work.water_scheme_name },
                                ]}
                            />

                            <ConditionalInfoGroup
                                condition={work.has_water_supply_scheme === "No"}
                                title="पाणीपुरवठा माहिती"
                                items={[
                                    { icon: <CheckCircle />, label: "तांड्याला पाणी पुरवठा योजनेच्या मंजुरीसाठी शासनास प्रस्ताव सादर केला आहे का?", value: work.water_scheme_proposal_submitted },
                                ]}
                            />

                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <InfoItem icon={<FitnessCenter />} label="व्यायामशाळा आहे का ?" value={work.has_gym} />
                            </Grid>

                            <ConditionalInfoGroup
                                condition={work.has_gym === "Yes"}
                                title="व्यायामशाळा माहिती"
                                items={[
                                    { icon: <SportsGymnastics />, label: "व्यायामशाळा नाव", value: work.vyayamshala_name },
                                    { icon: <Phone />, label: "व्यायामशाळा संपर्क क्रमांक", value: work.vyayamshala_contact },
                                ]}
                            />

                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <InfoItem icon={<FitnessCenter />} label="लेखक / संत उपलब्ध आहेत का?" value={work.has_saint_or_writer} />
                            </Grid>

                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <InfoItem icon={<FitnessCenter />} label="बचत गट उपलब्ध आहेत का?" value={work.has_bachat_gat} />
                            </Grid>

                            <ConditionalInfoGroup
                                condition={work.has_bachat_gat === "Yes"}
                                title="बचत गट माहिती"
                                items={[
                                    { icon: <LocationOn />, label: "बचत गट नाव ", value: work.bachat_gat_name },
                                    { icon: <Phone />, label: "बचत गट संपर्क क्रमांक", value: work.bachat_gat_contact },
                                    { icon: <CheckCircle />, label: "बचत गट नोंदणीकृत आहे का ?", value: work.bachat_gat_registered },
                                    { icon: <Groups />, label: "बचत गटाची संख्या", value: work.bachat_gat_count },
                                ]}
                            />

                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <InfoItem icon={<RocketLaunch />} label="मुख्य रस्त्यापासून तांड्याला जाणारा रस्ता व्यवस्थित आहे का ?" value={work.main_road_condition_proper} />
                            </Grid>

                            <ConditionalInfoGroup
                                condition={work.main_road_condition_proper === "No"}
                                title="मुख्य रस्त्यापासून तांड्याला जाणारा रस्ता व्यवस्थित नसल्यास खालील माहिती"
                                items={[
                                    { icon: <LocationOn />, label: " शासकीय योजनेतून प्रस्ताव सादर केला आहे का?", value: work.main_road_proposal_submitted },
                                    { icon: <CheckCircle />, label: "कोणत्या योजनेतून प्रस्ताव सादर केला आहे?", value: work.main_road_scheme_submitted_under },
                                ]}
                            />

                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <InfoItem icon={<DirectionsBus />} label="बसस्टँड आहे का ?" value={work.has_bus_stand} />
                            </Grid>

                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <InfoItem icon={<SportsSoccer />} label="खेळाचे मैदान आहे का ?" value={work.has_playground} />
                            </Grid>

                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <InfoItem icon={<OtherHouses />} label="इतर अंतर्गत सुविधा आहेत का ?" value={work.other_facilities} />
                            </Grid>

                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <InfoItem icon={<Grass />} label="तांड्यात भजनी मंडळ आहे का?" value={work.has_bhajani_mandal} />
                            </Grid>

                            {/* Bhajani Mandal Table */}
                            {work?.bhajani_mandal?.length > 0 && (
                                <Grid size={{ xs: 12 }}>
                                    <Card
                                        sx={{
                                            border: "1px solid #e0e0e0",
                                            borderRadius: 2,
                                            boxShadow: 2,
                                            mb: 2,
                                        }}
                                    >
                                        {/* Header */}
                                        <Box
                                            display="flex"
                                            alignItems="center"
                                            gap={2}
                                            sx={{
                                                backgroundColor: "#e8f5e9",
                                                px: 3,
                                                py: 2,
                                                borderTopLeftRadius: 8,
                                                borderTopRightRadius: 8,
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    width: 38,
                                                    height: 38,
                                                    borderRadius: "50%",
                                                    backgroundColor: "tomato",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    color: "white",
                                                    fontWeight: "bold",
                                                    fontSize: 18,
                                                }}
                                            >
                                                <Groups />
                                            </Box>

                                            <Typography variant="h5" fontWeight={700}>
                                                तांड्यातील भजनी मंडळ
                                            </Typography>
                                        </Box>

                                        <Divider />

                                        {/* Scrollable Table */}
                                        <TableContainer component={Paper} sx={{ maxHeight: 300 }}>
                                            <Table size="small" stickyHeader>
                                                <TableHead>
                                                    <TableRow>
                                                        {["अ.क्र.", "भजनी मंडळाचे नाव", "सदस्याचे नाव", "सदस्यांची संख्या", "संपर्क क्र.", "पत्रव्यवहाराचा पत्ता"].map((h) => (
                                                            <TableCell key={h} sx={{ fontWeight: 600, bgcolor: 'primary.main', color: 'white' }}>
                                                                {h}
                                                            </TableCell>
                                                        ))}
                                                    </TableRow>
                                                </TableHead>

                                                <TableBody>
                                                    {work.bhajani_mandal.map((m: any, i: number) => (
                                                        <TableRow key={i}>
                                                            <TableCell>{i + 1}</TableCell>
                                                            <TableCell>{m.name || "-"}</TableCell>
                                                            <TableCell>{m.member_name || "-"}</TableCell>

                                                            <TableCell>
                                                                <Chip
                                                                    label={m.member_count || "-"}
                                                                    size="small"
                                                                    color={m.member_count ? "primary" : "default"}
                                                                />
                                                            </TableCell>

                                                            <TableCell>{m.contact_no || "-"}</TableCell>
                                                            <TableCell>{m.correspondence_address || "-"}</TableCell>
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    </Card>
                                </Grid>
                            )}
                        </Grid>
                    ))}
                </CardContent>
            </Card>
        </Box>
    );
};

export default TandaDevelopmentWorkInfoStep03;