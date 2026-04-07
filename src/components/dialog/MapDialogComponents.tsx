import { lazy } from "react";

const PhotoViewer = lazy(() => import("./component/common-dailog/PhotoViewer"));
const ChangePasswordDialog = lazy(() => import("./component/common-dailog/ChangesPassWordDailog"));
const ImportExcelConfirmationDialog = lazy(() => import("./docs/ExportExcelConfirmation"));
const DeleteDialog = lazy(() => import("./component/GlobalDeleteDailog"));

const CreateOfficer = lazy(()=> import ("./masters/officer-master/CreateOfficer"))
const CreateCommentMaster = lazy(()=> import ("./masters/comment-master/CreateCommentMaster"))
const CreateVehicalMaster = lazy(() => import("./masters/vehical-master/CreateVehicalMaster"));

const MapDialogComponents: Record<string, React.LazyExoticComponent<React.FC<any>>> = {
     PhotoViewer, 
    ChangePasswordDialog,
    ImportExcelConfirmationDialog,
    DeleteDialog,

    // Master Dailog
    CreateOfficer,
    CreateCommentMaster,
    CreateVehicalMaster,
};

export default MapDialogComponents;

