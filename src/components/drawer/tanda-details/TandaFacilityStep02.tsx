import { Avatar, Box, Card, CardContent, CardHeader, Divider, Grid, Typography, Table, TableHead, TableRow, TableCell, TableBody, TableContainer, Paper, Chip, } from "@mui/material";
import { HouseSiding, HomeWorkOutlined, School, SchoolOutlined, Place, Person, Phone, LocalDrink, Store, InfoOutlined, LocalHospital, LocationOn, Vaccines, Pets, CalendarMonth, People, Business, Groups, CheckCircle, Cancel, HelpOutline, Engineering, TempleHindu, Bolt, Water, DirectionsBus, Autorenew, Schedule, Receipt, BeachAccessTwoTone, Home, LocationCity, } from "@mui/icons-material";

import ConditionalInfoGroup from "./ConditionalInfoGroup";
import InfoItem from "./InfoItem";

interface Props {
    facilities: any[];
}

const TandaFacilityStep02 = ({ facilities }: Props) => {
    if (!facilities?.length) return null;

    return (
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
                    B
                </Box>

                <Typography variant="h5" fontWeight={700}>
                    Tanda Facilities / तांडा सुविधा
                </Typography>
            </Box>

            <Divider />

            <CardContent>
                {facilities.map((facility, idx) => (
                    <Grid container spacing={2} key={idx}>
                        {/* Primary School */}

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <InfoItem icon={<HomeWorkOutlined />} label="तांड्यात प्राथमिक / माध्यमिक शाळा आहे का?" value={facility.has_primary_secondary_school} />
                        </Grid>

                        <ConditionalInfoGroup
                            condition={facility.has_primary_secondary_school === "No"}
                            title="तांड्याच्या जवळच्या शाळेची माहिती"
                            items={[
                                { icon: <School />, label: "शाळेचे नाव", value: facility.school_name, },
                                { icon: <SchoolOutlined />, label: "शाळा", value: facility.sch, },
                                { icon: <SchoolOutlined />, label: "शाळेचा प्रकार", value: facility.school_management, },
                                { icon: <Place />, label: "गावाचे नाव", value: facility.school_village_name, },
                                { icon: <Person />, label: "मुख्याध्यापकाचे नाव", value: facility.headmaster_name, },
                                { icon: <Phone />, label: "मुख्याध्यापक संपर्क", value: facility.school_contact_no, },
                                { icon: <Place />, label: "अंतर (Km)", value: facility.school_distance, },
                            ]}
                        />

                        <ConditionalInfoGroup
                            condition={facility.has_primary_secondary_school === "Yes"}
                            title="तांड्याच्या शाळेची माहिती"
                            items={[
                                { icon: <School />, label: "शाळेचे नाव", value: facility.school_name, },
                                { icon: <SchoolOutlined />, label: "शाळा", value: facility.school_type, },
                                { icon: <Place />, label: "शाळेचा प्रकार", value: facility.school_village_name, },
                                { icon: <Person />, label: "मुख्याध्यापकाचे नाव", value: facility.headmaster_name, },
                                { icon: <Phone />, label: "मुख्याध्यापक संपर्क", value: facility.school_contact_no, },
                            ]}
                        />


                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <InfoItem icon={<School />} label="तांड्यात महाविद्यालय आहे का ?" value={facility.has_higher_secondary_school} />
                        </Grid>
                        <ConditionalInfoGroup
                            condition={facility.has_higher_secondary_school === "No"}
                            title="जवळच्या महाविद्यालयाची माहिती"
                            items={[
                                { icon: <School />, label: "महाविद्यालयाचे नाव", value: facility.college_name, },
                                { icon: <Place />, label: "गावाचे नाव", value: facility.college_village_name, },
                                { icon: <Person />, label: "प्राचार्याचे नाव", value: facility.principal_name, },
                                { icon: <Phone />, label: "संपर्क क्रमांक", value: facility.college_contact_no, },
                                { icon: <Place />, label: "अंतर (Km)", value: facility.college_distance, },
                            ]}
                        />

                        <ConditionalInfoGroup
                            condition={facility.has_higher_secondary_school === "Yes"}
                            title="महाविद्यालयाची माहिती"
                            items={[
                                { icon: <School />, label: "महाविद्यालयाचे नाव", value: facility.college_name, },
                                { icon: <Person />, label: "प्राचार्याचे नाव", value: facility.principal_name, },
                                { icon: <Phone />, label: "संपर्क क्रमांक", value: facility.college_contact_no, },
                            ]}
                        />


                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <InfoItem icon={<LocalDrink />} label="तांड्यात दूध संकलन केंद्र आहे का?" value={facility.has_milk_collection_center} />
                        </Grid>

                        <ConditionalInfoGroup
                            condition={facility.has_milk_collection_center === "Yes"}
                            title="दूध संकलन केंद्र माहिती"
                            items={[
                                { icon: <Store />, label: "दूध केंद्राचे नाव", value: facility.milk_collection_name, },
                                { icon: <Person />, label: "दूध केंद्र मालकाचे नाव", value: facility.milk_owner_name, },
                                { icon: <Phone />, label: "संपर्क क्रमांक", value: facility.milk_contact_no, },
                                { icon: <InfoOutlined />, label: "दूध संकलन क्षमता (प्रति लिटर)", value: facility.milk_capacity, },
                            ]}
                        />

                        <ConditionalInfoGroup
                            condition={facility.has_milk_collection_center === "No"}
                            title="दूध संकलन केंद्र माहिती"
                            items={[
                                { icon: <Place />, label: "गावाचे नाव", value: facility.milk_village_name, },
                                { icon: <Store />, label: "दूध केंद्राचे नाव", value: facility.milk_collection_name, },
                                { icon: <Person />, label: "दूध केंद्र मालकाचे नाव", value: facility.milk_owner_name, },
                                { icon: <Phone />, label: "संपर्क क्रमांक", value: facility.milk_contact_no, },
                                { icon: <InfoOutlined />, label: "दूध संकलन क्षमता (प्रति लिटर)", value: facility.milk_capacity, },
                                { icon: <Place />, label: "अंतर (Km)", value: facility.milk_center_distance, },
                            ]}
                        />

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <InfoItem icon={<LocalHospital />} label="तांड्यात आरोग्य केंद्र आहे का ?" value={facility.has_arogya_kendra} />
                        </Grid>

                        <ConditionalInfoGroup
                            condition={facility.has_arogya_kendra === "No"}
                            title="आरोग्य केंद्र माहिती"
                            items={[
                                { icon: <Home />, label: "गावाचे नाव", value: facility.health_village_name, },
                                { icon: <Person />, label: "आरोग्य अधिकाऱ्याचे नाव", value: facility.health_officer_name, },
                                { icon: <Phone />, label: "आरोग्य अधिकाऱ्याचा संपर्क क्रमांक", value: facility.health_contact_no, },
                                { icon: <Person />, label: "परिचारिकेचे नाव", value: facility.nurse_name, },
                                { icon: <Phone />, label: "परिचारिकेचा संपर्क क्रमांक", value: facility.nurse_contact_no, },
                                { icon: <Place />, label: "अंतर (Km)", value: facility.health_distance, },
                            ]}
                        />

                        <ConditionalInfoGroup
                            condition={facility.has_arogya_kendra === "Yes"}
                            title="आरोग्य केंद्र माहिती"
                            items={[
                                { icon: <Person />, label: "आरोग्य अधिकाऱ्याचे नाव", value: facility.health_officer_name, },
                                { icon: <Phone />, label: "आरोग्य अधिकाऱ्याचा संपर्क क्रमांक", value: facility.health_contact_no, },
                                { icon: <Person />, label: "परिचारिकेचे नाव", value: facility.health_contact_no, },
                                { icon: <Phone />, label: "परिचारिकेचा संपर्क क्रमांक", value: facility.health_contact_no, },
                            ]}
                        />

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <InfoItem icon={<LocalHospital />} label="तांड्यात औषध दुकान आहे का ?" value={facility.has_medical_shop} />
                        </Grid>

                        <ConditionalInfoGroup
                            condition={facility.has_medical_shop === "No"}
                            title="औषध दुकान माहिती"
                            items={[
                                { icon: <LocationOn />, label: "गावाचे नाव", value: facility.medical_village_name, },
                                { icon: <Person />, label: "औषध दुकानाचे नाव", value: facility.medical_name, },
                                { icon: <Person />, label: "औषध दुकान मालकाचे नाव", value: facility.medical_owner_name, },
                                { icon: <Phone />, label: "औषध दुकान मालकाचा संपर्क क्रमांक", value: facility.medical_contact_no, },
                                { icon: <Place />, label: "अंतर (Km)", value: facility.medical_distance, },
                            ]}
                        />

                        <ConditionalInfoGroup
                            condition={facility.has_medical_shop === "Yes"}
                            title="औषध दुकान माहिती"
                            items={[
                                { icon: <Home />, label: "औषध दुकानाचे नाव", value: facility.medical_name, },
                                { icon: <Person />, label: "औषध दुकान मालकाचे नाव", value: facility.medical_owner_name, },
                                { icon: <Phone />, label: "संपर्क क्रमांक", value: facility.medical_contact_no, },
                            ]}
                        />

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <InfoItem icon={<Vaccines />} label="तांड्यात पशुवैद्यकीय दवाखाना आहे का ? " value={facility.has_veterinary_center} />
                        </Grid>
                        <ConditionalInfoGroup
                            condition={facility.has_veterinary_center === "No"}
                            title="पशुवैद्यकीय केंद्र माहिती"
                            items={[
                                { icon: <Home />, label: "गावाचे नाव", value: facility.veterinary_village_name, },
                                { icon: <Person />, label: "पशुवैद्यकीय अधिकाऱ्याचे नाव", value: facility.veterinary_officer_name, },
                                { icon: <Phone />, label: "पशुवैद्यकीय अधिकाऱ्याचा संपर्क क्रमांक", value: facility.veterinary_contact_no, },
                                { icon: <Person />, label: "पशुवैद्यकीय शिपायाचे नाव", value: facility.shipai_name, },
                                { icon: <Phone />, label: "पशुवैद्यकीय शिपायाचा संपर्क क्रमांक", value: facility.shipai_contact_no, },
                                { icon: <LocationCity />, label: "अंतर (Km)", value: facility.veterinary_distance, },
                            ]}
                        />

                        <ConditionalInfoGroup
                            condition={facility.has_veterinary_center === "Yes"}
                            title="पशुवैद्यकीय केंद्र माहिती"
                            items={[
                                { icon: <Person />, label: "पशुवैद्यकीय अधिकाऱ्याचे नाव", value: facility.veterinary_officer_name, },
                                { icon: <Phone />, label: "पशुवैद्यकीय अधिकाऱ्याचा संपर्क क्रमांक", value: facility.veterinary_contact_no, },
                                { icon: <Person />, label: "पशुवैद्यकीय शिपायाचे नाव", value: facility.shipai_name, },
                                { icon: <Phone />, label: "पशुवैद्यकीय शिपायाचा संपर्क क्रमांक", value: facility.shipai_contact_no, },
                            ]}
                        />

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <InfoItem icon={<Pets />} label="जनावरांची संख्या" value={facility.total_live_stock} />
                        </Grid>

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <InfoItem icon={<HouseSiding />} label="तांड्यात गोशाळा आहे का ?" value={facility.has_goshala} />
                        </Grid>
                        <ConditionalInfoGroup
                            condition={facility.has_goshala === "Yes"}
                            title="गौशाळा माहिती"
                            items={[
                                { icon: <HouseSiding />, label: "गौशाळेचे नाव", value: facility.gaushala_name, },
                                { icon: <Person />, label: "मालकाचे नाव", value: facility.gaushala_owner_name, },
                                { icon: <Phone />, label: "संपर्क क्रमांक", value: facility.gaushala_contact_no, },
                                { icon: <Pets />, label: "जनावरांची संख्या", value: facility.gaushala_livestock, },
                                { icon: <Receipt />, label: "नोंदणीकृत गोशाळा आहे का", value: facility.goshala_registered, },
                            ]}
                        />

                        <ConditionalInfoGroup
                            condition={facility.has_goshala === "No"}
                            title="गौशाळा माहिती"
                            items={[
                                { icon: <LocationOn />, label: "गौशाळा गावाचे नाव", value: facility.gaushala_village_name, },
                                { icon: <HouseSiding />, label: "गौशाळेचे नाव", value: facility.gaushala_name, },
                                { icon: <Person />, label: "मालकाचे नाव", value: facility.gaushala_owner_name, },
                                { icon: <Phone />, label: "संपर्क क्रमांक", value: facility.gaushala_contact_no, },
                                { icon: <Pets />, label: "जनावरांची संख्या", value: facility.gaushala_livestock, },
                                { icon: <Receipt />, label: "नोंदणीकृत गोशाळा आहे का", value: facility.goshala_registered, },
                                { icon: <Place />, label: "अंतर (Km)", value: facility.gaushala_distance, },
                            ]}
                        />

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <InfoItem icon={<Store />} label="तांड्यात रेशन दुकान आहे का ?" value={facility.has_ration_shop} />
                        </Grid>

                        <ConditionalInfoGroup
                            condition={facility.has_ration_shop === "Yes"}
                            title="रेशन दुकान माहिती"
                            items={[
                                { icon: <Store />, label: "रेशन दुकानाचे नाव", value: facility.ration_shop_name, },
                                { icon: <Person />, label: "मालकाचे नाव", value: facility.ration_owner_name, },
                                { icon: <Phone />, label: "संपर्क क्रमांक", value: facility.ration_contact_no, },
                                { icon: <People />, label: "कार्डधारक संख्या", value: facility.no_of_card_holders, },
                            ]}
                        />

                        <ConditionalInfoGroup
                            condition={facility.has_ration_shop === "No"}
                            title="रेशन दुकान माहिती"
                            items={[
                                { icon: <LocationOn />, label: "रेशन दुकान गावाचे नाव", value: facility.ration_village_name, },
                                { icon: <Store />, label: "रेशन दुकानाचे नाव", value: facility.ration_shop_name, },
                                { icon: <Person />, label: "मालकाचे नाव", value: facility.ration_owner_name, },
                                { icon: <Phone />, label: "संपर्क क्रमांक", value: facility.ration_contact_no, },
                                { icon: <People />, label: "कार्डधारक संख्या", value: facility.no_of_card_holders, },
                                { icon: <Place />, label: "अंतर (Km)", value: facility.ration_distance, },
                            ]}
                        />

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <InfoItem icon={<Business />} label="FPO Available / FPO उपलब्ध" value={facility.has_fpo} />
                        </Grid>
                        <ConditionalInfoGroup
                            condition={facility.has_fpo === "No"}
                            title="FPO माहिती (Farmer Producer Organization)"
                            items={[
                                { icon: <LocationOn />, label: "FPO गावाचे नाव", value: facility.fpo_village_name, },
                                { icon: <Business />, label: "शेतकरी उत्पादक कंपनीचे नाव", value: facility.fpo_name, },
                                { icon: <Person />, label: "शेतकरी उत्पादक संचालकाचे नाव", value: facility.fpo_director_name, },
                                { icon: <Phone />, label: "संपर्क क्रमांक", value: facility.fpo_contact_no, },
                                { icon: <Groups />, label: "सदस्य संख्या", value: facility.fpo_member_count, },
                                { icon: <InfoOutlined />, label: "FPO तपशील", value: facility.fpo_detail, },
                                { icon: <Place />, label: "अंतर (Km)", value: facility.fpo_distance, },
                            ]}
                        />

                        <ConditionalInfoGroup
                            condition={facility.has_fpo === "Yes"}
                            title="FPO माहिती (Farmer Producer Organization)"
                            items={[
                                { icon: <Business />, label: "FPO चे नाव", value: facility.fpo_name, },
                                { icon: <Person />, label: "शेतकरी उत्पादक कंपनीचे नाव", value: facility.fpo_name, },
                                { icon: <Phone />, label: "शेतकरी उत्पादक संचालकाचे नाव", value: facility.fpo_director_name, },
                                { icon: <Phone />, label: "संपर्क क्रमांक", value: facility.fpo_contact_no, },
                                { icon: <Groups />, label: "सदस्य संख्या", value: facility.fpo_member_count, },
                                { icon: <InfoOutlined />, label: "FPO तपशील", value: facility.fpo_detail, },
                            ]}
                        />

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <InfoItem icon={<Bolt />} label="तांड्यात नियमित विद्युत पुरवठा होत आहे का?" value={facility.has_regular_electricity} />
                        </Grid>

                        <ConditionalInfoGroup
                            condition={facility.has_regular_electricity === "No"}
                            title="नियमित विद्युत पुरवठा होत नाही - माहिती"
                            items={[
                                { icon: <BeachAccessTwoTone />, label: "कारण", value: facility.fpo_director_name, },
                                { icon: <InfoOutlined />, label: "किती वेळ लोड शेडिंग असते (तास)", value: facility.fpo_contact_no, },
                            ]}
                        />

                        <ConditionalInfoGroup
                            condition={facility.has_regular_electricity === "Yes"}
                            title="वायरमनची माहिती"
                            items={[
                                { icon: <Phone />, label: "वायरमनचे नाव", value: facility.fpo_director_name, },
                                { icon: <Phone />, label: "वायरमन संपर्क क्रमांक", value: facility.fpo_contact_no, },
                            ]}
                        />

                        {/* Development Works Table */}
                        {facility?.development_works?.length > 0 && (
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
                                            <Engineering />
                                        </Box>

                                        <Typography variant="h6" fontWeight={700}>
                                            विकास कामे (Development Works)
                                        </Typography>
                                    </Box>

                                    <Divider />

                                    <TableContainer component={Paper} sx={{ maxHeight: 300, overflowY: "auto", }}>
                                        <Table size="small" stickyHeader>
                                            <TableHead>
                                                <TableRow>
                                                    {["अ.क्र.", "कामाचे नाव", "कामाची स्थिती", "कामाचा स्वरूप ", "निधी तरतूद", "कोणत्या योजनेतून काम घेतले आहे"].map((h) => (
                                                        <TableCell key={h} sx={{ fontWeight: 600, bgcolor: "primary.main", color: 'white' }}>{h}</TableCell>
                                                    ))}
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {facility.development_works.map((work: any, i: number) => (
                                                    <TableRow key={i}>
                                                        <TableCell>{i + 1}</TableCell>
                                                        <TableCell>{work.work_name || "-"}</TableCell>
                                                        <TableCell>{work.work_type || "-"}</TableCell>
                                                        <TableCell>
                                                            <Chip
                                                                icon={
                                                                    work.work_status === "Completed"
                                                                        ? <CheckCircle />
                                                                        : work.work_status === "Ongoing"
                                                                            ? <Autorenew />
                                                                            : <Schedule />
                                                                }
                                                                label={work.work_status || "N/A"}
                                                                size="small"
                                                            />
                                                        </TableCell>
                                                        <TableCell>{work.fund ? `₹ ${work.fund}` : "-"}</TableCell>
                                                        <TableCell>{work.department || "-"}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                </Card>
                            </Grid>
                        )}

                        {/* Religious Place Table */}
                        {facility?.religious_place?.length > 0 && (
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
                                            <TempleHindu />
                                        </Box>

                                        <Typography variant="h6" fontWeight={700}>
                                            तांड्यातील धार्मिक स्थळांची माहिती
                                        </Typography>
                                    </Box>

                                    <Divider />

                                    <TableContainer component={Paper} sx={{ maxHeight: 300, overflowY: "auto", }}>
                                        <Table size="small" stickyHeader>
                                            <TableHead>
                                                <TableRow>
                                                    {[
                                                        "अ.क्र.",
                                                        "देवस्थानचे नाव",
                                                        "विश्वस्थाचे नाव",
                                                        "संपर्क क्र.",
                                                        "जागा आहे का",
                                                        "जागा प्रकार",
                                                        "क्षेत्रफळ",
                                                        "प्रस्ताव सादर केला आहे का",
                                                        "कोणत्या योजनेतून प्रस्ताव सादर केला आहे",
                                                        "दर्जा",
                                                        "निधी",
                                                    ].map((h) => (
                                                        <TableCell key={h} sx={{ fontWeight: 600, bgcolor: 'primary.main', color: 'white' }}>
                                                            {h}
                                                        </TableCell>
                                                    ))}
                                                </TableRow>
                                            </TableHead>

                                            <TableBody>
                                                {facility.religious_place.map((place: any, i: number) => (
                                                    <TableRow key={i}>
                                                        <TableCell>{i + 1}</TableCell>
                                                        <TableCell>{place.place_name || "-"}</TableCell>
                                                        <TableCell>{place.trustee_name || "-"}</TableCell>
                                                        <TableCell>{place.contact_number || "-"}</TableCell>

                                                        <TableCell>
                                                            <Chip
                                                                label={place.is_land_available || "N/A"}
                                                                color={
                                                                    place.is_land_available === "Yes"
                                                                        ? "success"
                                                                        : place.is_land_available === "No"
                                                                            ? "error"
                                                                            : "default"
                                                                }
                                                                size="small"
                                                            />
                                                        </TableCell>

                                                        <TableCell>{place.land_type || "-"}</TableCell>
                                                        <TableCell>
                                                            {place.land_area
                                                                ? `${(place.land_area * 10.7639).toFixed(2)} sq.ft`
                                                                : "-"}
                                                        </TableCell>

                                                        <TableCell>
                                                            <Chip
                                                                label={place.has_proposal_submitted || "N/A"}
                                                                color={
                                                                    place.has_proposal_submitted === "Yes"
                                                                        ? "success"
                                                                        : place.has_proposal_submitted === "No"
                                                                            ? "warning"
                                                                            : "default"
                                                                }
                                                                size="small"
                                                            />
                                                        </TableCell>

                                                        <TableCell>
                                                            {place.religious_place_scheme_submitted_under || "-"}
                                                        </TableCell>

                                                        <TableCell>{place.darja || "-"}</TableCell>
                                                        <TableCell> {place.fund ? `₹ ${place.fund}` : "-"} </TableCell>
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
    );
};

export default TandaFacilityStep02;