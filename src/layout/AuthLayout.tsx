import { useSelector } from 'react-redux';

import { type RootState } from '@redux/store';
import { isLoggedIn } from '@utils/utils';
import { Navigate } from 'react-router-dom';
import { NAVIGATE_ADMIN_PAGE, NAVIGATE_AUTH } from '@constant/urls.config';

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
    const authUser = useSelector((state: RootState) => state.authUser);
    const permission = useSelector((state: RootState) => state.permission);
    const userTypes = ["admin", "district_officer", "taluka_officer","division_officer", "village_officer"]

    if (isLoggedIn(authUser) && permission.menus) {
        const userType = authUser?.User?.user_type;
        if (userTypes.includes(userType || '')) {
            return <Navigate to={NAVIGATE_ADMIN_PAGE.DASHBOARD_PAGE} />;
        } else {
            console.error("AuthLayout: User is logged in but user_type is undefined or invalid. Redirecting to login.");
            return <Navigate to={NAVIGATE_AUTH.LOGOUT_PAGE} />;
        }
    }

    return (
        <>{children}</>
    )
}

export default AuthLayout;
