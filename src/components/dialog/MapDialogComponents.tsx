import { lazy } from "react";

const PhotoViewer = lazy(() => import("./common-dailog/PhotoViewer"));
const ChangePasswordDialog = lazy(() => import("./common-dailog/ChangesPassWordDailog"));
const ImportExcelConfirmationDialog = lazy(() => import("./docs/ExportExcelConfirmation"));

const MapDialogComponents: Record<string, React.LazyExoticComponent<React.FC<any>>> = {
     PhotoViewer, 
    ChangePasswordDialog,
    ImportExcelConfirmationDialog

};

export default MapDialogComponents;

