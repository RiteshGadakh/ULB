import { Avatar, Card, CardContent, CardHeader, Divider, Grid, Typography, Tooltip, Box, } from "@mui/material"; import InfoOutlineRounded from "@mui/icons-material/InfoOutlineRounded";
import { LocalActivity, LocationCityOutlined, LocationCityTwoTone, HomeWorkOutlined, Landscape, AccountBalance, Public, SquareFoot, MaleOutlined, FemaleOutlined, BoyOutlined, GirlOutlined, TransgenderOutlined, AllOutOutlined, Person, Description, Event, EventAvailable, Groups, AssignmentTurnedIn, } from "@mui/icons-material";

import InfoItem from "./InfoItem";
import ConditionalInfoGroup from "./ConditionalInfoGroup";

const BasicInfoDetails = ({ tandaDetails }: any) => {
    if (!tandaDetails) return null;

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
                    A
                </Box>

                <Typography variant="h6" fontWeight={700}>
                    प्राथमिक माहिती / Basic Info
                </Typography>
            </Box>

            <Divider />

            {/* Content */}
            <CardContent sx={{ p: 3 }}>
                <Grid container spacing={2}>
                    {/* Basic */}
                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                        <InfoItem label="जिल्हा" value={tandaDetails?.district_name} icon={<LocationCityTwoTone />} />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                        <InfoItem label="तालुका" value={tandaDetails?.taluka_name} icon={<LocationCityTwoTone />} />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                        <InfoItem label="ग्रामपंचायत नाव" value={tandaDetails?.gram_panchayat_name} icon={<LocationCityOutlined />} />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                        <InfoItem label="तांडा नाव" value={tandaDetails?.tanda_name} icon={<LocalActivity />} />
                    </Grid>

                    {/* Population 2011 */}
                    <ConditionalInfoGroup
                        condition={true}
                        title="जनगणना २०११ नुसार लोकसंख्या"
                        items={[
                            { icon: <MaleOutlined />, label: "पुरुष संख्या", value: tandaDetails?.male_population },
                            { icon: <FemaleOutlined />, label: "महिला संख्या", value: tandaDetails?.female_population },
                            { icon: <BoyOutlined />, label: "अल्पवयीन मुले", value: tandaDetails?.boy_population },
                            { icon: <GirlOutlined />, label: "अल्पवयीन मुली", value: tandaDetails?.girl_population },
                            { icon: <TransgenderOutlined />, label: "इतर", value: tandaDetails?.other_population },
                            { icon: <AllOutOutlined />, label: "एकूण लोकसंख्या", value: tandaDetails?.total_population },
                        ]}
                    />

                    {/* Population 2026 */}
                    <ConditionalInfoGroup
                        condition={true}
                        title="१ जानेवारी २०२६ नुसार लोकसंख्या"
                        items={[
                            { icon: <MaleOutlined />, label: "महिला संख्या", value: tandaDetails?.male_population_2026 },
                            { icon: <FemaleOutlined />, label: "महिला संख्या", value: tandaDetails?.female_population_2026 },
                            { icon: <BoyOutlined />, label: "अल्पवयीन मुले", value: tandaDetails?.boy_population_2026 },
                            { icon: <GirlOutlined />, label: "अल्पवयीन मुली", value: tandaDetails?.girl_population_2026 },
                            { icon: <TransgenderOutlined />, label: "इतर", value: tandaDetails?.other_population_2026 },
                            { icon: <AllOutOutlined />, label: "एकूण लोकसंख्या", value: tandaDetails?.total_population_2026 },
                        ]}
                    />

                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                        <InfoItem
                            label="ग्रामपंचायतीची स्वतंत्र इमारत आहे का ?"
                            value={tandaDetails?.has_gram_panchayat_building}
                            icon={<HomeWorkOutlined />}
                        />
                    </Grid>

                    <ConditionalInfoGroup
                        condition={tandaDetails?.has_gram_panchayat_building === "No"}
                        title="इमारत नसल्यास खालील माहिती"
                        items={[
                            { icon: <Landscape />, label: " जागा आहे का ?", value: tandaDetails?.is_land_available },
                            { icon: <AccountBalance />, label: "मातोश्री योजनेअंतर्गत प्रस्ताव सादर केला आहे का ?", value: tandaDetails?.has_matoshri_proposal },
                            { icon: <Public />, label: "जागा निवडा", value: tandaDetails?.land_type },
                            { icon: <SquareFoot />, label: "क्षेत्रफळ (किमान ५ गुंठे)", value: tandaDetails?.land_area },
                        ]}
                    />

                    <ConditionalInfoGroup
                        condition={tandaDetails?.has_gram_panchayat_building === "Yes"}
                        title="इमारत असल्यास खालील माहिती"
                        items={[
                            { icon: <AccountBalance />, label: "1) असल्यास ग्रामपंचायत इमारतीला दुरुस्तीची गरज आहे का?", value: tandaDetails?.gp_building_repair },
                            { icon: <Landscape />, label: "2) जीर्ण असल्यास नवीन ग्रामपंचायत इमारतीचा प्रस्ताव सादर केला आहे का?", value: tandaDetails?.gp_building_proposal },
                        ]}
                    />

                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                        <InfoItem
                            label="तांड्याची स्वतंत्र ग्रामपंचायत आहे का?"
                            value={tandaDetails?.is_independent_gram_panchayat}
                            icon={<HomeWorkOutlined />}
                        />
                    </Grid>

                    <ConditionalInfoGroup
                        condition={tandaDetails?.is_independent_gram_panchayat === "No"}
                        title="स्वतंत्र ग्रामपंचायत नसल्यास खालील माहिती"
                        items={[
                            { icon: <Landscape />, label: "1) शासन निर्णयानुसार ७०० लोकसंख्या आहे का?", value: tandaDetails?.population_as_per_gr },
                            { icon: <AccountBalance />, label: "2) ७०० लोकसंख्या असल्यास स्वतंत्र ग्रामपंचायतीचा प्रस्ताव सादर केला आहे का?", value: tandaDetails?.submitted_gp_proposal },
                            { icon: <Public />, label: "3) प्रस्ताव सादर केला असल्यास तो कोणाकडे केला?", value: tandaDetails?.proposal_submitted_authorities },
                        ]}
                    />

                    <ConditionalInfoGroup
                        condition={tandaDetails?.has_gram_panchayat_building === "Yes"}
                        title="स्वतंत्र ग्रामपंचायत आसल्यास खालील माहिती"
                        items={[
                            { icon: <AccountBalance />, label: "1) असल्यास स्वतंत्र इमारत आहे का ?", value: tandaDetails?.is_gp_building },
                            { icon: <Landscape />, label: "2) इमारत सुस्थितीत आहे का ?", value: tandaDetails?.is_gp_building_condition },
                        ]}
                    />

                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                        <InfoItem
                            label="नविन धोरणानुसार ग्रामपंचायत महसुल दर्जास पात्र आहे का ?"
                            value={tandaDetails?.eligible_as_revenue}
                            icon={<HomeWorkOutlined />}
                        />
                    </Grid>
                    {tandaDetails?.eligible_as_revenue === "Yes" && (
                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <InfoItem
                                label="पात्र असेल तर प्रस्ताव विभागास सादर केला का ?"
                                value={tandaDetails?.proposal_submitted}
                                icon={<HomeWorkOutlined />}
                            />
                        </Grid>
                    )}

                    <ConditionalInfoGroup
                        condition={tandaDetails?.proposal_submitted === "Yes"}
                        title="प्रस्ताव सादर केला असल्यास खालील माहिती"
                        items={[
                            { icon: <Landscape />, label: "ठराव दिनांक", value: tandaDetails?.resolution_date },
                            { icon: <AccountBalance />, label: "सादर केल्याचा दिनांक", value: tandaDetails?.submission_date },
                            { icon: <Public />, label: "संबंधित अधिकारी", value: tandaDetails?.concerned_officer },
                            { icon: <Public />, label: "प्रस्ताव स्थिती", value: tandaDetails?.proposal },
                        ]}
                    />

                    <ConditionalInfoGroup
                        condition={true}
                        title="प्रधानमंत्री आवास घरकुल योजनेबाबत माहिती"
                        items={[
                            { icon: <Person />, label: "Tanda Total House / एकूण घरांची संख्या", value: tandaDetails?.tanda_total_houses },
                            { icon: <AssignmentTurnedIn />, label: "प्रधानमंत्री आवास योजनेअंतर्गत एकूण घरकुलांची माहिती ", value: tandaDetails?.total_housing_scheme_info },
                            { icon: <Description />, label: "प्रधानमंत्री आवास योजनेअंतर्गत मंजूर घरकुल", value: tandaDetails?.approved_houses },
                            { icon: <Event />, label: "प्रधानमंत्री आवास योजनेअंतर्गत शिल्लक घरकुल", value: tandaDetails?.remaining_houses },
                        ]}
                    />
                    <ConditionalInfoGroup
                        condition={true}
                        title="यशवतंराव चव्हाण मुक्त वसाहत घरकुल योजने बाबतची माहिती"
                        items={[
                            { icon: <Person />, label: "Tanda Total House / एकूण घरांची संख्या", value: tandaDetails?.tanda_total_houses_obc },
                            { icon: <AssignmentTurnedIn />, label: "Total Housing Info / एकूण OBC घरकुलांची माहिती", value: tandaDetails?.total_housing_scheme_info_obc },
                            { icon: <Description />, label: "Approved Housing / OBC मंजूर घरकुल", value: tandaDetails?.approved_houses_obc },
                            { icon: <Event />, label: "Remaining Housing / शिल्लक OBC घरकुल", value: tandaDetails?.remaining_houses_obc },
                        ]}
                    />

                </Grid>
            </CardContent>
        </Card>
    );
};

export default BasicInfoDetails;