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

interface FormValues {
    reference_code: string;
    title: string;
    category: string;
    description: string;
    department_id: string;
    location_id: string;
    file: File | null;
}

const CreateActsRulesMaster = () => {
    const dispatch = useDispatch();

    const [department, setDepartmentList] = useState<any>([]);
    const [location, setLocationList] = useState<any>([]);
    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);
    const isUpdate = !!dialogPayload?.ID;

    const formik = useFormik<FormValues>({
        enableReinitialize: true,
        initialValues: {
            reference_code: dialogPayload?.reference_code || "",
            title: dialogPayload?.title || "",
            category: dialogPayload?.category || "",
            description: dialogPayload?.description || "",
            department_id: dialogPayload?.department_id || "",
            location_id: dialogPayload?.location_id || "1",
            file: dialogPayload?.file || null,
        },

        validationSchema: Yup.object({
            reference_code: Yup.string().required("Reference code is required"),
            title: Yup.string().required("Title is required"),
            category: Yup.string().required("Category is required"),
            description: Yup.string().required("Description is required"),
            department_id: Yup.number()
                .typeError("Enter valid department")
                .required("Department is required"),
            location_id: Yup.number()
                .typeError("Enter valid location")
                .required("Location is required"),
            file: Yup.mixed().required("File is required"),
        }),

        onSubmit: async (values) => {
            const formData = new FormData();

            formData.append("reference_code", values.reference_code);
            formData.append("title", values.title);
            formData.append("category", values.category);
            formData.append("description", values.description);
            formData.append("department_id", values.department_id);
            formData.append("location_id", values.location_id);

            if (values.file) {
                formData.append("file", values.file);
            }
            if (isUpdate) {
                formData.append("id", dialogPayload.ID);
            }

            const { code, message } = await CreateActsRulesMasterService(formData, isUpdate);

            if (code === 200) {
                dispatch(showSnackbar({ type: "success", message: message || `Record ${isUpdate ? "updated" : "created"} successfully`, }));
                dispatch(setModuleRefresh({ moduleName: "ActsRulesRefresh", refresh: true, }));
                dispatch(closeDialog());
            } else {
                dispatch(showSnackbar({ type: "error", message: "Failed to save record", }));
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

                        {/* Category */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Category</FormLabel>
                            <TextField
                                fullWidth
                                name="category"
                                size="small"
                                placeholder="ACT / RULE / SOR"
                                value={formik.values.category}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                sx={MasterTextFieldStyles}
                                error={formik.touched.category && !!formik.errors.category}
                                helperText={formik.touched.category && formik.errors.category}
                            />
                        </Grid>

                        {/* Department */}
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

                        {/* Location */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Location</FormLabel>
                            <Autocomplete
                                options={location || []}
                                getOptionLabel={(option) => option.dep_name || ""}
                                value={location?.find((item: any) => item.value === formik.values.location_id) || null}
                                onChange={(event, newValue) => {
                                    formik.setFieldValue("location_id", newValue ? newValue.id : "");
                                }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        size="small"
                                        placeholder="Select Location"
                                        sx={MasterTextFieldStyles}
                                        error={formik.touched.location_id && !!formik.errors.location_id}
                                        helperText={formik.touched.location_id && formik.errors.location_id}
                                    />
                                )}
                            />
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

                        {/* File Upload */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FileUploadBox label="Upload File" field="file" formik={formik} />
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