import { Box, Typography } from '@mui/material';
import { type ReactNode } from 'react';

interface PageHeadProps {
    primary: ReactNode;
    secondary?: ReactNode;
    back?: ReactNode;
    search?: ReactNode;
}

const PageHead = ({ primary, secondary, back, search }: PageHeadProps) => {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                justifyContent: 'space-between',
                alignItems: { xs: 'flex-start', sm: 'center' },
                gap: 2,
                px: 2,
                py: secondary ? 1 : back ? 1 : 1.5,
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1 }}>
                {back && <> {back}</>}
                {typeof primary === 'string' ? (
                    <Typography variant="h5" fontWeight="bold" noWrap>
                        {primary}
                    </Typography>
                ) : (
                    primary
                )}
            </Box>

            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    flexShrink: 0,
                    flexWrap: 'wrap',
                    justifyContent: { xs: 'flex-start', sm: 'flex-end' },
                }}
            >{search && <Box>{search}</Box>}
                {secondary &&
                    (typeof secondary === 'string' ? (
                        <Typography variant="subtitle1" color="text.secondary">
                            {secondary}
                        </Typography>
                    ) : (
                        secondary
                    ))}

            </Box>
        </Box>
    );
};

export default PageHead;
