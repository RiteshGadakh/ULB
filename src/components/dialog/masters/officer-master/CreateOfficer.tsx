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

const CreateOfficer = () => {
    const dispatch = useDispatch();
    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);

    const isUpdate = !!dialogPayload?.id;

    const formik = useFormik({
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
            dispatch(showSnackbar({
                type: "success",
                message: isUpdate ? "Officer updated successfully" : "Officer saved successfully",
            }));
            dispatch(setModuleRefresh({ moduleName: "OfficerRefresh", refresh: true }));
            dispatch(closeDialog());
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