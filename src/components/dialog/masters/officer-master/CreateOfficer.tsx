import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";

import {
    TextField,
    Button,
    Stack,
    CircularProgress,
    MenuItem,
    Grid,
    FormLabel,
    Autocomplete,
} from "@mui/material";
import { Save } from "@mui/icons-material";

import GlobalDialogContent from "../../GlobalDialogContent";
import { RootState } from "@redux/store";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { closeDialog } from "@redux/reducer/dialogSlice";
import { CreateUpdateOfficerMasterService } from "@utils/services/master.service";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";

const Options = {
    "departmentOptions": [
        "Engineering",
        "Administration",
        "Finance",
        "Health",
        "Sanitation"
    ],
    "approvalAuthorityOptions": [
        "Financial Approval",
        "Technical Approval",
        "Accounts",
        "None"
    ]
}

export interface OfficerFormValues {
    full_name: string;
    designation: string;
    department: string;
    approval_authority: string;
    mobile: string;
    email: string;
}

const CreateOfficer = () => {
    const dispatch = useDispatch();
    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);

    const isUpdate = !!dialogPayload?.id;

    const formik = useFormik<OfficerFormValues>({
        enableReinitialize: true,
        initialValues: {
            full_name: dialogPayload?.full_name || "",
            designation: dialogPayload?.designation || "",
            department: dialogPayload?.department || "",
            approval_authority: dialogPayload?.approval_authority || "",
            mobile: dialogPayload?.mobile || "",
            email: dialogPayload?.email || "",
        },
        validationSchema: Yup.object({
            full_name: Yup.string().required("Full Name is required"),
            designation: Yup.string().required("Designation is required"),
            department: Yup.string().required("Department is required"),
            approval_authority: Yup.string().required("Approval Authority is required"),
            mobile: Yup.string().required("Mobile is required"),
            email: Yup.string().email("Invalid email").required("Email is required"),
        }),
        onSubmit: async (values) => {

            const payload = {
                full_name: values.full_name,
                designation: values.designation,
                department: values.department,
                approval_authority: values.approval_authority,
                mobile: values.mobile,
                email: values.email,
            }
            const { code, data, message } = await CreateUpdateOfficerMasterService(payload, isUpdate)
            if (code === 200) {
                dispatch(showSnackbar({
                    type: "success",
                    message: message || isUpdate ? "Officer updated successfully" : "Officer saved successfully",
                }));
                dispatch(setModuleRefresh({ moduleName: "OfficerRefresh", refresh: true }));
                dispatch(closeDialog());
            }
            else {
                dispatch(showSnackbar({
                    type: "error",
                    message: message || "Failed to save officer details. Please try again.",
                }));
            }
        },
    });

    return (
        <GlobalDialogContent
            dialogBody={
                <Stack spacing={2} sx={{ p: 1 }}>
                    <Grid container spacing={3}>

                        {/* Full Name */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Full Name</FormLabel>
                            <TextField
                                placeholder="Officer name"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("full_name")}
                                error={formik.touched.full_name && Boolean(formik.errors.full_name)}
                                helperText={formik.touched.full_name && (formik.errors.full_name as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Designation */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Designation</FormLabel>
                            <TextField
                                placeholder="e.g. Executive Engineer"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("designation")}
                                error={formik.touched.designation && Boolean(formik.errors.designation)}
                                helperText={formik.touched.designation && (formik.errors.designation as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Department (Autocomplete) */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Department</FormLabel>
                            <Autocomplete
                                options={Options.departmentOptions}
                                value={formik.values.department || null}
                                onChange={(_, newValue) => formik.setFieldValue("department", newValue)}
                                onBlur={() => formik.setFieldTouched("department", true)}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        placeholder="Choose Department"
                                        size="small"
                                        error={formik.touched.department && Boolean(formik.errors.department)}
                                        helperText={formik.touched.department && (formik.errors.department as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                )}
                            />
                        </Grid>

                        {/* Approval Authority */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Approval Authority</FormLabel>
                            <Autocomplete
                                options={Options.approvalAuthorityOptions}
                                value={formik.values.approval_authority || null}
                                onChange={(_, newValue) => {
                                    formik.setFieldValue("approval_authority", newValue);
                                }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        placeholder="Select Authority"
                                        size="small"
                                        error={formik.touched.approval_authority && Boolean(formik.errors.approval_authority)}
                                        helperText={formik.touched.approval_authority && (formik.errors.approval_authority as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                )}
                            />
                        </Grid>

                        {/* Mobile */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Mobile</FormLabel>
                            <TextField
                                placeholder="98765-XXXXX"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("mobile")}
                                error={formik.touched.mobile && Boolean(formik.errors.mobile)}
                                helperText={formik.touched.mobile && (formik.errors.mobile as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Email */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Email</FormLabel>
                            <TextField
                                placeholder="officer@ulb.gov.in"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("email")}
                                error={formik.touched.email && Boolean(formik.errors.email)}
                                helperText={formik.touched.email && (formik.errors.email as string)}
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
                    {formik.isSubmitting ? (isUpdate ? "Updating..." : "Saving...") : (isUpdate ? "Update Officer" : "Save Officer")}
                </Button>
            }
        />
    );
};

export default CreateOfficer;