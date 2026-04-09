import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import { TextField, Button, CircularProgress, Grid, FormLabel, Box, Autocomplete, } from "@mui/material";
import { Save } from "@mui/icons-material";

import { RootState } from "@redux/store";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { closeDialog } from "@redux/reducer/dialogSlice";
import { MasterTextFieldStyles, labelStyles, } from "@constant/commonFunction";
import { CreateElectricityMasterService } from "@utils/services/master.service";
import GlobalDialogContent from "@components/dialog/GlobalDialogContent";

export interface ElectricityDetails {
    bp_number: string;
    meter_number: string;
    place: string;
    phase: string;
    purpose: string;
}

export const ELECTRICITY_OPTIONS = [
    { label: "Single Phase", value: "Single Phase" },
    { label: "Three Phase", value: "Three Phase" },
];

const CreateElectricityMaster = () => {
    const dispatch = useDispatch();
    const dialogPayload = useSelector( (state: RootState) => state.dialog.payload );
    const isUpdate = !!dialogPayload?.id;

    const formik = useFormik<ElectricityDetails>({
        initialValues: {
            bp_number: dialogPayload?.bp_number || "",
            meter_number: dialogPayload?.meter_number || "",
            place: dialogPayload?.place || "",
            phase: dialogPayload?.phase || "",
            purpose: dialogPayload?.purpose || "",
        },

        validationSchema: Yup.object({
            bp_number: Yup.string().required("BP Number is required"),
            meter_number: Yup.string().required("Meter Number is required"),
            place: Yup.string().required("Place is required"),
            phase: Yup.string().required("Phase is required"),
            purpose: Yup.string().required("Purpose is required"),
        }),

        onSubmit: async (values) => {
            const payload = {
                ...(dialogPayload?.id && { id: dialogPayload.id }),
                bp_number: values?.bp_number || "",
                meter_number: values?.meter_number || "",
                place: values?.place || "",
                phase: values?.phase || "",
                purpose: values?.purpose || "",
            };

            const { code, message } = await CreateElectricityMasterService(payload, isUpdate);

            if (code === 200) {
                dispatch(showSnackbar({ type: "success", message: message || `Record ${isUpdate ? "updated" : "created"} successfully`, }));
                dispatch(setModuleRefresh({ moduleName: "ElectricityRefresh", refresh: true, }));
                dispatch(closeDialog());
            } else {
                dispatch(showSnackbar({ type: "error", message: "Failed to save record", }));
            }
        },
    });

    return (
        <GlobalDialogContent
            dialogBody={
                <Box sx={{ p: 1 }}>
                    <Grid container spacing={2}>

                        {/* BP Number */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>BP Number</FormLabel>
                            <TextField
                                placeholder="Enter BP Number"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("bp_number")}
                                sx={MasterTextFieldStyles}
                                error={
                                    formik.touched.bp_number &&
                                    Boolean(formik.errors.bp_number)
                                }
                                helperText={
                                    formik.touched.bp_number && formik.errors.bp_number
                                }
                            />
                        </Grid>

                        {/* Meter Number */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Meter Number</FormLabel>
                            <TextField
                                placeholder="Enter Meter Number"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("meter_number")}
                                sx={MasterTextFieldStyles}
                                error={
                                    formik.touched.meter_number &&
                                    Boolean(formik.errors.meter_number)
                                }
                                helperText={
                                    formik.touched.meter_number &&
                                    formik.errors.meter_number
                                }
                            />
                        </Grid>

                        {/* Place */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Place</FormLabel>
                            <TextField
                                placeholder="Enter Place"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("place")}
                                sx={MasterTextFieldStyles}
                                error={
                                    formik.touched.place &&
                                    Boolean(formik.errors.place)
                                }
                                helperText={
                                    formik.touched.place && formik.errors.place
                                }
                            />
                        </Grid>

                        {/* Phase */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Phase</FormLabel>
                            <Autocomplete
                                size="small"
                                options={ELECTRICITY_OPTIONS}
                                getOptionLabel={(option) => option.label}
                                value={ELECTRICITY_OPTIONS.find((opt) => opt.value === formik.values.phase) || null}
                                onChange={(_, newValue) => {
                                    formik.setFieldValue("phase", newValue?.value || "");
                                }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        placeholder="Select Phase"
                                        sx={MasterTextFieldStyles}
                                        error={formik.touched.phase && Boolean(formik.errors.phase)}
                                        helperText={formik.touched.phase && formik.errors.phase}
                                    />
                                )}
                            />
                        </Grid>

                        {/* Purpose */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Purpose</FormLabel>
                            <TextField
                                placeholder="Enter Purpose"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("purpose")}
                                sx={MasterTextFieldStyles}
                                error={
                                    formik.touched.purpose &&
                                    Boolean(formik.errors.purpose)
                                }
                                helperText={
                                    formik.touched.purpose && formik.errors.purpose
                                }
                            />
                        </Grid>

                    </Grid>
                </Box>
            }

            dialogFooter={
                <Button
                    variant="contained"
                    startIcon={ formik.isSubmitting ? ( <CircularProgress size={18} /> ) : ( <Save /> ) }
                    onClick={() => formik.handleSubmit()}
                    disabled={formik.isSubmitting}
                >
                    {formik.isSubmitting ? "Saving..." : "Save Electricity"}
                </Button>
            }
        />
    );
};

export default CreateElectricityMaster;