import { Box, Typography, Stack, Chip } from "@mui/material";

type InfoCardItemProps = {
    label: string;
    value?: React.ReactNode;
    icon?: React.ReactNode;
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

export default InfoItem;