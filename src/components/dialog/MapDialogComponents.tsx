import { lazy } from "react";

const PhotoViewer = lazy(() => import("./register-users/PhotoViewer"));
const CommunityUserApprovalDialog = lazy(() => import("./register-users/UserApprovalDialog"));
const CommiteeMemberForm = lazy(() => import("./register-users/CommiteeMemberForm"));
const DeleteCommitteeMemberDetails = lazy(() => import("./register-users/DeleteCommitteeMemberDetails"));
const ChangePasswordDialog = lazy(() => import("./register-users/ChangesPassWordDailog"));
const ImportExcelConfirmationDialog = lazy(() => import("./docs/ExportExcelConfirmation"));

const UserRegistrationForm = lazy(() => import("./register-users/UserRegistrationForm"));
const MapDialogComponents: Record<string, React.LazyExoticComponent<React.FC<any>>> = {
     PhotoViewer,
    CommunityUserApprovalDialog, CommiteeMemberForm,
    DeleteCommitteeMemberDetails,
    UserRegistrationForm, 
    ChangePasswordDialog,
    ImportExcelConfirmationDialog

};

export default MapDialogComponents;

