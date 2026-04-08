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
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

import GlobalDialogContent from "../../GlobalDialogContent";
import { RootState } from "@redux/store";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { closeDialog } from "@redux/reducer/dialogSlice";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";
import { CreateManpowerApprovalMasterService } from "@utils/services/master.service";
import FileUploadBox from "@components/common/file-upload-box/FileUploadBox";

interface FormValues {
    approval_letter_number: string;
    contractor_name: string;
    manpower_type: string;
    number_of_staff: string;
    approval_date: string;
    contract_start_date: string;
    contract_end_date: string;
    status: string;
    approval_document: File;
}

type DateFields =
    | "approval_date"
    | "contract_start_date"
    | "contract_end_date";

const CreateManpowerMaster = () => {
    const dispatch = useDispatch();
    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);
    const isUpdate = !!dialogPayload?.id;

    const formik = useFormik<FormValues>({
        enableReinitialize: true,
        initialValues: {
            approval_letter_number: dialogPayload?.approval_letter_number || "",
            contractor_name: dialogPayload?.contractor_name || "",
            manpower_type: dialogPayload?.manpower_type || "",
            number_of_staff: dialogPayload?.number_of_staff || "",
            approval_date: dialogPayload?.approval_date || "",
            contract_start_date: dialogPayload?.contract_start_date || "",
            contract_end_date: dialogPayload?.contract_end_date || "",
            status: dialogPayload?.status || "Active",
            approval_document: dialogPayload?.approval_document || null,
        },

        validationSchema: Yup.object({
            approval_letter_number: Yup.string().required("Approval letter number is required"),
            contractor_name: Yup.string().required("Contractor name is required"),
            manpower_type: Yup.string().required("Manpower type is required"),
            number_of_staff: Yup.number()
                .typeError("Enter valid number")
                .required("Number of staff is required"),
            approval_date: Yup.string().required("Approval date is required"),
            contract_start_date: Yup.string().required("Start date is required"),
            contract_end_date: Yup.string().required("End date is required"),
            status: Yup.string().required("Status is required"),
            approval_document: Yup.string().required("Approval Document is required"),
        }),

        onSubmit: async (values) => {
            const formData = new FormData();

            formData.append("approval_letter_number", values.approval_letter_number);
            formData.append("contractor_name", values.contractor_name);
            formData.append("manpower_type", values.manpower_type);
            formData.append("number_of_staff", values.number_of_staff);
            formData.append("approval_date", values.approval_date);
            formData.append("contract_start_date", values.contract_start_date);
            formData.append("contract_end_date", values.contract_end_date);
            formData.append("status", values.status);

            if (values.approval_document)
                formData.append("approval_document", values.approval_document)

            if (isUpdate) formData.append("id", dialogPayload.id);

            const { code, message } = await CreateManpowerApprovalMasterService(formData, isUpdate);

            if (code === 200) {
                dispatch(showSnackbar({ type: "success", message: message || `Manpower ${isUpdate ? "updated" : "created"} successfully` }));
                dispatch(setModuleRefresh({ moduleName: "ManpowerApprovalRefresh", refresh: true }));
                dispatch(closeDialog());
            } else {
                dispatch(showSnackbar({ type: "error", message: "Failed to save manpower" }));
            }
        },
    });

    const renderDatePicker = (label: string, field: DateFields) => (
        <Grid size={{ xs: 12, md: 6 }}>
            <FormLabel sx={labelStyles}>{label}</FormLabel>

            <DatePicker
                value={formik.values[field] ? dayjs(formik.values[field]) : null}
                onChange={(val) =>
                    formik.setFieldValue(field, val ? val.format("YYYY-MM-DD") : "")
                }
                slotProps={{
                    textField: {
                        fullWidth: true,
                        size: "small",
                        sx: MasterTextFieldStyles,
                        error: Boolean(formik.touched[field]) && Boolean(formik.errors[field]),
                        helperText: formik.touched[field] && typeof formik.errors[field] === "string" ? formik.errors[field] : "",
                    },
                }}
            />
        </Grid>
    );

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <GlobalDialogContent
                dialogBody={
                    <Box sx={{ p: 1 }}>
                        <Grid container spacing={2}>

                            {/* Approval Letter No */}
                            <Grid size={{ xs: 12, md: 6 }}>
                                <FormLabel sx={labelStyles}>Approval Letter No</FormLabel>
                                <TextField
                                    fullWidth
                                    name="approval_letter_number"
                                    placeholder="Approval Letter No."
                                    size="small"
                                    value={formik.values.approval_letter_number}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    sx={MasterTextFieldStyles}
                                    error={formik.touched.approval_letter_number && !!formik.errors.approval_letter_number}
                                    helperText={formik.touched.approval_letter_number && formik.errors.approval_letter_number}
                                />
                            </Grid>

                            {/* Contractor Name */}
                            <Grid size={{ xs: 12, md: 6 }}>
                                <FormLabel sx={labelStyles}>Contractor Name</FormLabel>
                                <TextField
                                    fullWidth
                                    name="contractor_name"
                                    placeholder="Contractor Name"
                                    size="small"
                                    value={formik.values.contractor_name}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    sx={MasterTextFieldStyles}
                                    error={formik.touched.contractor_name && !!formik.errors.contractor_name}
                                    helperText={formik.touched.contractor_name && formik.errors.contractor_name}
                                />
                            </Grid>

                            {/* Manpower Type */}
                            <Grid size={{ xs: 12, md: 6 }}>
                                <FormLabel sx={labelStyles}>Manpower Type</FormLabel>
                                <TextField
                                    fullWidth
                                    name="manpower_type"
                                    size="small"
                                    placeholder="Manpower Type"
                                    value={formik.values.manpower_type}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    sx={MasterTextFieldStyles}
                                    error={formik.touched.manpower_type && !!formik.errors.manpower_type}
                                    helperText={formik.touched.manpower_type && formik.errors.manpower_type}
                                />
                            </Grid>

                            {/* No. of Staff */}
                            <Grid size={{ xs: 12, md: 6 }}>
                                <FormLabel sx={labelStyles}>No. of Staff</FormLabel>
                                <TextField
                                    fullWidth
                                    size="small"
                                    placeholder="Enter Staff"
                                    name="number_of_staff"
                                    type="number"
                                    value={formik.values.number_of_staff}
                                    onChange={(e) => {
                                        const value = e.target.value.replace(/[^0-9]/g, "");
                                        formik.setFieldValue("number_of_staff", value);
                                    }}
                                    onBlur={formik.handleBlur}
                                    sx={MasterTextFieldStyles}
                                    error={formik.touched.number_of_staff && !!formik.errors.number_of_staff}
                                    helperText={formik.touched.number_of_staff && formik.errors.number_of_staff}
                                />
                            </Grid>

                            {/* Dates */}
                            {renderDatePicker("Approval Date", "approval_date")}
                            {renderDatePicker("Contract Start Date", "contract_start_date")}
                            {renderDatePicker("Contract End Date", "contract_end_date")}

                            {/* Status */}
                            <Grid size={{ xs: 12, md: 6 }}>
                                <FormLabel sx={labelStyles}>Status</FormLabel>
                                <TextField
                                    fullWidth
                                    name="status"
                                    size="small"
                                    placeholder="Status"
                                    value={formik.values.status}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    sx={MasterTextFieldStyles}
                                    error={formik.touched.status && !!formik.errors.status}
                                    helperText={formik.touched.status && formik.errors.status}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }}>
                                <FileUploadBox label="Approval Document" field="approval_document" formik={formik} />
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
        </LocalizationProvider>
    );
};

export default CreateManpowerMaster;