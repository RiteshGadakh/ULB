import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import PageLoader from '@components/common/loader/LoaderText';
import { NAVIGATE_AUTH } from '@constant/urls.config';
import AuthLayout from '@layout/AuthLayout';
import BlankLayout from '@layout/BlankLayout';

const Error404 = lazy(() => import('@pages/error/Error404'));
const LoginPage = lazy(() => import('@pages/auth/login'));
const LogoutPage = lazy(() => import('@pages/auth/logout'));

const AuthRoute = () => {
    return (
        <Suspense fallback={<BlankLayout><PageLoader /></BlankLayout>}>
            <Routes>
                <Route path='*' element={<Error404 />}></Route>
                <Route path={NAVIGATE_AUTH.LOGIN} element={<AuthLayout><LoginPage /></AuthLayout >}></Route>
                <Route path={NAVIGATE_AUTH.LOGOUT} element={<LogoutPage />}></Route>
            </Routes>
        </Suspense>
    )
}

export default AuthRoute;