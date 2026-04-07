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
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";
import { CreateFixedAssetService, DepartmentMasterListService, LocationMasterListService } from "@utils/services/master.service";
import { useEffect, useState } from "react";

export interface FixedAssetFormValues {
    asset_name: string;
    asset_category: string;
    asset_code: string;
    department_id: number | "";
    location_id: number | "";
    status: string;
}

const CreateFixedAsset = () => {
    const dispatch = useDispatch();

    const [department, setDepartmentList] = useState<any>([]);
    const [location, setLocationList] = useState<any>([]);
    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);

    const isUpdate = !!dialogPayload?.id;

    const formik = useFormik<FixedAssetFormValues>({
        enableReinitialize: true,
        initialValues: {
            asset_name: dialogPayload?.asset_name || "",
            asset_category: dialogPayload?.asset_category || "",
            asset_code: dialogPayload?.asset_code || "",
            department_id: dialogPayload?.department_id || "",
            location_id: dialogPayload?.location_id || "1",
            status: dialogPayload?.status || "Active",
        },

        validationSchema: Yup.object({
            asset_name: Yup.string().required("Asset name is required"),
            asset_category: Yup.string().required("Asset category is required"),
            asset_code: Yup.string().required("Asset code is required"),
            department_id: Yup.number().required("Department is required"),
            location_id: Yup.number().required("Location is required"),
        }),

        onSubmit: async (values) => {
            const payload = {
                ...(isUpdate && { id: dialogPayload.id }),
                asset_name: values.asset_name.trim(),
                asset_category: values.asset_category,
                asset_code: values.asset_code,
                department_id: Number(values.department_id),
                location_id: Number(values.location_id),
                status: values.status,
            };

            const { code, message } = await CreateFixedAssetService(payload, isUpdate);

            if (code === 200) {
                dispatch(showSnackbar({
                    type: "success",
                    message: message || (isUpdate ? "Asset updated successfully" : "Asset created successfully"),
                }));

                dispatch(setModuleRefresh({
                    moduleName: "FixedAssetRefresh",
                    refresh: true
                }));

                dispatch(closeDialog());
            } else {
                dispatch(showSnackbar({
                    type: "error",
                    message: message || "Failed to save asset",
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
                <Stack spacing={2} sx={{ p: 1 }}>
                    <Grid container spacing={3}>

                        {/* Asset Name */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Asset Name</FormLabel>
                            <TextField
                                placeholder="Enter Asset Name"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("asset_name")}
                                error={formik.touched.asset_name && !!formik.errors.asset_name}
                                helperText={formik.touched.asset_name && formik.errors.asset_name}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Asset Category */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Asset Category</FormLabel>
                            <TextField
                                placeholder="Enter Category"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("asset_category")}
                                error={formik.touched.asset_category && !!formik.errors.asset_category}
                                helperText={formik.touched.asset_category && formik.errors.asset_category}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Asset Code */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Asset Code</FormLabel>
                            <TextField
                                placeholder="Enter Asset Code"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("asset_code")}
                                error={formik.touched.asset_code && !!formik.errors.asset_code}
                                helperText={formik.touched.asset_code && formik.errors.asset_code}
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
                                    formik.setFieldValue("department_id", newValue ? newValue.ulb_id : "");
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

                        {/* Status */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Status</FormLabel>
                            <TextField
                                select
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("status")}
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
                        : (isUpdate ? "Update Asset" : "Save Asset")}
                </Button>
            }
        />
    );
};

export default CreateFixedAsset;