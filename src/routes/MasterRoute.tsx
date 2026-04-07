import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import LoaderText from '@components/common/loader/LoaderText';
import {  NAVIGATE_MASTER } from '@constant/urls.config';

const Error404 = lazy(() => import('@pages/error/Error404'))

const MasterCards = lazy(() => import('@pages/admin/master'))
const OfficerMasterList = lazy(() => import('@pages/admin/master/officer-master/OfficerMasterList'))
const ContractorMasterList = lazy(() => import('@pages/admin/master/contractor-master/ContractorMasterList'))
const CommentMasterList = lazy(() => import('@pages/admin/master/comment/CommentMasterList'))

const VehicalMasterList = lazy(() => import('@pages/admin/master/vehical-master/VehicalMasterList'))
const WaterTankList = lazy(() => import('@pages/admin/master/watertank-master/WaterTankList'))
import PumpMasterList from '@pages/admin/master/pump-master/PumpMasterList';


const MastersRoute = () => {
    return (
        <Suspense fallback={<LoaderText />}>

            <Routes>
                <Route path='*' element={<Error404 />} />
                <Route index element={<MasterCards />} />
                <Route path={NAVIGATE_MASTER.OFFICER_MASTER} element={<OfficerMasterList />} />
                <Route path={NAVIGATE_MASTER.CONTRACTORS_MASTER} element={<ContractorMasterList />} />
                <Route path={NAVIGATE_MASTER.COMMENTS_MASTER} element={<CommentMasterList />} />
                <Route path={NAVIGATE_MASTER.VEHICAL_MASTER} element={<VehicalMasterList />} />
                <Route path={NAVIGATE_MASTER.WATERTANK_MASTER} element={<WaterTankList/>} />
                <Route path={NAVIGATE_MASTER.POWERPUMP_MASTER} element={<PumpMasterList/>} />

            </Routes>

        </Suspense>
    );
};

export default MastersRoute;
