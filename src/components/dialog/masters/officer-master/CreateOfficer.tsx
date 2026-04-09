import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";

import {
    TextField,
    Button,
    Stack,
    CircularProgress,
    MenuItem,
    Grid,
    FormLabel,
    Autocomplete,
} from "@mui/material";
import { Save } from "@mui/icons-material";

import GlobalDialogContent from "../../GlobalDialogContent";
import { RootState } from "@redux/store";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { closeDialog } from "@redux/reducer/dialogSlice";
import { CreateUpdateOfficerMasterService, DepartmentMasterListService } from "@utils/services/master.service";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";
import { useEffect, useState } from "react";

const APPROVALAUTHORITYOPTIONS = [
    { label: "Financial Approval (10)", value: "Financial Approval" },
    { label: "Technical Approval (20)", value: "Technical Approval" },
    { label: "Administrative Approval (30)", value: "Administrative Approval" },
];

export const STATUS_OPTIONS = [
    { label: "Active", value: "Active" },
    { label: "Transfer", value: "Transfer" },
    { label: "Suspend", value: "Suspend" },
];

export interface OfficerFormValues {
    officer_name: string;
    designation: string;
    department_id: number | "";
    approval_role: string;
    approval_amount: string;
    mobile_number: string;
    status: string;
}

const CreateOfficer = () => {
    const dispatch = useDispatch();

    const [department, setDepartmentList] = useState<any>([]);

    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);

    const isUpdate = !!dialogPayload?.id;

    const formik = useFormik<OfficerFormValues>({
        enableReinitialize: true,
        initialValues: {
            officer_name: dialogPayload?.officer_name || "",
            designation: dialogPayload?.designation || "",
            department_id: dialogPayload?.department_id || "",
            approval_role: dialogPayload?.approval_role || "",
            approval_amount: dialogPayload?.approval_amount || "",
            mobile_number: dialogPayload?.mobile_number || "",
            status: dialogPayload?.status || "",
        },
        validationSchema: Yup.object({
            officer_name: Yup.string().required("Officer Name is required"),
            designation: Yup.string().required("Designation is required"),
            department_id: Yup.number().required("Department is required"),
            approval_role: Yup.string().required("Approval Role is required"),
            approval_amount: Yup.string().required("Approval Amount is required"),
            mobile_number: Yup.string().required("Mobile is required"),
        }),

        onSubmit: async (values) => {

            const payload = {
                ...(isUpdate && { id: dialogPayload.id }),
                officer_name: values.officer_name.trim(),
                designation: values.designation,
                department_id: Number(values.department_id),
                mobile_number: values.mobile_number,
                approval_role: values.approval_role,
                approval_amount: values.approval_amount,
                status: values.status,
            };

            const { code, message } = await CreateUpdateOfficerMasterService(payload, isUpdate);

            if (code === 200) {
                dispatch(showSnackbar({ type: "success", message: message || (isUpdate ? "Officer updated successfully" : "Officer created successfully"), }));
                dispatch(setModuleRefresh({ moduleName: "OfficerRefresh", refresh: true }));
                dispatch(closeDialog());
            } else {
                dispatch(showSnackbar({ type: "error", message: message || "Failed to save officer details", }));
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

    useEffect(() => {
        fetchDepartmentList();
    }, []);

    return (
        <GlobalDialogContent
            dialogBody={
                <Stack spacing={2} sx={{ p: 1 }}>
                    <Grid container spacing={3}>

                        {/* Officer Name */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Officer Name</FormLabel>
                            <TextField
                                placeholder="Enter Officer Name"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("officer_name")}
                                error={formik.touched.officer_name && Boolean(formik.errors.officer_name)}
                                helperText={formik.touched.officer_name && formik.errors.officer_name}
                                sx={MasterTextFieldStyles}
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

                        {/* Designation */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Designation</FormLabel>
                            <TextField
                                placeholder="Enter Designation"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("designation")}
                                error={formik.touched.designation && Boolean(formik.errors.designation)}
                                helperText={formik.touched.designation && formik.errors.designation}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Mobile */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Mobile</FormLabel>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Enter Mobile Number"
                                name="mobile_number"
                                value={formik.values.mobile_number}
                                inputProps={{ maxLength: 10 }}
                                onChange={(e) => {
                                    const onlyNumbers = e.target.value.replace(/\D/g, "");
                                    formik.setFieldValue("mobile_number", onlyNumbers);
                                }}
                                onBlur={formik.handleBlur}
                                sx={MasterTextFieldStyles}
                                error={ formik.touched.mobile_number && Boolean(formik.errors.mobile_number) }
                                helperText={ formik.touched.mobile_number && formik.errors.mobile_number }
                            />
                        </Grid>

                        {/* Approval Role */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Approval Authority</FormLabel>
                            <Autocomplete
                                size="small"
                                options={APPROVALAUTHORITYOPTIONS}
                                getOptionLabel={(option) => option.label}
                                value={APPROVALAUTHORITYOPTIONS.find((opt) => opt.value === formik.values.approval_role) || null}
                                onChange={(_, newValue) => {
                                    formik.setFieldValue("approval_role", newValue?.value || "");
                                }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        placeholder="Select Approval Authority"
                                        sx={MasterTextFieldStyles}
                                        error={formik.touched.approval_role && Boolean(formik.errors.approval_role)}
                                        helperText={formik.touched.approval_role && formik.errors.approval_role}
                                    />
                                )}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Approval Amount</FormLabel>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Enter Approval Amount"
                                name="approval_amount"
                                value={formik.values.mobile_number}
                                inputProps={{ maxLength: 10 }}
                                onChange={(e) => {
                                    const onlyNumbers = e.target.value.replace(/\D/g, "");
                                    formik.setFieldValue("approval_amount", onlyNumbers);
                                }}
                                onBlur={formik.handleBlur}
                                sx={MasterTextFieldStyles}
                                error={ formik.touched.approval_amount && Boolean(formik.errors.approval_amount) }
                                helperText={ formik.touched.approval_amount && formik.errors.approval_amount }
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
                        : (isUpdate ? "Update Officer" : "Save Officer")}
                </Button>
            }
        />
    );
};

export default CreateOfficer;