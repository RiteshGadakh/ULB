import React, { useEffect, useState } from "react";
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
    Autocomplete,
} from "@mui/material";
import { Save } from "@mui/icons-material";

import { RootState } from "@redux/store";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { closeDialog } from "@redux/reducer/dialogSlice";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";
import FileUploadBox from "@components/common/file-upload-box/FileUploadBox";
import GlobalDialogContent from "@components/dialog/GlobalDialogContent";
import { CreateActsRulesMasterService, DepartmentMasterListService, LocationMasterListService } from "@utils/services/master.service";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";

interface FormValues {
    reference_code: string;
    approval_letter_no: string; // ✅ added
    officer_start_date: string; // ✅ added
    officer_end_date: string;   // ✅ added
    title: string;
    category: string;
    description: string;
    department_id: string;
    file: File | null;
}

const CreateActsRulesMaster = () => {
    const dispatch = useDispatch();

    const [department, setDepartmentList] = useState<any>([]);
    const [location, setLocationList] = useState<any>([]);
    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);
    const isUpdate = !!dialogPayload?.ID;

    const formik = useFormik<FormValues>({
        initialValues: {
            reference_code: dialogPayload?.reference_code || "",
            approval_letter_no: dialogPayload?.approval_letter_no || "",
            officer_start_date: dialogPayload?.officer_start_date || "",
            officer_end_date: dialogPayload?.officer_end_date || "",
            title: dialogPayload?.title || "",
            category: dialogPayload?.category || "",
            description: dialogPayload?.description || "",
            department_id: dialogPayload?.department_id || "",
            file: dialogPayload?.file || null,
        },

        validationSchema: Yup.object({
            reference_code: Yup.string().required("Reference code is required"),
            approval_letter_no: Yup.string().required("Approval letter no is required"),
            officer_start_date: Yup.string().required("Start date is required"),
            officer_end_date: Yup.string().required("End date is required"),
            title: Yup.string().required("Title is required"),
            category: Yup.string().required("Category is required"),
            description: Yup.string().required("Description is required"),
            department_id: Yup.number()
                .typeError("Enter valid department")
                .required("Department is required"),
            file: Yup.mixed().required("File is required"),
        }),

        onSubmit: async (values) => {
            const formData = new FormData();

            formData.append("reference_code", values.reference_code);
            formData.append("approval_letter_no", values.approval_letter_no);
            formData.append("officer_start_date", values.officer_start_date);
            formData.append("officer_end_date", values.officer_end_date);
            formData.append("title", values.title);
            formData.append("category", values.category);
            formData.append("description", values.description);
            formData.append("department_id", values.department_id);

            if (values.file) {
                formData.append("file", values.file);
            }

            if (isUpdate) {
                formData.append("id", dialogPayload.ID);
            }

            const { code, message } = await CreateActsRulesMasterService(formData, isUpdate);

            if (code === 200) {
                dispatch(showSnackbar({
                    type: "success",
                    message: message || `Record ${isUpdate ? "updated" : "created"} successfully`,
                }));
                dispatch(setModuleRefresh({
                    moduleName: "ActsRulesRefresh",
                    refresh: true,
                }));
                dispatch(closeDialog());
            } else {
                dispatch(showSnackbar({
                    type: "error",
                    message: "Failed to save record",
                }));
            }
        },

    });


    const fetchDepartmentList = async () => {
        const payload = { limit: 100000, offset: 0 };

        const { code, data } = await DepartmentMasterListService(payload);

        if (code === 200 && data) {
            const formattedData = (data.data || []).map((item: any) => ({
                label: item.dep_name || "",
                value: item.id,
                ...item,
            }));

            setDepartmentList(formattedData);
        } else {
            setDepartmentList([]);
        }
    };

    const fetchLocationList = async () => {
        const payload = { limit: 100000, offset: 0 };

        const { code, data } = await LocationMasterListService(payload);

        if (code === 200 && data) {
            const formattedData = (data.data || []).map((item: any) => ({
                label: item.location_name || "",
                value: item.id,
                ...item,
            }));

            setLocationList(formattedData);
        } else {
            setLocationList([]);
        }
    };

    useEffect(() => {
        fetchDepartmentList();
        fetchLocationList();
    }, []);

    return (
        <GlobalDialogContent
            dialogBody={
                <Box sx={{ p: 1 }}>
                    <Grid container spacing={2}>

                        {/* Reference Code */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Reference Code</FormLabel>
                            <TextField
                                fullWidth
                                name="reference_code"
                                size="small"
                                placeholder="Enter Reference Code"
                                value={formik.values.reference_code}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                sx={MasterTextFieldStyles}
                                error={formik.touched.reference_code && !!formik.errors.reference_code}
                                helperText={formik.touched.reference_code && formik.errors.reference_code}
                            />
                        </Grid>

                        {/* Title */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Title</FormLabel>
                            <TextField
                                fullWidth
                                name="title"
                                size="small"
                                placeholder="Enter Title"
                                value={formik.values.title}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                sx={MasterTextFieldStyles}
                                error={formik.touched.title && !!formik.errors.title}
                                helperText={formik.touched.title && formik.errors.title}
                            />
                        </Grid>

                        {/* Approval Letter No */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Approval Letter No</FormLabel>
                            <TextField
                                fullWidth
                                name="approval_letter_no"
                                size="small"
                                placeholder="Enter Approval Letter No"
                                value={formik.values.approval_letter_no}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                sx={MasterTextFieldStyles}
                                error={formik.touched.approval_letter_no && !!formik.errors.approval_letter_no}
                                helperText={formik.touched.approval_letter_no && formik.errors.approval_letter_no}
                            />
                        </Grid>

                        {/* Category */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Category</FormLabel>
                            <TextField
                                fullWidth
                                name="category"
                                size="small"
                                placeholder="ACT & RULE"
                                value={formik.values.category}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                sx={MasterTextFieldStyles}
                                error={formik.touched.category && !!formik.errors.category}
                                helperText={formik.touched.category && formik.errors.category}
                            />
                        </Grid>

                        {/* Officer Start Date */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Officer Start Date</FormLabel>
                            <DatePicker
                                format="DD/MM/YYYY"
                                value={formik.values.officer_start_date ? dayjs(formik.values.officer_start_date) : null}
                                onChange={(newValue) => {
                                    formik.setFieldValue(
                                        "officer_start_date",
                                        newValue ? dayjs(newValue).format("YYYY-MM-DD") : ""
                                    );
                                }}
                                slotProps={{
                                    textField: {
                                        size: "small",
                                        fullWidth: true,
                                        sx: MasterTextFieldStyles,
                                        error: formik.touched.officer_start_date && !!formik.errors.officer_start_date,
                                        helperText: formik.touched.officer_start_date && formik.errors.officer_start_date,
                                    },
                                }}
                            />
                        </Grid>

                        {/* Officer End Date */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Officer End Date</FormLabel>
                            <DatePicker
                                format="DD/MM/YYYY"
                                value={formik.values.officer_end_date ? dayjs(formik.values.officer_end_date) : null}
                                onChange={(newValue) => {
                                    formik.setFieldValue(
                                        "officer_end_date",
                                        newValue ? dayjs(newValue).format("YYYY-MM-DD") : ""
                                    );
                                }}
                                slotProps={{
                                    textField: {
                                        size: "small",
                                        fullWidth: true,
                                        sx: MasterTextFieldStyles,
                                        error: formik.touched.officer_end_date && !!formik.errors.officer_end_date,
                                        helperText: formik.touched.officer_end_date && formik.errors.officer_end_date,
                                    },
                                }}
                            />
                        </Grid>

                        {/* Department */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Department</FormLabel>
                            <Autocomplete
                                options={department || []}
                                getOptionLabel={(option) => option.dep_name || ""}
                                value={department?.find((item: any) => item.value === formik.values.department_id) || null}
                                onChange={(event, newValue) => {
                                    formik.setFieldValue("department_id", newValue ? newValue.id : "");
                                }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        size="small"
                                        placeholder="Select Department"
                                        sx={MasterTextFieldStyles}
                                        error={formik.touched.department_id && !!formik.errors.department_id}
                                        helperText={formik.touched.department_id && formik.errors.department_id}
                                    />
                                )}
                            />
                        </Grid>

                        {/* File Upload */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FileUploadBox label="Upload File" field="file" formik={formik} />
                        </Grid>

                        {/* Description */}
                        <Grid size={{ xs: 12 }}>
                            <FormLabel sx={labelStyles}>Description</FormLabel>
                            <TextField
                                fullWidth
                                multiline
                                rows={3}
                                name="description"
                                placeholder="Enter Description"
                                value={formik.values.description}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                sx={MasterTextFieldStyles}
                                error={formik.touched.description && !!formik.errors.description}
                                helperText={formik.touched.description && formik.errors.description}
                            />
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
                    {formik.isSubmitting ? "Saving..." : "Save Acts & Rules"}
                </Button>
            }
        />
    );
};

export default CreateActsRulesMaster;