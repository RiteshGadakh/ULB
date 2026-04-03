import { lazy } from "react";

const PhotoViewer = lazy(() => import("./component/common-dailog/PhotoViewer"));
const ChangePasswordDialog = lazy(() => import("./component/common-dailog/ChangesPassWordDailog"));
const ImportExcelConfirmationDialog = lazy(() => import("./docs/ExportExcelConfirmation"));

const CreateOfficer = lazy(()=> import ("./masters/officer-master/CreateOfficer"))

const MapDialogComponents: Record<string, React.LazyExoticComponent<React.FC<any>>> = {
     PhotoViewer, 
    ChangePasswordDialog,
    ImportExcelConfirmationDialog,

    // Master Dailog
    CreateOfficer,

};

export default MapDialogComponents;

