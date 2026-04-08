import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import LoaderText from '@components/common/loader/LoaderText';
import AdminLayout from '@layout/AdminLayout';
import { NAVIGATE_ADMIN, NAVIGATE_CHECKLIST, NAVIGATE_MASTER } from '@constant/urls.config';
import MastersRoute from './MasterRoute';
import CheckListRoute from './CheckListRoute';
const Error404 = lazy(() => import('@pages/error/Error404'))

const AdminDahboardPage = lazy(() => import('@pages/admin/dashboard'))


const AdminRoute = () => {
    return (
        <Suspense fallback={<AdminLayout><LoaderText /></AdminLayout>}>
            <AdminLayout>
                <Routes>
                    <Route path='*' element={<Error404 />} />
                    <Route path={NAVIGATE_ADMIN.DASHBOARD} element={<AdminDahboardPage />} />

                    {/* Master Route */}
                    <Route path={NAVIGATE_MASTER.MASTERS + "/*"} element={<MastersRoute />}/>

                    {/* Checklist Route */}
                    <Route path={NAVIGATE_CHECKLIST.CHECKLIST + "/*"} element={<CheckListRoute />}/>
                    
                </Routes>
            </AdminLayout>
        </Suspense>
    );
};

export default AdminRoute;
