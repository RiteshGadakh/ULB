import { useDispatch, useSelector } from "react-redux";
import { useFormik, FieldArray } from "formik";
import * as Yup from "yup";

import {
    TextField,
    Button,
    Stack,
    CircularProgress,
    Grid,
    FormLabel,
    MenuItem,
    IconButton,
} from "@mui/material";
import { Save, Add, Delete } from "@mui/icons-material";

import GlobalDialogContent from "../../GlobalDialogContent";
import { RootState } from "@redux/store";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { closeDialog } from "@redux/reducer/dialogSlice";

import { CreateLocationMasterService } from "@utils/services/master.service";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";

interface Officer {
    name: string;
    designation: string;
    contact_no: string;
    email_id: string;
}

interface LocationFormValues {
    location_name: string;
    location_type: string;
    address: string;
    district: string;
    pincode: string;
    location_email: string;
    status: string;
    location_code: string;
    officers: Officer[];
}

const CreateLocationMaster = () => {
    const dispatch = useDispatch();
    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);

    const isUpdate = !!dialogPayload?.id;

    const formik = useFormik<LocationFormValues>({
        enableReinitialize: true,
        initialValues: {
            location_name: dialogPayload?.location_name || "",
            location_type: dialogPayload?.location_type || "",
            address: dialogPayload?.address || "",
            district: dialogPayload?.district || "",
            pincode: dialogPayload?.pincode || "",
            location_email: dialogPayload?.location_email || "",
            status: dialogPayload?.status || "Active",
            location_code: dialogPayload?.location_code || "",
            officers: dialogPayload?.officers || [
                { name: "", designation: "", contact_no: "", email_id: "" }
            ],
        },

        validationSchema: Yup.object({
            location_name: Yup.string().required("Location Name is required"),
            location_type: Yup.string().required("Location Type is required"),
            address: Yup.string().required("Address is required"),
            district: Yup.string().required("District is required"),
            pincode: Yup.string()
                .matches(/^[0-9]{6}$/, "Pincode must be 6 digits")
                .required("Pincode is required"),
            location_email: Yup.string()
                .email("Invalid email")
                .required("Email is required"),
            location_code: Yup.string().required("Location Code is required"),

            officers: Yup.array().of(
                Yup.object({
                    name: Yup.string().required("Name required"),
                    designation: Yup.string().required("Designation required"),
                    contact_no: Yup.string().required("Contact required"),
                    email_id: Yup.string().email("Invalid email").required("Email required"),
                })
            ),
        }),

        onSubmit: async (values, { setSubmitting }) => {
            try {
                const payload = {
                    ...(isUpdate && { id: dialogPayload.id }),
                    ...values,
                };

                const { code, message } = await CreateLocationMasterService(payload, isUpdate);

                if (code === 200) {
                    dispatch(showSnackbar({
                        type: "success",
                        message: message || "Location saved successfully",
                    }));

                    dispatch(setModuleRefresh({
                        moduleName: "LocationRefresh",
                        refresh: true,
                    }));

                    dispatch(closeDialog());
                } else {
                    throw new Error(message);
                }
            } catch (error: any) {
                dispatch(showSnackbar({
                    type: "error",
                    message: error?.message || "Something went wrong",
                }));
            } finally {
                setSubmitting(false);
            }
        },
    });

    return (
        <GlobalDialogContent
            dialogBody={
                <Stack spacing={2} sx={{ p: 1 }}>
                    <Grid container spacing={3}>

                        {/* Location Name */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Location Name</FormLabel>
                            <TextField
                                fullWidth size="small"
                                {...formik.getFieldProps("location_name")}
                                error={formik.touched.location_name && Boolean(formik.errors.location_name)}
                                helperText={formik.touched.location_name && (formik.errors.location_name as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Location Code */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Location Code</FormLabel>
                            <TextField
                                fullWidth size="small"
                                {...formik.getFieldProps("location_code")}
                                error={formik.touched.location_code && Boolean(formik.errors.location_code)}
                                helperText={formik.touched.location_code && (formik.errors.location_code as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Location Type */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Location Type</FormLabel>
                            <TextField
                                select fullWidth size="small"
                                {...formik.getFieldProps("location_type")}
                                sx={MasterTextFieldStyles}
                            >
                                <MenuItem value="Warehouse">Warehouse</MenuItem>
                                <MenuItem value="Office">Office</MenuItem>
                            </TextField>
                        </Grid>

                        {/* District */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>District</FormLabel>
                            <TextField
                                fullWidth size="small"
                                {...formik.getFieldProps("district")}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Address */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Address</FormLabel>
                            <TextField
                                multiline rows={2} fullWidth size="small"
                                {...formik.getFieldProps("address")}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Pincode */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Pincode</FormLabel>
                            <TextField
                                fullWidth size="small"
                                {...formik.getFieldProps("pincode")}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Email */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Email</FormLabel>
                            <TextField
                                fullWidth size="small"
                                {...formik.getFieldProps("location_email")}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Status */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Status</FormLabel>
                            <TextField select fullWidth size="small"
                                {...formik.getFieldProps("status")}
                                sx={MasterTextFieldStyles}
                            >
                                <MenuItem value="Active">Active</MenuItem>
                                <MenuItem value="Inactive">Inactive</MenuItem>
                            </TextField>
                        </Grid>

                        {/* Officers Section */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Officers</FormLabel>

                            <FieldArray name="officers">
                                {({ push, remove }) => (
                                    <>
                                        {formik.values.officers.map((officer, index) => (
                                            <Grid container spacing={2} key={index} sx={{ mb: 1 }}>

                                                <Grid size={{ xs: 12, md: 6 }}>
                                                    <TextField
                                                        placeholder="Name"
                                                        fullWidth size="small"
                                                        value={officer.name}
                                                        onChange={(e) =>
                                                            formik.setFieldValue(`officers.${index}.name`, e.target.value)
                                                        }
                                                    />
                                                </Grid>

                                                <Grid size={{ xs: 12, md: 6 }}>
                                                    <TextField
                                                        placeholder="Designation"
                                                        fullWidth size="small"
                                                        value={officer.designation}
                                                        onChange={(e) =>
                                                            formik.setFieldValue(`officers.${index}.designation`, e.target.value)
                                                        }
                                                    />
                                                </Grid>

                                                <Grid size={{ xs: 12, md: 6 }}>
                                                    <TextField
                                                        placeholder="Contact"
                                                        fullWidth size="small"
                                                        value={officer.contact_no}
                                                        onChange={(e) =>
                                                            formik.setFieldValue(`officers.${index}.contact_no`, e.target.value)
                                                        }
                                                    />
                                                </Grid>

                                                <Grid size={{ xs: 12, md: 6 }}>
                                                    <TextField
                                                        placeholder="Email"
                                                        fullWidth size="small"
                                                        value={officer.email_id}
                                                        onChange={(e) =>
                                                            formik.setFieldValue(`officers.${index}.email_id`, e.target.value)
                                                        }
                                                    />
                                                </Grid>

                                                <Grid size={{ xs: 12, md: 6 }}>
                                                    <IconButton onClick={() => remove(index)}>
                                                        <Delete />
                                                    </IconButton>
                                                </Grid>

                                            </Grid>
                                        ))}

                                        <Button
                                            startIcon={<Add />}
                                            onClick={() =>
                                                push({ name: "", designation: "", contact_no: "", email_id: "" })
                                            }
                                        >
                                            Add Officer
                                        </Button>
                                    </>
                                )}
                            </FieldArray>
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
                    {isUpdate ? "Update Location" : "Save Location"}
                </Button>
            }
        />
    );
};

export default CreateLocationMaster;