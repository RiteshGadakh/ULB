import { Box, Card, CardHeader, Collapse, Grid, IconButton, keyframes, Paper, Stack, styled, Typography, useTheme } from "@mui/material";

export const StyledCard = styled(Card)(({ theme }) => ({
    boxShadow: theme.shadows[2],
    backgroundColor: theme.palette.background.paper,
    border: `1px solid ${theme.palette.divider}`,
}));

export const StyledCardHeader = styled(CardHeader)(({ theme }) => ({
    backgroundColor: theme.palette.grey[50],
    padding: theme.spacing(1.5, 2),
    "& .MuiCardHeader-title": {
        fontWeight: 500,
        fontSize: "1rem",
        color: theme.palette.text.primary,
    },
    "& .MuiCardHeader-avatar": {
        color: theme.palette.primary.main,
        fontSize: "1.5rem",
    },
}));

export const InfoItem = ({ label, value, sm, md }: { label: string | React.ReactNode; value: string | number | null | React.ReactNode, sm?: number, md?: number }) => {
    const theme = useTheme();
    return (
        <Grid size={{ xs: 12, sm: sm || 6, md: md || 4 }}>
            <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontWeight: 600, textTransform: "uppercase", mb: 0.5 }}
            >
                {label}
            </Typography>
            <Typography
                variant="body2"
                sx={{
                    whiteSpace: 'pre-line',
                    fontWeight: 500,
                    color: value ? theme.palette.text.primary : theme.palette.text.disabled,
                }}
            >
                {value !== null && value !== "" ? value : "N/A"}
            </Typography>
        </Grid>
    );
};
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;
export const StyledPaper = styled(Paper)(({ theme }) => ({
    padding: theme.spacing(2),
    background: theme.palette.background.paper,
    animation: `${fadeIn} 0.5s ease-in-out`,
    maxHeight: 'calc(100vh - 64px)',
    overflowY: 'auto',
    boxShadow: theme.shadows[0],
    [theme.breakpoints.down('sm')]: {
        padding: theme.spacing(1),
    },
}));