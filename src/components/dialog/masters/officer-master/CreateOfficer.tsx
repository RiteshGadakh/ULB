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
    approvalAuthorityOptions: [
        "Financial_Approval",
        "Technical_Approval",
        "Administrative_Approval"
    ],
};

export interface OfficerFormValues {
    officer_name: string;
    designation: string;
    department_id: number | "";
    approval_role: string;
    mobile_number: string;
    status: string;
}

const CreateOfficer = () => {
    const dispatch = useDispatch();
    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);

    const isUpdate = !!dialogPayload?.id;

    const formik = useFormik<OfficerFormValues>({
        enableReinitialize: true,
        initialValues: {
            officer_name: dialogPayload?.officer_name || "",
            designation: dialogPayload?.designation || "",
            department_id: dialogPayload?.department_id || "",
            approval_role: dialogPayload?.approval_role || "",
            mobile_number: dialogPayload?.mobile_number || "",
            status: dialogPayload?.status || "Active",
        },
        validationSchema: Yup.object({
            officer_name: Yup.string().required("Officer Name is required"),
            designation: Yup.string().required("Designation is required"),
            department_id: Yup.number().required("Department is required"),
            approval_role: Yup.string().required("Approval Role is required"),
            mobile_number: Yup.string().required("Mobile is required"),
        }),

        onSubmit: async (values) => {

            const payload = {
                ...(isUpdate && { id: dialogPayload.id }),
                officer_name: values.officer_name.trim(),
                designation: values.designation,
                department_id: Number(values.department_id),
                mobile_number: values.mobile_number,
                approval_role: values.approval_role,
                status: values.status,
            };

            const { code, message } = await CreateUpdateOfficerMasterService(payload, isUpdate);

            if (code === 200) {
                dispatch(showSnackbar({
                    type: "success",
                    message: message || (isUpdate ? "Officer updated successfully" : "Officer created successfully"),
                }));

                dispatch(setModuleRefresh({
                    moduleName: "OfficerRefresh",
                    refresh: true
                }));

                dispatch(closeDialog());
            } else {
                dispatch(showSnackbar({
                    type: "error",
                    message: message || "Failed to save officer details",
                }));
            }
        },
    });

    return (
        <GlobalDialogContent
            dialogBody={
                <Stack spacing={2} sx={{ p: 1 }}>
                    <Grid container spacing={3}>

                        {/* Officer Name */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Officer Name</FormLabel>
                            <TextField
                                placeholder="Enter Officer Name"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("officer_name")}
                                error={formik.touched.officer_name && Boolean(formik.errors.officer_name)}
                                helperText={formik.touched.officer_name && formik.errors.officer_name}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Designation */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Designation</FormLabel>
                            <TextField
                                placeholder="Enter Designation"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("designation")}
                                error={formik.touched.designation && Boolean(formik.errors.designation)}
                                helperText={formik.touched.designation && formik.errors.designation}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Department */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Department</FormLabel>
                            <TextField
                                select
                                fullWidth
                                size="small"
                                value={formik.values.department_id}
                                onChange={(e) => formik.setFieldValue("department_id", e.target.value)}
                                onBlur={formik.handleBlur}
                                error={formik.touched.department_id && Boolean(formik.errors.department_id)}
                                helperText={formik.touched.department_id && formik.errors.department_id}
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

                        {/* Approval Role */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Approval Authority</FormLabel>
                            <Autocomplete
                                options={Options.approvalAuthorityOptions}
                                value={formik.values.approval_role || null}
                                onChange={(_, newValue) => formik.setFieldValue("approval_role", newValue)}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        placeholder="Select Authority"
                                        size="small"
                                        error={formik.touched.approval_role && Boolean(formik.errors.approval_role)}
                                        helperText={formik.touched.approval_role && formik.errors.approval_role}
                                        sx={MasterTextFieldStyles}
                                    />
                                )}
                            />
                        </Grid>

                        {/* Mobile */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Mobile</FormLabel>
                            <TextField
                                placeholder="Enter Mobile Number"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("mobile_number")}
                                error={formik.touched.mobile_number && Boolean(formik.errors.mobile_number)}
                                helperText={formik.touched.mobile_number && formik.errors.mobile_number}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Status */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Status</FormLabel>
                            <TextField
                                select
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("status")}
                                sx={MasterTextFieldStyles}
                            >
                                <MenuItem value="Active">Active</MenuItem>
                                <MenuItem value="Inactive">Inactive</MenuItem>
                            </TextField>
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
                    {formik.isSubmitting
                        ? (isUpdate ? "Updating..." : "Saving...")
                        : (isUpdate ? "Update Officer" : "Save Officer")}
                </Button>
            }
        />
    );
};

export default CreateOfficer;