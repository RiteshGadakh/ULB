import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Button, MenuItem, TextField, Grid, Autocomplete } from '@mui/material';
import { Save } from '@mui/icons-material';
import GlobalDialogContent from '../GlobalDialogContent';
import { FetchLocationInfomationService } from '@utils/services/tanda.service';
import { GetUserTypeListService, StoreAndUpdateUserInformationService } from '@utils/services/user.service';
import { closeDialog } from '@redux/reducer/dialogSlice';
import { useDispatch, useSelector } from 'react-redux';
import { UserTypeItem } from '@utils/dto/module/register-user.type';
import { RootState } from '@redux/store';
import { showSnackbar } from '@redux/reducer/snackbarMessageSlice';
import { setModuleRefresh } from '@redux/reducer/refreshSlice';
import { phoneRegex } from '@constant/commonFunction';

// --- Types ---
interface FormValues {
    name: string;
    email: string;
    mobile: string;
    user_type: string;
    designation: string;
    division_id: string;
    district_id: string;
    taluka_id: string;
    address: string;
}
interface LocationOption {
    id: number;
    label: string;
}
type LocationApiItem = {
    id: number;
    name: string;
    marathi_name: string;
};
interface Payload {
    limit: number;
    offset: number;
    totalCount: number;
    search: string;
    division_id: number | null;
    district_id: number | null;
    taluka_id: number | null;
}
const validationSchema = Yup.object({
    name: Yup.string().required('Full Name is required'),
    email: Yup.string().email('Invalid email format').required('Email is required'),
    mobile: Yup.string()
        .matches(phoneRegex, 'Mobile number must be 10 digits')
        .required('Mobile number is required'),
    user_type: Yup.string().required('User Type is required'),
    designation: Yup.string().optional(),
    district_id: Yup.string().required('District is required'),
    taluka_id: Yup.string().optional(),
    address: Yup.string().required('Address is required'),
});

const defaultPayload: Payload = {
    limit: 15,
    offset: 0,
    totalCount: 0,
    search: "",
    division_id: null,
    district_id: null,
    taluka_id: null,
};

const UserRegistrationForm: React.FC = () => {
    const dispatch = useDispatch();
    const userData: any = useSelector((state: RootState) => state.dialog.payload);
    const isUpdate: boolean = !!userData?.id
    const [locationOptions, setLocationOptions] = useState<{ division: LocationOption[]; district: LocationOption[]; taluka: LocationOption[], userTypes: UserTypeItem[] }>({ division: [], district: [], taluka: [], userTypes: [] });
    const refresh = useSelector((state: RootState) => state.refresh.users);
    const [isSubmit, setIsSubmit] = useState<boolean>(false)
    const [payload, setPayload] = useState<Payload>(defaultPayload);

    const fetchUserType = async () => {
        setIsSubmit(true)
        const { code, data } = await GetUserTypeListService({})
        if (code === 200 && data && data.data) {
            setLocationOptions((prev) => ({ ...prev, 'userTypes': data.data }));
        } else {
            setLocationOptions((prev) => ({ ...prev, 'userTypes': [] }));
        }
        setIsSubmit(false)
    }

    useEffect(() => {
        fetchUserType()
    }, [])
    const fetchLocationInfomation = async (slug: "division" | "district" | "taluka", division_id?: number | null, district_id?: number) => {
        const { code, data } = await FetchLocationInfomationService({ slug, division_id, district_id });
        if (code === 200 && data && Array.isArray(data?.data)) {
            const items = data.data as LocationApiItem[];
            const formatted: LocationOption[] = items.map((item) => ({
                id: item.id,
                label: `${item.name} / ${item.marathi_name}`,
            }));
            setLocationOptions((prev) => ({ ...prev, [slug]: formatted }));
        }
    };

    useEffect(() => {
        fetchLocationInfomation("division");
    }, []);

    useEffect(() => {
        if (payload.division_id) {
            fetchLocationInfomation("district", payload.division_id);
        }
    }, [payload.division_id]);

    useEffect(() => {
        if (payload.district_id) {
            fetchLocationInfomation("taluka", null, payload.district_id);
        }
    }, [payload.district_id]);

    useEffect(() => {
        if (userData && isUpdate) {
            formik.setValues({
                name: userData.name || '',
                email: userData.email || '',
                mobile: userData.mobile || '',
                user_type: userData.user_type_id || '',
                designation: userData.designation || '',
                division_id: userData.division_id || '',
                district_id: userData.district_id || '',
                taluka_id: userData.taluka_id || '',
                address: userData.address || '',
            });
            fetchLocationInfomation("taluka", userData.district_id);
            fetchLocationInfomation("district", userData.division_id);

        }
    }, [userData, isUpdate]);

    const formik = useFormik<FormValues>({
        initialValues: {
            name: '',
            email: '',
            mobile: '',
            user_type: '',
            designation: '',
            division_id: '',
            district_id: '',
            taluka_id: '',
            address: '',
        },
        validationSchema: validationSchema,
        onSubmit: async (values) => {
            setIsSubmit(true)
            const formData = new FormData();
            if (isUpdate) {
                formData.append('id', userData?.id);
            }
            Object.entries(values).forEach(([key, value]) => {
                if (value !== null && value !== undefined) {
                    formData.append(key, value as string);
                }
            });
            formData.append('role_id[0]', '1');
            const { code, message } = await StoreAndUpdateUserInformationService(formData, isUpdate)
            if (code === 200) {
                dispatch(setModuleRefresh({ moduleName: "users", refresh: !refresh }));
                dispatch(showSnackbar({ message, type: 'success' }))
                dispatch(closeDialog());
                formik.resetForm()
            } else {
                dispatch(showSnackbar({ message, type: 'error' }))
            }
            setIsSubmit(false)
        },
    });

    return (
        <form onSubmit={formik.handleSubmit}>
            <GlobalDialogContent
                dialogBody={
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12 }}>
                            <TextField
                                fullWidth
                                id="name"
                                name="name"
                                label={<>Full Name  <span style={{ color: "red" }}>*</span></>}
                                placeholder='Ex. Raj Yadav'
                                value={formik.values.name}
                                onChange={formik.handleChange}
                                error={formik.touched.name && Boolean(formik.errors.name)}
                                helperText={formik.touched.name && formik.errors.name}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                fullWidth
                                id="mobile"
                                name="mobile"
                                label={<>Mobile Number <span style={{ color: "red" }}>*</span></>}
                                placeholder="9876543210"
                                value={formik.values.mobile}
                                onChange={(e) => {
                                    const value = e.target.value.replace(/\D/g, "").slice(0, 10);
                                    formik.setFieldValue("mobile", value);
                                }}
                                inputProps={{
                                    maxLength: 10,
                                }}
                                error={formik.touched.mobile && Boolean(formik.errors.mobile)}
                                helperText={formik.touched.mobile && formik.errors.mobile}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                fullWidth
                                id="email"
                                name="email"
                                label={<>Email Address <span style={{ color: "red" }}>*</span></>}
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                error={formik.touched.email && Boolean(formik.errors.email)}
                                helperText={formik.touched.email && formik.errors.email}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                fullWidth
                                id="designation"
                                name="designation"
                                label="Designation"
                                value={formik.values.designation}
                                onChange={formik.handleChange}
                                error={
                                    formik.touched.designation && Boolean(formik.errors.designation)
                                }
                                helperText={
                                    formik.touched.designation && formik.errors.designation
                                }
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Autocomplete
                                options={locationOptions.userTypes}
                                value={locationOptions.userTypes.find((d: any) => d.id === formik.values.user_type) || null}
                                getOptionLabel={(option) => option?.lable}
                                onChange={(_, newValue) => formik.setFieldValue("user_type", newValue ? newValue.id : "")}
                                renderInput={(params) => (
                                    <TextField {...params}
                                        label={<>User Type <span style={{ color: "red" }}>*</span></>}

                                        placeholder="Select User Type" />
                                )}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Autocomplete
                                options={locationOptions.division}
                                getOptionLabel={option => option.label || ""}
                                value={locationOptions.division.find(d => d.id === Number(formik.values.division_id)) || null}
                                onChange={(_, newValue) => {
                                    const divisionId = newValue?.id ?? null;
                                    formik.setFieldValue("division_id", divisionId);

                                    setPayload(prev => ({ ...prev, division_id: divisionId, district_id: null, offset: 0 }));
                                }}
                                renderInput={params => (
                                    <TextField
                                        {...params}
                                        fullWidth
                                        label={<>Division / विभाग <span style={{ color: "red" }}>*</span></>}
                                        placeholder="Select Division / विभाग निवडा"
                                    />
                                )}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <Autocomplete
                                options={locationOptions.district || []}
                                disableClearable
                                disabled={!formik.values.division_id}
                                getOptionLabel={(option) => option.label || ""}
                                value={locationOptions.district.find((d) => d.id === Number(formik.values.district_id)) || {id:0,label:''}}
                                onChange={(_, newValue) => {
                                    const districtId = newValue?.id ?? 0;
                                    formik.setFieldValue("district_id", districtId);
                                    setPayload(prev => ({ ...prev, division_id: null, district_id: districtId, offset: 0 }));

                                    formik.setFieldValue("taluka_id", "");

                                }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        fullWidth
                                        label={<>District / जिल्हा <span style={{ color: "red" }}>*</span></>}
                                        placeholder="Select District / जिल्हा निवडा"
                                        error={formik.touched.district_id && Boolean(formik.errors.district_id)}
                                        helperText={formik.touched.district_id as any && formik.errors.district_id}
                                    />
                                )}
                            />
                        </Grid>

                        {/* Taluka */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Autocomplete
                                options={locationOptions.taluka}
                                disabled={!formik.values.district_id}
                                getOptionLabel={(option) => option.label || ""}
                                onOpen={() => fetchLocationInfomation("taluka", null, Number(formik.values.district_id))}
                                value={locationOptions.taluka.find((t: any) => t.id === formik.values.taluka_id) || null}
                                onChange={(_, newValue) => formik.setFieldValue("taluka_id", newValue ? newValue.id : "")}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        fullWidth
                                        label={<>Taluka / तालुका </>}
                                        placeholder="Select Taluka / तालुका निवडा"
                                        error={formik.touched.taluka_id && Boolean(formik.errors.taluka_id)}
                                        helperText={formik.touched.taluka_id as any && formik.errors.taluka_id}
                                    />
                                )}
                            />
                        </Grid>

                        {/* Row 5: Address (Full Width) */}
                        <Grid size={{ xs: 12 }}>
                            <TextField
                                fullWidth
                                multiline
                                minRows={2}
                                id="address"
                                name="address"
                                label={<>Full Address <span style={{ color: "red" }}>*</span></>}

                                value={formik.values.address}
                                onChange={formik.handleChange}
                                error={formik.touched.address && Boolean(formik.errors.address)}
                                helperText={formik.touched.address && formik.errors.address}
                            />
                        </Grid>

                    </Grid>
                }
                dialogFooter={
                    <Button
                        type="submit"
                        variant="contained"
                        color="success"
                        disabled={isSubmit}
                        startIcon={<Save />}
                    >
                        Submit Details
                    </Button>
                }
            />
        </form>
    );
};

export default UserRegistrationForm;