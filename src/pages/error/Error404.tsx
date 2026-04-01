import { Box } from '@mui/material';
import NotFound from '@assets/images/404-img.png';

const Error404 = () => {
    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 59px - 32px - 32px)', textAlign: 'center' }} >
            <img src={NotFound} alt='Error 404' width={400} />
        </Box>
    );
}

export default Error404;
