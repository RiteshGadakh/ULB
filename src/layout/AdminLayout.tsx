import { useSelector } from 'react-redux';
import { type RootState } from '@redux/store';

import { isAuthorizedPage, isLoggedIn } from '@utils/utils';

import AdminTopBar from '@components/topbar';
import AdminNavBar from '@components/navbar';

import { Box } from '@mui/material';
import { Navigate, useLocation } from 'react-router-dom';
import { NAVIGATE_AUTH, USER_TYPE } from '@constant/urls.config';
import Error403 from '@pages/error/Error403';

const NAVBAR_WIDTH = '260px';

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
    const authUser = useSelector((state: RootState) => state.authUser);
    const location = useLocation();

    if (!isLoggedIn(authUser)) {
        localStorage.removeItem('user_auth_session');
        return <Navigate to={NAVIGATE_AUTH.LOGIN_PAGE} replace />;
    }

    const userType = authUser?.User?.user_type as keyof typeof USER_TYPE;

    const isAuthorized = isAuthorizedPage(userType, location.pathname);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%', minHeight: '100vh', height: 'auto', position: 'relative', minWidth: '290px', overflow: 'hidden' }}>
            <AdminTopBar />
            <Box sx={{ width: '100%', height: '100%', mt: '65px', flex: '1 1', display: 'flex' }}>
                <AdminNavBar />
                <Box sx={{ flexGrow: 1, width: `calc(100% - ${NAVBAR_WIDTH})`, borderRightWidth: 1, borderRightColor: 'grey.400' }}>
                    <Box sx={{ position: 'relative', minHeight: '100%' }}>
                        {isAuthorized ? children : <Error403 />}
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};

export default AdminLayout;
