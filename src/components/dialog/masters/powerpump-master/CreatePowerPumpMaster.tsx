import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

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
import { PowerPumpCreateService, PowerPumpUpdateService } from "@utils/services/master.service";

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

const CreatePowerPumpMaster = () => {
    const dispatch = useDispatch();
    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);

    const isUpdate = !!dialogPayload?.id;

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            pump_name: dialogPayload?.pump_name || "",
            pump_code: dialogPayload?.pump_code || "",
            capacity: dialogPayload?.capacity || "",
            installation_date: dialogPayload?.installation_date
                ? dialogPayload.installation_date.split("T")[0]
                : "",
            location_name: dialogPayload?.location_name || "",
            status: dialogPayload?.status || "Active",
        },
        validationSchema: Yup.object({
            pump_name: Yup.string().required("Pump Name is required"),
            pump_code: Yup.string().required("Pump Code is required"),
            capacity: Yup.number().required("Capacity is required"),
            installation_date: Yup.string().required("Installation Date is required"),
            location_name: Yup.string().required("Location Name is required"),
            status: Yup.string().required("Status is required"),
        }),
        onSubmit: async (values) => {
            const payload = {
                ...(dialogPayload?.id && { id: dialogPayload.id }),
                pump_name: values.pump_name,
                pump_code: values.pump_code,
                capacity: Number(values.capacity),
                installation_date: values.installation_date,
                location_name: values.location_name,
                status: values.status,
            };

            let res;
            if (isUpdate) {
                res = await PowerPumpUpdateService(payload);
            } else {
                res = await PowerPumpCreateService(payload);
            }

            if (res?.code === 200) {
                dispatch(showSnackbar({
                    type: "success",
                    message: res?.message || "Power Pump saved successfully",
                }));
                dispatch(setModuleRefresh({ moduleName: "PowerPumpRefresh", refresh: true }));
                dispatch(closeDialog());
            } else {
                dispatch(showSnackbar({
                    type: "error",
                    message: res?.message || "Failed to save Power Pump",
                }));
            }
        },
    });

    return (
        <GlobalDialogContent
            dialogBody={
                <Stack spacing={2} sx={{ p: 1 }}>
                    <Grid container spacing={3}>

                        {/* Pump Name */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Pump Name</FormLabel>
                            <TextField
                                placeholder="Enter Pump Name"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("pump_name")}
                                error={formik.touched.pump_name && Boolean(formik.errors.pump_name)}
                                helperText={formik.touched.pump_name && (formik.errors.pump_name as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Pump Code */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Pump Code</FormLabel>
                            <TextField
                                placeholder="Enter Pump Code"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("pump_code")}
                                error={formik.touched.pump_code && Boolean(formik.errors.pump_code)}
                                helperText={formik.touched.pump_code && (formik.errors.pump_code as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Capacity */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Capacity</FormLabel>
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

                        {/* Installation Date */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Installation Date</FormLabel>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DatePicker
                                    value={
                                        formik.values.installation_date
                                            ? dayjs(formik.values.installation_date)
                                            : null
                                    }
                                    onChange={(value) => {
                                        formik.setFieldValue(
                                            "installation_date",
                                            value ? value.format("YYYY-MM-DD") : ""
                                        );
                                    }}
                                    slotProps={{
                                        textField: {
                                            fullWidth: true,
                                            size: "small",
                                            error:
                                                formik.touched.installation_date &&
                                                Boolean(formik.errors.installation_date),
                                            helperText:
                                                formik.touched.installation_date &&
                                                (formik.errors.installation_date as string),
                                        },
                                    }}
                                />
                            </LocalizationProvider>
                        </Grid>

                        {/* Location ID */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Location ID</FormLabel>
                            <TextField
                                type="text"
                                placeholder="Enter Location ID"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("location_name")}
                                error={formik.touched.location_name && Boolean(formik.errors.location_name)}
                                helperText={formik.touched.location_name && (formik.errors.location_name as string)}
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
                        : (isUpdate ? "Update Power Pump" : "Save Power Pump")}
                </Button>
            }
        />
    );
};

export default CreatePowerPumpMaster;