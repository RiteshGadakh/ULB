
import { lazy } from "react";
const CreateContractorMaster = lazy(() => import('./master/contractor-master/CreateContractorMaster'));

const MapDrawerComponents: Record<string, React.LazyExoticComponent<React.FC<any>>> = {

    CreateContractorMaster,

};

export default MapDrawerComponents;
