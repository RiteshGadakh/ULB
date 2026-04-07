import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import LoaderText from '@components/common/loader/LoaderText';
import AdminLayout from '@layout/AdminLayout';
import { NAVIGATE_ADMIN, NAVIGATE_MASTER } from '@constant/urls.config';
import MastersRoute from './MasterRoute';

const Error404 = lazy(() => import('@pages/error/Error404'))

const AdminDahboardPage = lazy(() => import('@pages/admin/dashboard'))
const ChecklistMaster = lazy(() => import('@pages/admin/checklist'))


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
                    <Route path={NAVIGATE_ADMIN.CHECKLIST} element={<ChecklistMaster/>} />
                    
                </Routes>
            </AdminLayout>
        </Suspense>
    );
};

export default AdminRoute;
