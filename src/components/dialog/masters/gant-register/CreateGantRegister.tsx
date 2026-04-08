import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
    TextField,
    Button,
    CircularProgress,
    Grid,
    FormLabel,
    Box,
} from "@mui/material";
import { Save } from "@mui/icons-material";

import GlobalDialogContent from "../../GlobalDialogContent";
import { RootState } from "@redux/store";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { closeDialog } from "@redux/reducer/dialogSlice";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";
import FileUploadBox from "@components/common/file-upload-box/FileUploadBox";
import { CreateGrantRegisterMasterService } from "@utils/services/master.service"; 

interface FormValues {
    grant_type: string;
    grant_reference_number: string;
    grant_amount: string;
    image: File | null;
}

const CreateGrantMaster = () => {
    const dispatch = useDispatch();
    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);
    const isUpdate = !!dialogPayload?.ID;

    const formik = useFormik<FormValues>({
        enableReinitialize: true,
        initialValues: {
            grant_type: dialogPayload?.GrantType || "",
            grant_reference_number: dialogPayload?.GrantReferenceNumber || "",
            grant_amount: dialogPayload?.GrantAmount || "",
            image: null,
        },

        validationSchema: Yup.object({
            grant_type: Yup.string().required("Grant type is required"),
            grant_reference_number: Yup.string().required("Reference number is required"),
            grant_amount: Yup.number()
                .typeError("Enter valid amount")
                .required("Amount is required"),
            image: Yup.mixed().required("Image is required"),
        }),

        onSubmit: async (values) => {
            const formData = new FormData();

            formData.append("grant_type", values.grant_type);
            formData.append("grant_reference_number", values.grant_reference_number);
            formData.append("grant_amount", values.grant_amount);

            if (values.image) {
                formData.append("image", values.image);
            }

            if (isUpdate) {
                formData.append("id", dialogPayload.ID);
            }

            const { code, message } = await CreateGrantRegisterMasterService(formData, isUpdate);

            if (code === 200) {
                dispatch(showSnackbar({
                    type: "success",
                    message: message || `Grant ${isUpdate ? "updated" : "created"} successfully`,
                }));

                dispatch(setModuleRefresh({
                    moduleName: "ManpowerApprovalRefresh",
                    refresh: true,
                }));

                dispatch(closeDialog());
            } else {
                dispatch(showSnackbar({
                    type: "error",
                    message: "Failed to save grant",
                }));
            }
        },
    });

    return (
        <GlobalDialogContent
            dialogBody={
                <Box sx={{ p: 1 }}>
                    <Grid container spacing={2}>

                        {/* Grant Type */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Grant Type</FormLabel>
                            <TextField
                                fullWidth
                                name="grant_type"
                                placeholder="Enter Grant Type"
                                size="small"
                                value={formik.values.grant_type}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                sx={MasterTextFieldStyles}
                                error={formik.touched.grant_type && !!formik.errors.grant_type}
                                helperText={formik.touched.grant_type && formik.errors.grant_type}
                            />
                        </Grid>

                        {/* Reference Number */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Reference Number</FormLabel>
                            <TextField
                                fullWidth
                                name="grant_reference_number"
                                placeholder="Enter Reference Number"
                                size="small"
                                value={formik.values.grant_reference_number}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                sx={MasterTextFieldStyles}
                                error={formik.touched.grant_reference_number && !!formik.errors.grant_reference_number}
                                helperText={formik.touched.grant_reference_number && formik.errors.grant_reference_number}
                            />
                        </Grid>

                        {/* Amount */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Grant Amount</FormLabel>
                            <TextField
                                fullWidth
                                name="grant_amount"
                                type="number"
                                placeholder="Enter Amount"
                                size="small"
                                value={formik.values.grant_amount}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                sx={MasterTextFieldStyles}
                                error={formik.touched.grant_amount && !!formik.errors.grant_amount}
                                helperText={formik.touched.grant_amount && formik.errors.grant_amount}
                            />
                        </Grid>

                        {/* Image Upload */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FileUploadBox
                                label="Upload Image"
                                field="image"
                                formik={formik}
                            />
                        </Grid>

                    </Grid>
                </Box>
            }

            dialogFooter={
                <Button
                    variant="contained"
                    startIcon={formik.isSubmitting ? <CircularProgress size={18} /> : <Save />}
                    onClick={() => formik.handleSubmit()}
                    disabled={formik.isSubmitting}
                >
                    {formik.isSubmitting ? "Saving..." : "Save"}
                </Button>
            }
        />
    );
};

export default CreateGrantMaster;