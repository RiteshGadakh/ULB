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
    MenuItem
} from "@mui/material";
import { Save } from "@mui/icons-material";

import GlobalDialogContent from "../../GlobalDialogContent";
import { RootState } from "@redux/store";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { closeDialog } from "@redux/reducer/dialogSlice";
import { WaterTankCreateService, WaterTankUpdateService } from "@utils/services/master.service";

// --- Common Premium Styles (UNCHANGED) ---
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

const CreateWaterTankMaster = () => {
    const dispatch = useDispatch();
    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);

    const isUpdate = !!dialogPayload?.id;

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            tank_name: dialogPayload?.tank_name || "",
            tank_code: dialogPayload?.tank_code || "",
            capacity: dialogPayload?.capacity || "",
            location_id: dialogPayload?.location_id || "",
            status: dialogPayload?.status || "Active",
        },
        validationSchema: Yup.object({
            tank_name: Yup.string().required("Tank Name is required"),
            tank_code: Yup.string().required("Tank Code is required"),
            capacity: Yup.number().required("Capacity is required"),
            location_id: Yup.number().required("Location is required"),
            status: Yup.string().required("Status is required"),
        }),
        onSubmit: async (values) => {
            const payload = {
                ...(dialogPayload?.id && { id: dialogPayload.id }),
                tank_name: values.tank_name,
                tank_code: values.tank_code,
                capacity: Number(values.capacity),
                location_id: Number(values.location_id),
                status: values.status,
            };

            let res;
            if (isUpdate) {
                res = await WaterTankUpdateService(payload);
            } else {
                res = await WaterTankCreateService(payload);
            }

            if (res?.code === 200) {
                dispatch(showSnackbar({
                    type: "success",
                    message: res?.message || "Water Tank saved successfully",
                }));
                dispatch(setModuleRefresh({ moduleName: "WaterTankRefresh", refresh: true }));
                dispatch(closeDialog());
            } else {
                dispatch(showSnackbar({
                    type: "error",
                    message: res?.message || "Failed to save Water Tank",
                }));
            }
        },
    });

    return (
        <GlobalDialogContent
            dialogBody={
                <Stack spacing={2} sx={{ p: 1 }}>
                    <Grid container spacing={3}>

                        {/* Tank Name */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Tank Name</FormLabel>
                            <TextField
                                placeholder="Enter Tank Name"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("tank_name")}
                                error={formik.touched.tank_name && Boolean(formik.errors.tank_name)}
                                helperText={formik.touched.tank_name && (formik.errors.tank_name as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Tank Code */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Tank Code</FormLabel>
                            <TextField
                                placeholder="Enter Tank Code"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("tank_code")}
                                error={formik.touched.tank_code && Boolean(formik.errors.tank_code)}
                                helperText={formik.touched.tank_code && (formik.errors.tank_code as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Capacity */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Capacity (Liters)</FormLabel>
                            <TextField
                                type="number"
                                placeholder="Enter Capacity"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("capacity")}
                                error={formik.touched.capacity && Boolean(formik.errors.capacity)}
                                helperText={formik.touched.capacity && (formik.errors.capacity as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Location ID */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Location ID</FormLabel>
                            <TextField
                                type="number"
                                placeholder="Enter Location ID"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("location_id")}
                                error={formik.touched.location_id && Boolean(formik.errors.location_id)}
                                helperText={formik.touched.location_id && (formik.errors.location_id as string)}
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
                                error={formik.touched.status && Boolean(formik.errors.status)}
                                helperText={formik.touched.status && (formik.errors.status as string)}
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
                        : (isUpdate ? "Update Water Tank" : "Save Water Tank")}
                </Button>
            }
        />
    );
};

export default CreateWaterTankMaster;