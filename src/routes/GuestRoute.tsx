import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import LoaderText from '@components/common/loader/LoaderText';
import GuestLayout from '@layout/GuestLayout';

const Error404 = lazy(() => import('@pages/error/Error404'))


const GuestRoute = () => {
    return (
        <Suspense fallback={<GuestLayout><LoaderText /></GuestLayout>}>
            <GuestLayout>
                <Routes>
                    <Route path='*' element={<Error404 />} />
                </Routes>
            </GuestLayout>
        </Suspense>
    );
};

export default GuestRoute;
