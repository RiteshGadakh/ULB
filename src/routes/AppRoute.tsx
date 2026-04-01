import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import LoaderText from '@components/common/loader/LoaderText';
import { NAVIGATE_ADMIN_PAGE, NAVIGATE_AUTH, USER_TYPE } from '@constant/urls.config';
import AdminRoute from '@routes/AdminRoute';
import AuthRoute from '@routes/AuthRoute';
import BlankLayout from '@layout/BlankLayout';
import { SettingsProvider } from '@providers/SettingsProvider';
import GuestRoute from './GuestRoute';

const Error404 = lazy(() => import('@pages/error/Error404'))

const AppRoute = () => {
    return (
        <Suspense fallback={<BlankLayout><LoaderText /></BlankLayout>}>
            <Routes>
                <Route path={`${NAVIGATE_AUTH.AUTH}/*`} element={<AuthRoute />}></Route>
                <Route path={`${USER_TYPE.admin}/*`} element={<SettingsProvider> <AdminRoute /></SettingsProvider>}></Route>
                {/* <Route path={`${USER_TYPE.GUEST}/*`} element={<GuestRoute />}></Route> */}
                <Route path={USER_TYPE.admin} element={<Navigate to={NAVIGATE_ADMIN_PAGE.REGISTERED_USERS_PAGE} />}></Route>
                {[NAVIGATE_AUTH.LOGIN, NAVIGATE_AUTH.HOME_PAGE].map((path) => (
                    <Route key={path} path={path} element={<Navigate to={NAVIGATE_AUTH.LOGIN_PAGE} />} />
                ))}
                <Route path='*' element={<Error404 />}></Route>
            </Routes>
        </Suspense>
    )
}

export default AppRoute;