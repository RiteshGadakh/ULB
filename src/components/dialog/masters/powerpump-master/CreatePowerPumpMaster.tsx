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
    MenuItem,
    Autocomplete
} from "@mui/material";
import { Save } from "@mui/icons-material";

import GlobalDialogContent from "../../GlobalDialogContent";
import { RootState } from "@redux/store";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { closeDialog } from "@redux/reducer/dialogSlice";
import { PowerPumpCreateService, PowerPumpUpdateService } from "@utils/services/master.service";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";

export interface PumpMasterFormValues {
    pump_name: string;
    capacity: string;
    pump_number: string;
    unique_identification_number: string;
    condition: string;
    installation_date: string;
    purchase_date: string;
    status: string;
    cost: string;
}

const CONDITION_OPTIONS = [
    { label: "NEW", value: "New" },
    { label: "OLD", value: "Old" },
    { label: "REPAIR", value: "Repair" },
];

const STATUS_OPTIONS = [
    { label: "Active", value: "Active" },
    { label: "Inactive", value: "Inactive" },
];

const CreatePowerPumpMaster = () => {
    const dispatch = useDispatch();
    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);

    const isUpdate = !!dialogPayload?.id;

    const formik = useFormik<PumpMasterFormValues>({
        enableReinitialize: true,
        initialValues: {
            pump_name: dialogPayload?.pump_name || "",
            capacity: dialogPayload?.capacity || "",

            pump_number: dialogPayload?.pump_number || "",
            unique_identification_number: dialogPayload?.unique_identification_number || "",
            condition: dialogPayload?.condition || "",
            installation_date: dialogPayload?.installation_date ? dialogPayload.installation_date.split("T")[0] : "",
            purchase_date: dialogPayload?.purchase_date ? dialogPayload.purchase_date.split("T")[0] : "",
            status: dialogPayload?.status || "",
            cost: dialogPayload?.cost || "",
        },
        validationSchema: Yup.object({
            pump_name: Yup.string().required("Pump Name is required"),
            pump_number: Yup.string().required("Pump Number is required"),
            capacity: Yup.string().required("Capacity is required"),
            unique_identification_number: Yup.string().required("Unique Identification Number is required"),
            condition: Yup.string().required("Condition is required"),
            installation_date: Yup.string().when("condition", {
                is: "New",
                then: (schema) =>
                    schema.required("Installation Date is required"),
                otherwise: (schema) => schema.notRequired(),
            }),
            purchase_date: Yup.string().when("condition", {
                is: (val: string) => val !== "New",
                then: (schema) =>
                    schema.required("Purchase Date is required"),
                otherwise: (schema) => schema.notRequired(),
            }),
            status: Yup.string().required("Status is required"),
            cost: Yup.string().required("Cost is required"),

        }),
        onSubmit: async (values) => {
            const payload = {
                ...(dialogPayload?.id && { id: dialogPayload.id }),

                pump_name: values.pump_name,
                capacity: Number(values.capacity),
                pump_number: values.pump_number,
                unique_identification_number: values.unique_identification_number,
                condition: values.condition,
                installation_date: values.condition === "New" ? values.installation_date : null,
                purchase_date: values.condition !== "New" ? values.purchase_date : null,
                status: values.status,
                cost: Number(values.cost),
            };

            let res;
            if (isUpdate) {
                res = await PowerPumpUpdateService(payload);
            } else {
                res = await PowerPumpCreateService(payload);
            }

            if (res?.code === 200) {
                dispatch(showSnackbar({ type: "success", message: res?.message || "Power Pump saved successfully", }));
                dispatch(setModuleRefresh({ moduleName: "PowerPumpRefresh", refresh: true }));
                dispatch(closeDialog());
            } else {
                dispatch(showSnackbar({ type: "error", message: res?.message || "Failed to save Power Pump", }));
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
                            <FormLabel sx={labelStyles}>Pump Number</FormLabel>
                            <TextField
                                placeholder="Enter Pump Number"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("pump_number")}
                                error={formik.touched.pump_number && Boolean(formik.errors.pump_number)}
                                helperText={formik.touched.pump_number && (formik.errors.pump_number as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Unique Indentification No.</FormLabel>
                            <TextField
                                placeholder="Enter Unique Indentification No."
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("unique_identification_number")}
                                error={formik.touched.unique_identification_number && Boolean(formik.errors.unique_identification_number)}
                                helperText={formik.touched.unique_identification_number && (formik.errors.unique_identification_number as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Capacity */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Capacity</FormLabel>
                            <TextField
                                placeholder="Enter Capacity"
                                fullWidth
                                size="small"
                                name="capacity"
                                value={formik.values.capacity}
                                onChange={(e) => {
                                    const onlyNumbers = e.target.value.replace(/\D/g, "");
                                    formik.setFieldValue("capacity", onlyNumbers);
                                }}
                                onBlur={formik.handleBlur}
                                error={formik.touched.capacity && Boolean(formik.errors.capacity)}
                                helperText={formik.touched.capacity && (formik.errors.capacity as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Condition</FormLabel>
                            <Autocomplete
                                size="small"
                                options={CONDITION_OPTIONS}
                                getOptionLabel={(option) => option.label}
                                value={CONDITION_OPTIONS.find((opt) => opt.value === formik.values.condition) || null}
                                onChange={(_, newValue) => {
                                    formik.setFieldValue("condition", newValue?.value || "");
                                }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        placeholder="Select Condition"
                                        sx={MasterTextFieldStyles}
                                        error={formik.touched.condition && Boolean(formik.errors.condition)}
                                        helperText={formik.touched.condition && formik.errors.condition}
                                    />
                                )}
                            />
                        </Grid>

                        {/* Installation Date */}
                        {
                            (formik.values.condition === "New") && (
                                <>
                                    <Grid size={{ xs: 12, md: 6 }}>
                                        <FormLabel sx={labelStyles}>Installation Date</FormLabel>
                                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                                            <DatePicker
                                                format="DD/MM/YYYY"
                                                value={formik.values.installation_date ? dayjs(formik.values.installation_date) : null}
                                                onChange={(value) => {
                                                    formik.setFieldValue("installation_date", value ? value.format("YYYY-MM-DD") : "");
                                                }}
                                                slotProps={{
                                                    textField: {
                                                        fullWidth: true,
                                                        size: "small",
                                                        error: formik.touched.installation_date && Boolean(formik.errors.installation_date),
                                                        helperText: formik.touched.installation_date && (formik.errors.installation_date as string),
                                                    },
                                                }}
                                            />
                                        </LocalizationProvider>
                                    </Grid>
                                </>
                            )
                        }

                        {formik.values.condition !== "New" && (
                            <Grid size={{ xs: 12, md: 6 }}>
                                <FormLabel sx={labelStyles}>Purchase Date</FormLabel>
                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                    <DatePicker
                                        format="DD/MM/YYYY"
                                        value={formik.values.purchase_date ? dayjs(formik.values.purchase_date) : null}
                                        onChange={(value) => {
                                            formik.setFieldValue("purchase_date", value ? value.format("YYYY-MM-DD") : "");
                                        }}
                                        slotProps={{
                                            textField: {
                                                fullWidth: true,
                                                size: "small",
                                                error: formik.touched.purchase_date && Boolean(formik.errors.purchase_date),
                                                helperText: formik.touched.purchase_date && formik.errors.purchase_date,
                                            },
                                        }}
                                    />
                                </LocalizationProvider>
                            </Grid>
                        )}


                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Cost</FormLabel>
                            <TextField
                                placeholder="Enter Cost"
                                fullWidth
                                size="small"
                                name="cost"
                                value={formik.values.cost}
                                onChange={(e) => {
                                    const onlyNumbers = e.target.value.replace(/\D/g, "");
                                    formik.setFieldValue("cost", onlyNumbers);
                                }}
                                onBlur={formik.handleBlur}
                                error={formik.touched.cost && Boolean(formik.errors.cost)}
                                helperText={formik.touched.cost && formik.errors.cost}
                                sx={MasterTextFieldStyles}
                            />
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
                                        helperText={formik.touched.status && formik.errors.status}
                                    />
                                )}
                            />
                        </Grid>
                    </Grid>
                </Stack>
            }
            dialogFooter={
                <Button
                    variant="contained"
                    startIcon={formik.isSubmitting ? <CircularProgress size={18} /> : <Save />}
                    onClick={() => formik.handleSubmit()}
                    disabled={formik.isSubmitting}
                >
                    {formik.isSubmitting ? "Saving..." : "Save Pump"}
                </Button>
            }
        />
    );
};

export default CreatePowerPumpMaster;