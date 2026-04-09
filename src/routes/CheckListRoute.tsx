import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import LoaderText from '@components/common/loader/LoaderText';
import { NAVIGATE_CHECKLIST, NAVIGATE_MASTER } from '@constant/urls.config';

const Error404 = lazy(() => import('@pages/error/Error404'))

const PaymentContractorChecklist = lazy(() => import('@pages/admin/checklist/contractor-checklist/ContractorChecklist'))
const ProcurementChecklistForm = lazy(() => import('@pages/admin/checklist/procurement-checklist/ProcurementChecklist'));
const AdvancePaymentChecklist = lazy(() => import('@pages/admin/checklist/advance-payment-checklist/AdvancePaymentChecklist'));
const ConsultancyChecklist = lazy(() => import('@pages/admin/checklist/consultancy-checklist/ConsultancyChecklist'));

const SalaryChecklist = lazy(() => import('@pages/admin/checklist/salary-checklist/SalaryChecklist'));
const MiscellaneousChecklist = lazy(() => import('@pages/admin/checklist/miscellaneous-checklist/MiscellaneousChecklist'));
const LaboursPlacementChecklist = lazy(() => import('@pages/admin/checklist/labour-placement-checklist/LabourPlacementChecklist'));
const DieselChecklist = lazy(() => import('@pages/admin/checklist/diesel-checklist/DieselChecklist'));
const RepairChecklist = lazy(() => import('@pages/admin/checklist/repair-checklist/RepairChecklist'));

const MastersRoute = () => {
    return (
        <Suspense fallback={<LoaderText />}>

            <Routes>
                <Route path='*' element={<Error404 />} />
                <Route path={NAVIGATE_CHECKLIST.CONTRACTOR_CHECKLIST} element={<PaymentContractorChecklist />} />
                <Route path={NAVIGATE_CHECKLIST.STORE_PROCUREMENT_CHECKLIST} element={<ProcurementChecklistForm />} />
                <Route path={NAVIGATE_CHECKLIST.ADVANCE_CHECKLIST} element={<AdvancePaymentChecklist />} />
                <Route path={NAVIGATE_CHECKLIST.CONSULTANCY_CHECKLIST} element={<ConsultancyChecklist />} />
                <Route path={NAVIGATE_CHECKLIST.SALARY_CHECKLIST} element={<SalaryChecklist />} />
                <Route path={NAVIGATE_CHECKLIST.MISC_CHECKLIST} element={<MiscellaneousChecklist />} />
                <Route path={NAVIGATE_CHECKLIST.PLACEMENT_LABOURS_CHECKLIST} element={<LaboursPlacementChecklist />} />
                <Route path={NAVIGATE_CHECKLIST.DIESEL_CHECKLIST} element={<DieselChecklist />} />
                <Route path={NAVIGATE_CHECKLIST.REPAIR_CHECKLIST} element={<RepairChecklist />} />
            </Routes>

        </Suspense>
    );
};

export default MastersRoute;
