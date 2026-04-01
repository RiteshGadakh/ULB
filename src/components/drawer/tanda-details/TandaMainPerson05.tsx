import {
    Box,
    Card,
    Divider,
    Typography,
    TableContainer,
    Paper,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Chip,
} from "@mui/material";
import { AccountCircle } from "@mui/icons-material";

interface Props {
    persons: any[];
}

const TandaImportantPersonsInfo = ({ persons }: Props) => {
    if (!persons?.length) return null;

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
                   E
                </Box>

                <Typography variant="h5" fontWeight={700}>
                    Tanda Main Persons / तांड्यातील प्रमुख व्यक्ती ({persons.length})
                </Typography>
            </Box>

            <Divider />

            {/* Table */}
            <TableContainer component={Paper} sx={{ maxHeight: 300, overflowY: "auto" }}>
                <Table size="small" stickyHeader>
                    <TableHead>
                        <TableRow>
                            {["अ.क्र.", "सदस्याचे नाव", "सदस्याचे पद", "संपर्क "].map((h) => (
                                <TableCell
                                    key={h}
                                    sx={{
                                        fontWeight: 600,
                                        bgcolor: "primary.main",
                                        color: "white",
                                    }}
                                >
                                    {h}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {persons.map((member: any, idx: number) => (
                            <TableRow key={member.uuid || idx}>
                                <TableCell>{idx + 1}</TableCell>
                                <TableCell>{member.name || "-"}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={member.designation || "-"}
                                        size="small"
                                        color="primary"
                                        variant="outlined"
                                    />
                                </TableCell>
                                <TableCell>{member.mobile_no || "-"}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Card>
    );
};

export default TandaImportantPersonsInfo;