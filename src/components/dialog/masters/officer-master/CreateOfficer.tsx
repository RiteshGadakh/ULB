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
import { OfficerMasterCreateService, OfficerMasterUpdateService } from "@utils/services/master.service";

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
    designationOptions: [
        "CMO",
        "Commissioner",
        "Executive_Engineer"
    ],
    approvalAuthorityOptions: [
        "Financial_Approval",
        "Technical_Approval",
        "Administrative_Approval"
    ],
};

const CreateOfficer = () => {
    const dispatch = useDispatch();
    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);

    const isUpdate = !!dialogPayload?.id;

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            officer_name: dialogPayload?.officer_name || "",
            designation: dialogPayload?.designation || "",
            department_id: dialogPayload?.department_id || "",
            approval_role: dialogPayload?.approval_role || "",
            mobile_number: dialogPayload?.mobile_number || "",
            email: dialogPayload?.email || "",
            status: dialogPayload?.status || "Active",
        },
        validationSchema: Yup.object({
            officer_name: Yup.string().required("Officer Name is required"),
            designation: Yup.string().required("Designation is required"),
            // department: Yup.string().required("Department is required"),
            approval_role: Yup.string().required("Approval Role is required"),
            mobile_number: Yup.string().required("Mobile is required"),
            email: Yup.string().email("Invalid email").required("Email is required"),
        }),

        onSubmit: async (values) => {
            const payload = {
                ...(dialogPayload?.id && { id: dialogPayload.id }),
                officer_name: values.officer_name?.trim(),
                designation: values.designation?.trim(),
                department_id: values.department_id || null,
                mobile_number: values.mobile_number?.trim(),
                approval_role: values.approval_role?.trim(),
                status: values.status || "Active",
            };
            let res = isUpdate
                ? await OfficerMasterUpdateService(payload)
                : await OfficerMasterCreateService(payload);

            if (res?.code === 200) {
                dispatch(showSnackbar({
                    type: "success",
                    message: res?.message || (isUpdate ? "Officer updated" : "Officer created"),
                }));

                dispatch(setModuleRefresh({
                    moduleName: "OfficerRefresh",
                    refresh: true,
                }));

                dispatch(closeDialog());
            } else {
                dispatch(showSnackbar({
                    type: "error",
                    message: res?.message || "Failed to save",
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
                                {...formik.getFieldProps("officer_name")}
                                error={formik.touched.officer_name && Boolean(formik.errors.officer_name)}
                                helperText={formik.touched.officer_name && (formik.errors.officer_name as string)}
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

                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Department</FormLabel>
                            <TextField
                                select
                                fullWidth
                                size="small"
                                value={formik.values.department_id}
                                onChange={(e) => formik.setFieldValue("department_id", Number(e.target.value))}
                                onBlur={formik.handleBlur}
                                error={formik.touched.department_id && Boolean(formik.errors.department_id)}
                                helperText={formik.touched.department_id && (formik.errors.department_id as string)}
                                sx={MasterTextFieldStyles}
                            >
                                <MenuItem value="">Select Department</MenuItem>
                                <MenuItem value={1}>Engineering</MenuItem>
                                <MenuItem value={2}>Administration</MenuItem>
                                <MenuItem value={3}>Finance</MenuItem>
                                <MenuItem value={4}>Health</MenuItem>
                                <MenuItem value={5}>Sanitation</MenuItem>
                            </TextField>
                        </Grid>

                        {/* Approval Authority */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Approval Authority</FormLabel>
                            <Autocomplete
                                options={Options.approvalAuthorityOptions}
                                value={formik.values.approval_role || null}
                                onChange={(_, newValue) => {
                                    formik.setFieldValue("approval_role", newValue);
                                }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        placeholder="Select Authority"
                                        size="small"
                                        error={formik.touched.approval_role && Boolean(formik.errors.approval_role)}
                                        helperText={formik.touched.approval_role && (formik.errors.approval_role as string)}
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
                                {...formik.getFieldProps("mobile_number")}
                                error={formik.touched.mobile_number && Boolean(formik.errors.mobile_number)}
                                helperText={formik.touched.mobile_number && (formik.errors.mobile_number as string)}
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