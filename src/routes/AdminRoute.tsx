import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import LoaderText from '@components/common/loader/LoaderText';
import AdminLayout from '@layout/AdminLayout';
import { NAVIGATE_ADMIN } from '@constant/urls.config';

const Error404 = lazy(() => import('@pages/error/Error404'))

const AdminDahboardPage = lazy(() => import('@pages/admin/dashboard'))


const AdminRoute = () => {
    return (
        <Suspense fallback={<AdminLayout><LoaderText /></AdminLayout>}>
            <AdminLayout>
                <Routes>
                    <Route path='*' element={<Error404 />} />
                    <Route path={NAVIGATE_ADMIN.DASHBOARD} element={<AdminDahboardPage />} />
                    
                </Routes>
            </AdminLayout>
        </Suspense>
    );
};

export default AdminRoute;
