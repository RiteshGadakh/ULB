
import { lazy } from "react";
const ViewRegisteredUserDetails = lazy(() => import('./register-users/ViewRegisteredUserDetails'));
const EventCreateForm = lazy(() => import('./events/EventCreateForm'));
const viewEventDetails = lazy(() => import('./events/ViewEventDetail'));
const PerspectiveWithEditor = lazy(() => import('./register-users/PerspectiveWithEditor'));
const CommitteeMemberDetails = lazy(() => import('./register-users/CommitteeMemberDetails'));
const TandaDetailsDrawer = lazy(() => import('./tanda-details/TandaDetailsDrawer'));
const MultiStepFormDailog = lazy(() => import('./tanda-application/TandaDetailsUpdateDrawer'));
const MapDrawerComponents: Record<string, React.LazyExoticComponent<React.FC<any>>> = {
    ViewRegisteredUserDetails, EventCreateForm, viewEventDetails, PerspectiveWithEditor, CommitteeMemberDetails, TandaDetailsDrawer,
    MultiStepFormDailog: MultiStepFormDailog
};

export default MapDrawerComponents;
