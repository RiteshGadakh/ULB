import { Box, Card, Divider, Typography, TableContainer, Paper, Table, TableHead, TableRow, TableCell, TableBody, Chip, } from "@mui/material";
import { Groups } from "@mui/icons-material";

interface Props {
    members: any[];
}

interface Props {
    members: any[];
}

const TandaSamitiInfo04 = ({ members }: Props) => {
    if (!members?.length) return null;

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
                    D
                </Box>

                <Typography variant="h5" fontWeight={700}>
                    Tanda Samiti Members / तांडा समिती सदस्य ({members.length})
                </Typography>
            </Box>
            <Divider />

            {/* Table */}
            <TableContainer component={Paper} sx={{ maxHeight: 300, overflowY: "auto" }}>
                <Table size="small" stickyHeader>
                    <TableHead>
                        <TableRow>
                            {[
                                "अ.क्र.",
                                "सदस्याचे नाव",
                                "पदनाम",
                                "संपर्क क्र.",
                                "पत्रव्यवहाराचा पत्ता",
                                "जन्म तारीख",
                                "ई-मेल आयडी",
                            ].map((h) => (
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
                        {members.map((m: any, idx: number) => (
                            <TableRow key={m.uuid || idx}>
                                <TableCell>{idx + 1}</TableCell>
                                <TableCell>{m.name || "-"}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={m.designation || "-"}
                                        size="small"
                                        color="primary"
                                        variant="outlined"
                                    />
                                </TableCell>
                                <TableCell>{m.mobile_no || "-"}</TableCell>
                                <TableCell>{m.correspondence_address || "-"}</TableCell>
                                <TableCell>
                                    {m.date_of_birth
                                        ? new Date(m.date_of_birth).toLocaleDateString("en-GB")
                                        : "-"}
                                </TableCell>
                                <TableCell>{m.email_id || "-"}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Card>
    );
};

export default TandaSamitiInfo04;
