import { Grid, Card, CardContent, Typography, Divider } from "@mui/material";
import InfoItem from "./InfoItem";
import { JSX } from "react";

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

export default ConditionalInfoGroup;