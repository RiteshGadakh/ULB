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
    title: string;
    members: any[];
}

const TandaInfoCommitteeStep06 = ({ title, members }: Props) => {
    if (!members?.length) return null;

    return (
        <Card
            sx={{
                border: "1px solid #e0e0e0",
                borderRadius: 2,
                boxShadow: 2,
                height: "100%",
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
                        fontWeight: "bold",
                        color: "white",
                    }}
                >
                    F
                </Box>

                <Typography variant="h5" fontWeight={700}>
                    {title} ({members.length})
                </Typography>
            </Box>

            <Divider />

            {/* Table */}
            <TableContainer component={Paper} sx={{ maxHeight: 300, overflowY: "auto" }}>
                <Table size="small" stickyHeader>
                    <TableHead>
                        <TableRow>
                        {["अ.क्र.", "सदस्याचे नाव", "सदस्याचे पद", "संपर्क क्र."].map((h) => (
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
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Card>
    );
};

export default TandaInfoCommitteeStep06;