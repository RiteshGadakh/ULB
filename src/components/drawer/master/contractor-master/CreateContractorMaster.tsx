import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FieldArray, FormikErrors, FormikTouched, useFormik } from "formik";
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
    CardContent,
    TableRow,
    TableCell,
    Chip,
    IconButton,
    TableContainer,
    TableHead,
    Table,
    TableBody,
} from "@mui/material";
import { AccountBalance, Add, Delete, Description, Groups2, ReceiptLong, Save } from "@mui/icons-material";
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
import { StyledCard, StyledCardHeader } from "@components/common/CommonComponents";
import { closeDrawer } from "@redux/reducer/drawerSlice";

export interface ContractorFormValues {
    contractor_name: string;
    registration_certificate_date: string;
    remarks: string;
    class: string;
    unique_id: string;
    is_electrical_certificate: string;
    from_date: string;
    to_date: string;
    contractor_revise_date: {
        revise_from_date: string;
        revise_to_date: string;
    }[];
    ulb_id: string;
    pan_no: string;
    gst_no: string;

    registration_certificate: File | null;
    pan_file: File | null;
    gst_doc: File | null;
    epf_doc: File | null;
    esic_doc: File | null;
    other_doc: File | null;

}

const ClassOptions = ["A Class", "B Class", "C Class", "D Class"];

const CreateContractorMaster = () => {
    const dispatch = useDispatch();
    const [userList, setUserList] = useState<{ id: number; name: string; employee_code: string }[]>([]);
    const drawerData: any = useSelector((state: RootState) => state.drawer.drawerData);
    const isUpdate = !!drawerData?.id;
    console.log("drawerData", drawerData)

    const formik = useFormik<ContractorFormValues>({
        enableReinitialize: true,
        initialValues: {
            contractor_name: drawerData?.contractor_name || "",
            class: drawerData?.class || "",
            unique_id: drawerData?.unique_id || "",
            registration_certificate_date: drawerData?.registration_certificate_date || "",
            remarks: drawerData?.remarks || "",
            is_electrical_certificate: drawerData?.is_electrical_certificate || "1",
            from_date: drawerData?.from_date || "",
            to_date: drawerData?.to_date || "",
            contractor_revise_date: drawerData?.contractor_revise_date || [],
            ulb_id: drawerData?.ulb_id || "",
            pan_no: drawerData?.pan_no || "",
            gst_no: drawerData?.gst_no || "",

            registration_certificate: drawerData?.registration_certificate || null,
            pan_file: drawerData?.pan_file || null,
            gst_doc: drawerData?.gst_doc || null,
            epf_doc: drawerData?.epf_doc || null,
            esic_doc: drawerData?.esic_doc || null,
            other_doc: drawerData?.other_doc || null,
        },
        validationSchema: Yup.object({
            contractor_name: Yup.string().required("Contractor name is required"),
            registration_certificate_date: Yup.string()
                .required("Registration certificate date is required"),
            class: Yup.string()
                .required("Class name is required"),
            unique_id: Yup.string()
                .required("Unique id is required"),

            remarks: Yup.string()
                .trim()
                .required("Remarks is required"),

            from_date: Yup.string()
                .required("From date is required"),

            to_date: Yup.string()
                .required("To date is required"),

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

        }),
        onSubmit: async (values) => {
            const formData = new FormData();

            // Match cURL keys exactly
            formData.append("contractor_name", values.contractor_name);
            formData.append("class", values.class);
            formData.append("unique_id", values.unique_id);
            formData.append("registration_certificate_date", values.registration_certificate_date);
            formData.append("remarks", values.remarks);
            formData.append("is_electrical_certificate", values.is_electrical_certificate);
            formData.append("from_date", values.from_date);
            formData.append("to_date", values.to_date);

            if (isUpdate) {
                values.contractor_revise_date.forEach((item, index) => {
                    formData.append(`contractor_revise_date[${index}][revise_from_date]`, item.revise_from_date);
                    formData.append(`contractor_revise_date[${index}][revise_to_date]`, item.revise_to_date);
                });
            }
            formData.append("ulb_id", values.ulb_id);
            formData.append("pan_no", values.pan_no);
            formData.append("gst_no", values.gst_no);

            // Conditional file appending
            if (values.registration_certificate) formData.append("registration_certificate", values.registration_certificate);
            if (values.pan_file) formData.append("pan_file", values.pan_file);
            if (values.gst_doc) formData.append("gst_doc", values.gst_doc);
            if (values.epf_doc) formData.append("epf_doc", values.epf_doc);
            if (values.esic_doc) formData.append("esic_doc", values.esic_doc);
            if (values.other_doc) formData.append("other_doc", values.other_doc);

            if (isUpdate) formData.append("id", drawerData.id);
            if (isUpdate) formData.append("uuid", drawerData.uuid);

            const { code, message } = await CreateContractorMasterService(formData, isUpdate);

            if (code === 200) {
                dispatch(showSnackbar({ type: "success", message: message || `Contractor ${isUpdate ? 'updated' : 'created'} successfully` }));
                dispatch(setModuleRefresh({ moduleName: "ContractorRefresh", refresh: true }));
                dispatch(closeDrawer());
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
                format="DD/MM/YYYY"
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


    const handleAdd = () => {
        const list = formik.values.contractor_revise_date || [];
        formik.setFieldValue("contractor_revise_date", [
            ...list,
            { revise_from_date: "", revise_to_date: "" },
        ]);
    };

    const handleRemove = (index: number) => {
        const list = [...formik.values.contractor_revise_date];
        list.splice(index, 1);
        formik.setFieldValue("contractor_revise_date", list);
    };

    const reviseRows = useMemo(() => {
        return formik.values.contractor_revise_date?.map((item: any, index: number) => (
            <TableRow key={index} hover>

                {/* Sr No as Chip */}
                <TableCell>
                    <Chip label={index + 1} color="primary" size="small" />
                </TableCell>

                {/* Revise From */}
                <TableCell>
                    <DatePicker
                        value={item.revise_from_date ? dayjs(item.revise_from_date) : null}
                        onChange={(val) => {
                            const list = [...formik.values.contractor_revise_date];
                            list[index].revise_from_date = val ? val.format("YYYY-MM-DD") : "";
                            formik.setFieldValue("contractor_revise_date", list);
                        }}
                        slotProps={{
                            textField: { fullWidth: true, size: "small" },
                        }}
                    />
                </TableCell>

                {/* Revise To */}
                <TableCell>
                    <DatePicker
                        value={item.revise_to_date ? dayjs(item.revise_to_date) : null}
                        onChange={(val) => {
                            const list = [...formik.values.contractor_revise_date];
                            list[index].revise_to_date = val ? val.format("YYYY-MM-DD") : "";
                            formik.setFieldValue("contractor_revise_date", list);
                        }}
                        slotProps={{
                            textField: { fullWidth: true, size: "small" },
                        }}
                    />
                </TableCell>

                {/* Delete Icon */}
                <TableCell align="center">
                    <IconButton color="error" onClick={() => handleRemove(index)} disabled={formik.values?.contractor_revise_date?.length === 1}>
                        <Delete />
                    </IconButton>
                </TableCell>
            </TableRow>
        ));
    }, [formik.values.contractor_revise_date]);

    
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

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>Class Name</FormLabel>
                                    <Autocomplete
                                        options={ClassOptions}
                                        value={formik.values.class || null}
                                        onChange={(_, value) => formik.setFieldValue("class", value || "")}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                placeholder="Select Class Name"
                                                size="small"
                                                sx={MasterTextFieldStyles}
                                                error={formik.touched.class && !!formik.errors.class}
                                                helperText={formik.touched.class && formik.errors.class}
                                            />
                                        )}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>Unique ID</FormLabel>
                                    <TextField
                                        fullWidth
                                        name="unique_id"
                                        placeholder="Enter Unique Id"
                                        value={formik.values.unique_id}
                                        onChange={formik.handleChange}
                                        sx={MasterTextFieldStyles}
                                        error={formik.touched.unique_id && !!formik.errors.unique_id}
                                        helperText={formik.touched.unique_id && formik.errors.unique_id}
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
                                        inputProps={{ maxLength: 10 }}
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
                                <Grid size={{ xs: 12, md: 6 }}>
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
                                            PWD Date Information
                                        </Typography>
                                    </Box>
                                }
                                sx={{ px: 0, py: 1.5 }}
                            />
                            <Divider sx={{ mb: 2 }} />

                            <Grid container spacing={2}>
                                {renderDatePicker("PWD Registration Date", "registration_certificate_date")}

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FileUploadBox label="PWD Registration Cert." field="registration_certificate" formik={formik} />
                                </Grid>

                                {renderDatePicker("From Date", "from_date")}
                                {renderDatePicker("To Date", "to_date")}

                                {isUpdate && (
                                    <Grid size={{ xs: 12 }}>
                                        <StyledCard>
                                            <StyledCardHeader
                                                title={
                                                    <Box display="flex" alignItems="center">
                                                        <Typography variant="h6" fontWeight="bold">
                                                            Revise Date Info
                                                        </Typography>

                                                        <Box ml="auto">
                                                            <Button
                                                                variant="contained"
                                                                startIcon={<Add />}
                                                                onClick={handleAdd}
                                                                disabled={formik.values.contractor_revise_date.length >= 10}
                                                            >
                                                                Add
                                                            </Button>
                                                        </Box>
                                                    </Box>
                                                }
                                            />

                                            <Divider />

                                            <CardContent>
                                                <TableContainer>
                                                    <Table size="small">
                                                        <TableHead>
                                                            <TableRow>
                                                                <TableCell>Sr No</TableCell>
                                                                <TableCell>Revise From Date</TableCell>
                                                                <TableCell>Revise To Date</TableCell>
                                                                <TableCell align="center">Action</TableCell>
                                                            </TableRow>
                                                        </TableHead>

                                                        <TableBody>
                                                            {reviseRows}
                                                        </TableBody>
                                                    </Table>
                                                </TableContainer>
                                            </CardContent>
                                        </StyledCard>
                                    </Grid>
                                )}
                            </Grid>
                        </Card>

                        {/* 🔹 OTHER DOCS */}
                        <Card sx={{ borderRadius: 2, p: 2, mb: 2, mt: 2, boxShadow: "0px 6px 24px rgba(0,0,0,0.12)" }}>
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