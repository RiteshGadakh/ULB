import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import LoaderText from '@components/common/loader/LoaderText';
import {  NAVIGATE_CHECKLIST, NAVIGATE_MASTER } from '@constant/urls.config';

const Error404 = lazy(() => import('@pages/error/Error404'))

const PaymentContractorChecklist = lazy(() => import('@pages/admin/checklist/contractor-checklist/ContractorChecklist'))




const MastersRoute = () => {
    return (
        <Suspense fallback={<LoaderText />}>

            <Routes>
                <Route path='*' element={<Error404 />} />
                <Route path={NAVIGATE_CHECKLIST.CONTRACTOR_CHECKLIST} element={<PaymentContractorChecklist />} />
               
            </Routes>

        </Suspense>
    );
};

export default MastersRoute;
