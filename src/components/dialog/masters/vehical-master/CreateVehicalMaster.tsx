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
    MenuItem,
    Box,
    Autocomplete
} from "@mui/material";
import { Save } from "@mui/icons-material";

import GlobalDialogContent from "../../GlobalDialogContent";
import { RootState } from "@redux/store";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { closeDialog } from "@redux/reducer/dialogSlice";
import { VehicalMasterCreateService, VehicalMasterUpdateService } from "@utils/services/master.service";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";

 const STATUS_OPTIONS = [
    { label: "Active", value: "Active" },
    { label: "Inactive", value: "Inactive" },
];

const CreateVehicleMaster = () => {
    const dispatch = useDispatch();
    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);

    const isUpdate = !!dialogPayload?.id;

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            department_id: dialogPayload?.department_id || 2,
            ulb_id: dialogPayload?.ulb_id || 20,
            department_name: dialogPayload?.department_name || "",
            vehicle_type: dialogPayload?.vehicle_type || "",
            owner_name: dialogPayload?.owner_name || "",
            contractor_name: dialogPayload?.contractor_name || "",
            status: dialogPayload?.status || "Active",
        },
        validationSchema: Yup.object({
            department_id: Yup.number().required("Department ID is required"),
            department_name: Yup.string().required("Department name is required"),
            ulb_id: Yup.number().required("ULB ID is required"),
            vehicle_type: Yup.string().required("Vehicle type is required"),
            status: Yup.string().required("Status is required"),
        }),
        onSubmit: async (values) => {
            const payload = {
                ...(dialogPayload?.id && { id: dialogPayload.id }),

                department_id: Number(values.department_id),
                ulb_id: Number(values.ulb_id),
                vehicle_type: values.vehicle_type,
                department_name: values.department_name?.trim(),
                owner_name: values.owner_name?.trim(),
                contractor_name: values.contractor_name?.trim(),
                status: values.status || "Active",
            };
            let res = isUpdate
                ? await VehicalMasterUpdateService(payload)
                : await VehicalMasterCreateService(payload);

            if (res?.code === 200) {
                dispatch(showSnackbar({
                    type: "success",
                    message: res?.message || (isUpdate ? "Vehicle updated" : "Vehicle created"),
                }));

                dispatch(setModuleRefresh({
                    moduleName: "VehicleRefresh",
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
                <Stack spacing={2.5} sx={{ p: 2 }}>
                    <Grid container spacing={2}>

                        {/* Department */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Department</FormLabel>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Enter department"
                                {...formik.getFieldProps("department_name")}
                                error={formik.touched.department_name && Boolean(formik.errors.department_name)}
                                helperText={
                                    formik.touched.department_name && typeof formik.errors.department_name === "string"
                                        ? formik.errors.department_name
                                        : ""
                                }
                                // helperText={formik.touched.department_name && formik.errors.department_name}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Owner */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Owner Name</FormLabel>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Enter owner name"
                                {...formik.getFieldProps("owner_name")}
                                error={formik.touched.owner_name && Boolean(formik.errors.owner_name)}
                                // helperText={formik.touched.owner_name && formik.errors.owner_name}
                                helperText={
                                    formik.touched.owner_name && typeof formik.errors.owner_name === "string"
                                        ? formik.errors.owner_name
                                        : ""
                                }
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Contractor */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Contractor</FormLabel>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Enter contractor"
                                {...formik.getFieldProps("contractor_name")}
                                error={formik.touched.contractor_name && Boolean(formik.errors.contractor_name)}
                                helperText={
                                    formik.touched.contractor_name && typeof formik.errors.contractor_name === "string"
                                        ? formik.errors.contractor_name
                                        : ""
                                }
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Vehicle Type */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Vehicle Type</FormLabel>
                            <TextField

                                select
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("vehicle_type")}
                                error={formik.touched.vehicle_type && Boolean(formik.errors.vehicle_type)}
                                helperText={
                                    formik.touched.vehicle_type && typeof formik.errors.vehicle_type === "string"
                                        ? formik.errors.vehicle_type
                                        : ""
                                }
                                sx={MasterTextFieldStyles}
                            >

                                <MenuItem value="Owned">Owned</MenuItem>
                                <MenuItem value="Hired">Hired</MenuItem>
                                <MenuItem value="Leased">Leased</MenuItem>
                            </TextField>
                        </Grid>

                        {/* Status */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Status</FormLabel>
                            <Autocomplete
                                size="small"
                                options={STATUS_OPTIONS}
                                getOptionLabel={(option) => option.label}
                                value={STATUS_OPTIONS.find((opt) => opt.value === formik.values.status) || null}
                                onChange={(_, newValue) => {
                                    formik.setFieldValue("status", newValue?.value || "");
                                }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        placeholder="Select Status"
                                        sx={MasterTextFieldStyles}
                                        error={formik.touched.status && Boolean(formik.errors.status)}
                                        helperText={formik.touched.status as any && formik.errors.status}
                                    />
                                )}
                            />
                        </Grid>

                    </Grid>
                </Stack>
            }

            dialogFooter={
                <Box>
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
                            : (isUpdate ? "Update Vehicle" : "Save Vehicle")}
                    </Button>
                </Box>
            }
        />
    );
};

export default CreateVehicleMaster;