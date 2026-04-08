import React, { useEffect, useState } from "react";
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
    Box,
    Autocomplete,
    Typography,
    Badge,
    CardHeader,
    Card,
    Divider,
} from "@mui/material";
import { AccountBalance, Description, Groups2, ReceiptLong, Save } from "@mui/icons-material";
import { CalendarIcon, DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

import FileUploadBox from "@components/common/file-upload-box/FileUploadBox";
import { RootState } from "@redux/store";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { closeDialog } from "@redux/reducer/dialogSlice";
import { GSTRegex, MasterTextFieldStyles, PANRegex, labelStyles } from "@constant/commonFunction";
import { CreateContractorMasterService } from "@utils/services/master.service";
import { GetUserListService } from "@utils/services/user.service";
import GlobalDrawerContent from "@components/drawer/GlobalDrawerContent";

export interface ContractorFormValues {
    contractor_name: string;
    registration_certificate_date: string;
    remarks: string;
    is_electrical_certificate: string;
    from_date: string;
    to_date: string;
    date: string;
    approved_amount: string;
    ulb_id: string;
    pan_no: string;
    gst_no: string;
    gst_amount: string;

    registration_certificate: File | null;
    pan_file: File | null;
    gst_doc: File | null;
    epf_doc: File | null;
    esic_doc: File | null;
    other_doc: File | null;
}

const CreateContractorMaster = () => {
    const dispatch = useDispatch();
    const [userList, setUserList] = useState<{ id: number; name: string; employee_code: string }[]>([]);
    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);
    const isUpdate = !!dialogPayload?.id;
    console.log("dialogPayload", dialogPayload)

    const formik = useFormik<ContractorFormValues>({
        enableReinitialize: true,
        initialValues: {
            contractor_name: dialogPayload?.contractor_name || "",
            registration_certificate_date: dialogPayload?.registration_certificate_date || "",
            remarks: dialogPayload?.remarks || "",
            is_electrical_certificate: dialogPayload?.is_electrical_certificate || "1",
            from_date: dialogPayload?.from_date || "",
            to_date: dialogPayload?.to_date || "",
            date: dialogPayload?.date || "",
            approved_amount: dialogPayload?.approved_amount || "",
            ulb_id: dialogPayload?.ulb_id || "",
            pan_no: dialogPayload?.pan_no || "",
            gst_no: dialogPayload?.gst_no || "",
            gst_amount: dialogPayload?.gst_amount || "",

            registration_certificate: dialogPayload?.registration_certificate || null,
            pan_file: dialogPayload?.pan_file || null,
            gst_doc: dialogPayload?.gst_doc || null,
            epf_doc: dialogPayload?.epf_doc || null,
            esic_doc: dialogPayload?.esic_doc || null,
            other_doc: dialogPayload?.other_doc || null,
        },
        validationSchema: Yup.object({
            contractor_name: Yup.string().required("Contractor name is required"),
            registration_certificate_date: Yup.string()
                .required("Registration certificate date is required"),

            remarks: Yup.string()
                .trim()
                .required("Remarks is required"),

            from_date: Yup.string()
                .required("From date is required"),

            to_date: Yup.string()
                .required("To date is required"),

            date: Yup.string()
                .required("Date is required"),

            approved_amount: Yup.number()
                .typeError("Approved amount must be a valid number")
                .required("Approved amount is required"),

            ulb_id: Yup.number()
                .typeError("Please select ULB")
                .required("ULB is required"),

            pan_no: Yup.string()
                .trim()
                .matches(PANRegex, "Enter a valid PAN number (e.g. ABCDE1234F)")
                .required("PAN number is required"),

            gst_no: Yup.string()
                .trim()
                .matches(GSTRegex, "Enter a valid GST number (e.g. 27ABCDE1234F1Z5)")
                .required("GST number is required"),

            gst_amount: Yup.number()
                .typeError("GST amount must be a valid number")
                .required("GST amount is required"),
        }),
        onSubmit: async (values) => {
            const formData = new FormData();

            // Match cURL keys exactly
            formData.append("registration_certificate_date", values.registration_certificate_date);
            formData.append("remarks", values.remarks);
            formData.append("is_electrical_certificate", values.is_electrical_certificate);
            formData.append("from_date", values.from_date);
            formData.append("to_date", values.to_date);
            formData.append("date", values.date);
            formData.append("approved_amount", values.approved_amount);
            formData.append("ulb_id", values.ulb_id);
            formData.append("pan_no", values.pan_no);
            formData.append("gst_no", values.gst_no);
            formData.append("gst_amount", values.gst_amount);

            // Conditional file appending
            if (values.registration_certificate) formData.append("registration_certificate", values.registration_certificate);
            if (values.pan_file) formData.append("pan_file", values.pan_file);
            if (values.gst_doc) formData.append("gst_doc", values.gst_doc);
            if (values.epf_doc) formData.append("epf_doc", values.epf_doc);
            if (values.esic_doc) formData.append("esic_doc", values.esic_doc);
            if (values.other_doc) formData.append("other_doc", values.other_doc);

            if (isUpdate) formData.append("id", dialogPayload.id);

            const { code, message } = await CreateContractorMasterService(formData, isUpdate);

            if (code === 200) {
                dispatch(showSnackbar({ type: "success", message: message || `Contractor ${isUpdate ? 'updated' : 'created'} successfully` }));
                dispatch(setModuleRefresh({ moduleName: "ContractorRefresh", refresh: true }));
                dispatch(closeDialog());
            } else {
                dispatch(showSnackbar({ type: "error", message: "Failed to save contractor" }));
            }
        },
    });

    const fetchUserList = async () => {

        const payload = { limit: 100000, offset: 0, }
        const { code, data, message } = await GetUserListService(payload);
        if (code === 200 && data) {
            const formattedData = data.data.map((item: any) => ({
                label: `${item.name} (${item.employee_code})`,
                value: item.id,
                ...item
            }));

            setUserList(formattedData);
        } else {
            dispatch(showSnackbar({ type: "error", message: message || "Failed to fetch user" }));
        }
    }

    useEffect(() => {
        fetchUserList();
    }, []);

    const renderDatePicker = (label: string, field: keyof ContractorFormValues) => (
        <Grid size={{ xs: 12, md: 6 }}>
            <FormLabel sx={labelStyles}>{label}</FormLabel>
            <DatePicker
                value={formik.values[field] ? dayjs(formik.values[field] as string) : null}
                onChange={(val) =>
                    formik.setFieldValue(field, val ? val.format("YYYY-MM-DD") : "")
                }
                slotProps={{
                    textField: {
                        fullWidth: true,
                        size: "small",
                        name: field,
                        onBlur: formik.handleBlur,
                        sx: MasterTextFieldStyles,
                        error: formik.touched[field] && Boolean(formik.errors[field]),
                        helperText: (formik.touched[field] && formik.errors[field]) as string,
                    },
                }}
            />
        </Grid>
    );


    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <GlobalDrawerContent
                drawerBody={
                    <Box sx={{ p: 1 }}>

                        {/* 🔹 ULB SECTION */}
                        <Card sx={{ borderRadius: 2, p: 2, mt: 2, boxShadow: "0px 6px 24px rgba(0,0,0,0.12)" }}>
                            <CardHeader
                                title={
                                    <Box display="flex" alignItems="center" gap={1}>
                                        <AccountBalance sx={{ fontSize: 25 }} />
                                        <Typography variant="h6" fontWeight="bold" sx={{ fontSize: 15 }}>
                                            ULB Details
                                        </Typography>
                                    </Box>
                                }
                                sx={{ px: 0, py: 1.5 }}
                            />
                            <Divider sx={{ mb: 2 }} />

                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>Contractor Name</FormLabel>
                                    <TextField
                                        fullWidth
                                        name="contractor_name"
                                        placeholder="Enter Contractor Name"
                                        value={formik.values.contractor_name}
                                        onChange={formik.handleChange}
                                        sx={MasterTextFieldStyles}
                                        error={formik.touched.contractor_name && !!formik.errors.contractor_name}
                                        helperText={formik.touched.contractor_name && formik.errors.contractor_name}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>ULB ID</FormLabel>
                                    <Autocomplete
                                        options={userList || []}
                                        getOptionLabel={(option) => option.name || ""}
                                        value={userList?.find((item: any) => item.id === formik.values.ulb_id) || null}
                                        onChange={(event, newValue) => {
                                            formik.setFieldValue("ulb_id", newValue ? newValue.id : "");
                                        }}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                size="small"
                                                placeholder="Select ULB"
                                                sx={MasterTextFieldStyles}
                                                error={formik.touched.ulb_id && !!formik.errors.ulb_id}
                                                helperText={formik.touched.ulb_id && formik.errors.ulb_id}
                                            />
                                        )}
                                    />
                                </Grid>
                            </Grid>
                        </Card>

                        {/* 🔹 PAN SECTION */}
                        <Card sx={{ borderRadius: 2, p: 2, mt: 2, boxShadow: "0px 6px 24px rgba(0,0,0,0.12)" }}>
                            <CardHeader
                                title={
                                    <Box display="flex" alignItems="center" gap={1}>
                                        <Description sx={{ fontSize: 25 }} />
                                        <Typography variant="h6" fontWeight="bold" sx={{ fontSize: 15 }}>
                                            PAN Details
                                        </Typography>
                                    </Box>
                                }
                                sx={{ px: 0, py: 1.5 }}
                            />
                            <Divider sx={{ mb: 2 }} />

                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>PAN No</FormLabel>
                                    <TextField
                                        fullWidth
                                        name="pan_no"
                                        placeholder="Enter PAN No."
                                        size="small"
                                        value={formik.values.pan_no}
                                        onChange={(e) =>
                                            formik.setFieldValue("pan_no", e.target.value.toUpperCase())
                                        }
                                        sx={MasterTextFieldStyles}
                                        error={formik.touched.pan_no && !!formik.errors.pan_no}
                                        helperText={formik.touched.pan_no && formik.errors.pan_no}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FileUploadBox label="PAN File" field="pan_file" formik={formik} />
                                </Grid>
                            </Grid>
                        </Card>

                        {/* 🔹 GST SECTION */}
                        <Card sx={{ borderRadius: 2, p: 2, mt: 2, boxShadow: "0px 6px 24px rgba(0,0,0,0.12)" }}>
                            <CardHeader
                                title={
                                    <Box display="flex" alignItems="center" gap={1}>
                                        <ReceiptLong sx={{ fontSize: 25 }} />
                                        <Typography variant="h6" sx={{ fontSize: 15 }} fontWeight="bold">
                                            GST Details
                                        </Typography>
                                    </Box>
                                }
                                sx={{ px: 0, py: 1.5 }}
                            />
                            <Divider sx={{ mb: 2 }} />

                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>GST No</FormLabel>
                                    <TextField
                                        fullWidth
                                        name="gst_no"
                                        placeholder="Enter GST No."
                                        size="small"
                                        value={formik.values.gst_no}
                                        onChange={(e) =>
                                            formik.setFieldValue("gst_no", e.target.value.toUpperCase())
                                        }
                                        sx={MasterTextFieldStyles}
                                        error={formik.touched.gst_no && !!formik.errors.gst_no}
                                        helperText={formik.touched.gst_no && formik.errors.gst_no}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>GST Amount</FormLabel>
                                    <TextField
                                        fullWidth
                                        name="gst_amount"
                                        size="small"
                                        placeholder="Enter GST Amount"
                                        value={formik.values.gst_amount}
                                        onChange={(e) =>
                                            formik.setFieldValue(
                                                "gst_amount",
                                                e.target.value.replace(/[^0-9.]/g, "")
                                            )
                                        }
                                        sx={MasterTextFieldStyles}
                                        error={formik.touched.gst_amount && !!formik.errors.gst_amount}
                                        helperText={formik.touched.gst_amount && formik.errors.gst_amount}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Approved Amount</FormLabel>
                                    <TextField
                                        fullWidth
                                        name="approved_amount"
                                        placeholder="Enter Approved Amount"
                                        size="small"
                                        value={formik.values.approved_amount}
                                        onChange={(e) =>
                                            formik.setFieldValue(
                                                "approved_amount",
                                                e.target.value.replace(/[^0-9.]/g, "")
                                            )
                                        }
                                        sx={MasterTextFieldStyles}
                                        error={formik.touched.approved_amount && !!formik.errors.approved_amount}
                                        helperText={formik.touched.approved_amount && formik.errors.approved_amount}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FileUploadBox label="GST Doc" field="gst_doc" formik={formik} />
                                </Grid>
                            </Grid>
                        </Card>

                        {/* 🔹 DATES SECTION */}
                        <Card sx={{ borderRadius: 2, p: 2, mt: 2, boxShadow: "0px 6px 24px rgba(0,0,0,0.12)" }}>
                            <CardHeader
                                title={
                                    <Box display="flex" alignItems="center" gap={1}>
                                        <CalendarIcon sx={{ fontSize: 25 }} />
                                        <Typography variant="h6" sx={{ fontSize: 15 }} fontWeight="bold">
                                            Date Information
                                        </Typography>
                                    </Box>
                                }
                                sx={{ px: 0, py: 1.5 }}
                            />
                            <Divider sx={{ mb: 2 }} />

                            <Grid container spacing={2}>
                                {renderDatePicker("Registration Date", "registration_certificate_date")}
                                {renderDatePicker("Entry Date", "date")}
                                {renderDatePicker("From Date", "from_date")}
                                {renderDatePicker("To Date", "to_date")}
                            </Grid>
                        </Card>

                        {/* 🔹 OTHER DOCS */}
                        <Card sx={{ borderRadius: 2, p: 2, mt: 2, boxShadow: "0px 6px 24px rgba(0,0,0,0.12)" }}>
                            <CardHeader
                                title={
                                    <Box display="flex" alignItems="center" gap={1}>
                                        <Description sx={{ fontSize: 25 }} />
                                        <Typography variant="h6" sx={{ fontSize: 15 }} fontWeight="bold">
                                            Other Documents
                                        </Typography>
                                    </Box>
                                }
                                sx={{ px: 0, py: 1.5 }}
                            />
                            <Divider sx={{ mb: 2 }} />

                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FileUploadBox label="Registration Cert." field="registration_certificate" formik={formik} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FileUploadBox label="EPF Doc" field="epf_doc" formik={formik} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FileUploadBox label="ESIC Doc" field="esic_doc" formik={formik} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FileUploadBox label="Other Doc" field="other_doc" formik={formik} />
                                </Grid>
                            </Grid>
                        </Card>

                        {/* 🔹 REMARKS */}
                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>Remark</FormLabel>
                            <TextField
                                fullWidth
                                name="remarks"
                                placeholder="Remark"
                                multiline
                                rows={2}
                                value={formik.values.remarks}
                                onChange={formik.handleChange}
                                sx={MasterTextFieldStyles}
                                error={formik.touched.remarks && !!formik.errors.remarks}
                                helperText={formik.touched.remarks && formik.errors.remarks}
                            />
                        </Grid>
                    </Box>
                }
                drawerFooter={
                    <Button
                        variant="contained"
                        startIcon={formik.isSubmitting ? <CircularProgress size={18} /> : <Save />}
                        onClick={() => formik.handleSubmit()}
                        disabled={formik.isSubmitting}
                    >
                        {formik.isSubmitting ? "Saving..." : "Save Contractor"}
                    </Button>
                }
            />
        </LocalizationProvider >
    );
};

export default CreateContractorMaster;