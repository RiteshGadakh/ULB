import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";

import {
    TextField,
    Button,
    Stack,
    CircularProgress,
    Grid,
    FormLabel,
} from "@mui/material";
import { Save } from "@mui/icons-material";

import GlobalDialogContent from "../../GlobalDialogContent";
import { RootState } from "@redux/store";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { closeDialog } from "@redux/reducer/dialogSlice";
import { CommentMasterCreateService, CommentMasterUpdateService } from "@utils/services/master.service";

// --- Common Premium Styles ---
const MasterTextFieldStyles = {
    "& .MuiOutlinedInput-root": {
        borderRadius: "10px",
        backgroundColor: "#f8fafc",
        transition: "all 0.2s ease-in-out",
        "&:hover": {
            backgroundColor: "#ffffff",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        },
        "&.Mui-focused": {
            backgroundColor: "#ffffff",
            boxShadow: "0 6px 15px rgba(79, 70, 229, 0.08)",
            "& fieldset": {
                border: "1px solid #4F46E5 !important",
            },
        },
    },
    "& .MuiFormHelperText-root": {
        fontSize: "10px",
        fontWeight: 500,
        mx: 1,
    },
};

const labelStyles = {
    fontSize: "12px",
    fontWeight: 800,
    textTransform: "uppercase",
    letterSpacing: "0.15rem",
    color: "#475569",
    ml: 0.5,
    mb: 0.5,
    display: "block",
    transition: "all 0.3s ease",
    "&.Mui-focused": {
        color: "#4F46E5",
        letterSpacing: "0.2rem",
    },
};


const CreateCommentMaster = () => {
    const dispatch = useDispatch();
    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);

    const isUpdate = !!dialogPayload?.id;

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            comment_name: dialogPayload?.comment_name || "",
            checklist_type: dialogPayload?.checklist_type || "",
        },
        validationSchema: Yup.object({
            comment_name: Yup.string().required("Comment is is required"),
            checklist_type: Yup.string().required("Checklist Type is required"),
        }),
        onSubmit: async (values) => {
            const payload = {
                ...(dialogPayload?.id && { id: dialogPayload.id }),
                comment_name: values.comment_name,
                checklist_type: values.checklist_type,
            };

            let res;
            if (dialogPayload?.id) {
                res = await CommentMasterUpdateService(payload);
            } else {
                res = await CommentMasterCreateService(payload);
            }

            if (res?.code === 200) {
                dispatch(showSnackbar({ type: "success", message: res?.message || "Comment added successfully", }));
                dispatch(setModuleRefresh({ moduleName: "CommentRefresh", refresh: true }));
                dispatch(closeDialog());
            } else {
                dispatch(showSnackbar({ type: "error", message: res?.message || "Failed to save Comment", }));
            }
        },
    });


    return (
        <GlobalDialogContent
            dialogBody={
                <Stack spacing={2} sx={{ p: 1 }}>
                    <Grid container spacing={3}>

                        {/* Comment Name */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Comment Name</FormLabel>
                            <TextField
                                placeholder="Comment name"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("comment_name")}
                                error={formik.touched.comment_name && Boolean(formik.errors.comment_name)}
                                helperText={formik.touched.comment_name && (formik.errors.comment_name as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Checklist Type */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Checklist Type</FormLabel>
                            <TextField
                                placeholder="e.g. Site Visit, Document Verification"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("checklist_type")}
                                error={formik.touched.checklist_type && Boolean(formik.errors.checklist_type)}
                                helperText={formik.touched.checklist_type && (formik.errors.checklist_type as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                    </Grid>
                </Stack>
            }
            dialogFooter={
                <Button
                    variant="contained"
                    startIcon={formik.isSubmitting ? <CircularProgress size={18} color="inherit" /> : <Save />}
                    onClick={() => formik.handleSubmit()}
                    disabled={formik.isSubmitting}
                    sx={{
                        px: 4,
                        py: 1.2,
                        borderRadius: "10px",
                        textTransform: "none",
                        fontWeight: 600,
                        backgroundColor: "#4F46E5",
                        '&:hover': { backgroundColor: "#4338CA" }
                    }}
                >
                    {formik.isSubmitting ? (isUpdate ? "Updating..." : "Saving...") : (isUpdate ? "Update Comment" : "Save Comment")}
                </Button>
            }
        />
    );
};

export default CreateCommentMaster;