import { lazy } from "react";

const PhotoViewer = lazy(() => import("./component/common-dailog/PhotoViewer"));
const ChangePasswordDialog = lazy(() => import("./component/common-dailog/ChangesPassWordDailog"));
const ImportExcelConfirmationDialog = lazy(() => import("./docs/ExportExcelConfirmation"));
const DeleteDialog = lazy(() => import("./component/GlobalDeleteDailog"));

const CreateOfficer = lazy(()=> import ("./masters/officer-master/CreateOfficer"))
const CreateCommentMaster = lazy(()=> import ("./masters/comment-master/CreateCommentMaster"))
const CreateVehicalMaster = lazy(() => import("./masters/vehical-master/CreateVehicalMaster"));
const CreateContractorMaster = lazy(() => import("./masters/contractor-master/CreateContractorMaster"));
const CreateFixedAsset = lazy(() => import("./masters/fix-assets-master/CreateFixAssetesMaster"));
const CreateManpowerMaster = lazy(() => import("./masters/man-power-master/CreateManpowerApprovalMaster"));
const CreateGrantMaster = lazy(() => import("./masters/gant-register/CreateGantRegister"));
const CreateActsRulesMaster = lazy(() => import("./masters/acts-rules-master/CreateActsRulesMaster"));


const MapDialogComponents: Record<string, React.LazyExoticComponent<React.FC<any>>> = {
     PhotoViewer, 
    ChangePasswordDialog,
    ImportExcelConfirmationDialog,
    DeleteDialog,

    // Master Dailog
    CreateOfficer,
    CreateCommentMaster,
    CreateVehicalMaster,

    CreateContractorMaster,
    CreateFixedAsset,
    CreateManpowerMaster,
    CreateGrantMaster,
    CreateActsRulesMaster,


};

export default MapDialogComponents;

