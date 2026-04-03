import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Button, Box, CircularProgress } from "@mui/material";
import { DeleteForeverOutlined } from "@mui/icons-material";

import { RootState } from "@redux/store";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { closeDialog } from "@redux/reducer/dialogSlice";

import GlobalDialogContent from "../GlobalDialogContent";
import DeleteItemsPage from "./common-dailog/DeleteItemPage";
import { DeleteItemService } from "@utils/services/master.service";


interface DeletePayload {
    endpoint: string;
    requestData?: Record<string, any>;
    successMessage?: string;
    errorMessage?: string;
    refreshModule?: string;
    itemName?: string;
}

const DeleteDialog: React.FC = () => {

    const dispatch = useDispatch();
    const { payload } = useSelector((state: RootState) => state.dialog);
    const deletePayload = payload as DeletePayload;
    const [loading, setLoading] = useState(false);

    const handleDelete = async () => {
        if (!deletePayload?.endpoint) return;
        setLoading(true);
        const { code, message } = await DeleteItemService(
            deletePayload.endpoint,
            deletePayload.requestData || {}
        );
        if (code === 200) {
            dispatch(showSnackbar({ type: "success", message: deletePayload.successMessage || message || "Deleted successfully", }));
            if (deletePayload.refreshModule) {
                dispatch(setModuleRefresh({ moduleName: deletePayload.refreshModule, refresh: true, }));
            }
            dispatch(closeDialog());
        } else {
            dispatch(showSnackbar({ type: "error", message: deletePayload.errorMessage || message || "Failed to delete item", }));
        }

        setLoading(false);
    };

    return (
        <Box>
            <GlobalDialogContent
                dialogBody={
                    <DeleteItemsPage
                        itemName={deletePayload?.itemName || "Item"}
                        height="25vh"
                    />
                }
                dialogFooter={
                    <Button
                        variant="contained"
                        color="error"
                        onClick={handleDelete}
                        disabled={loading}
                        endIcon={
                            loading ? (
                                <CircularProgress size={18} color="inherit" />
                            ) : (
                                <DeleteForeverOutlined />
                            )
                        }
                    >
                        {loading ? "Deleting..." : "Delete"}
                    </Button>
                }
            />
        </Box>
    );
};

export default DeleteDialog;