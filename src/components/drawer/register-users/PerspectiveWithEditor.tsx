import { useEffect, useState } from "react";
import RichTextEditor from "./TiptapEditor";
import GlobalDrawerContent from "../GlobalDrawerContent";
import { Box, Button, CircularProgress, Alert } from "@mui/material";
import { CheckCircle } from "@mui/icons-material";
import { StoreCommityMemberPerspectiveService } from "@utils/services/committe.member.service";
import { closeDrawer } from "@redux/reducer/drawerSlice";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { useDispatch, useSelector } from "react-redux";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { RootState } from "@redux/store";
import { CommitteeMember } from "@utils/dto/module/commitee-member.type";

export default function Page() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const dispatch = useDispatch();

    const refresh = useSelector((state: RootState) => state.refresh.commitee);
    const drawerData: CommitteeMember = useSelector(
        (state: RootState) => state.drawer.drawerData
    );

    const [value, setValue] = useState(drawerData?.perspective || "");

    const handlePerspectiveSubmit = async () => {
        if (!value || value.trim().length === 0) {
            dispatch(
                showSnackbar({
                    type: "info",
                    message: "Please add perspective before submitting.",
                })
            );
            return;
        }

        setIsSubmitting(true);

        const { code, message } = await StoreCommityMemberPerspectiveService({
            perspective: value,
            id: drawerData?.id,
        });

        if (code === 200) {
            dispatch(showSnackbar({ type: "success", message }));
            dispatch(closeDrawer());
            dispatch(
                setModuleRefresh({
                    moduleName: "commitee",
                    refresh: !refresh,
                })
            );
        } else {
            dispatch(showSnackbar({ type: "error", message }));
        }

        setIsSubmitting(false);
    };

    useEffect(() => {
        if (drawerData.perspective) {
            setValue(drawerData.perspective);
        }
    }, [drawerData?.perspective]);

    return (
        <GlobalDrawerContent
            drawerBody={
                <Box sx={{ px: 1.5 }}>
                    {!drawerData?.perspective && (
                        <Alert severity="info" sx={{ mb: 2, borderRadius: 2 }}>
                            No perspective found. Please add perspective and submit.
                        </Alert>
                    )}

                    <RichTextEditor value={value} onChange={setValue} />
                </Box>
            }
            drawerFooter={
                <Button
                    onClick={handlePerspectiveSubmit}
                    variant="contained"
                    color="success"
                    disabled={isSubmitting}
                    endIcon={
                        isSubmitting ? (
                            <CircularProgress size={20} color="inherit" />
                        ) : (
                            <CheckCircle />
                        )
                    }
                >
                    {isSubmitting ? "Submitting..." : "Submit Perspective"}
                </Button>
            }
        />
    );
}
