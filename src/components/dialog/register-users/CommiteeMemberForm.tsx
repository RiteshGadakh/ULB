import React, { useCallback, useEffect, useState } from "react";
import {
    Autocomplete,
    Avatar,
    Box,
    Button,
    Chip,
    CircularProgress,
    FormHelperText,
    Grid,
    MenuItem,
    TextField,
    Typography,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import GlobalDialogContent from "../GlobalDialogContent";
import { CommunityMember } from "@utils/dto/module/register-user.type";
import { GetUserListService } from "@utils/services/user.service";
import { BaseUrls } from "@utils/base-urls";
import DateRangePicker from "@components/common/DateRangePicker";
import { CommitteeMember, MemberFormValues } from "@utils/dto/module/commitee-member.type";
import { phoneRegex } from "@constant/commonFunction";
import dayjs from "dayjs";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@redux/store";
import { CheckCircle } from "@mui/icons-material";
import { StoreCommityMemberService } from "@utils/services/committe.member.service";
import { closeDialog } from "@redux/reducer/dialogSlice";

const validationSchema = Yup.object({
    user_id: Yup.number().notRequired(),
    name: Yup.string().required("Name is required"),
    post: Yup.array().min(1, "Select at least one post"),
    contact_number: Yup.string()
        .matches(phoneRegex, "Enter a valid 10-digit number")
        .required("Contact number is required"),
    start_date: Yup.string().required("Start date is required"),
    end_date: Yup.string().required("End date is required"),
    status: Yup.string().required("Status is required"),
    attachment: Yup.mixed().nullable(),
});
export const postOptions = [
    { label: "President", value: "president" },
    { label: "Vice President", value: "vice_president" },
    { label: "Trustee / President", value: "trustee_president" },
    { label: "Trustee / Vice President", value: "trustee_vice_president" },
    { label: "Trustee / Secretary", value: "trustee_secretary" },
    { label: "Treasurer", value: "treasurer" },
    { label: "Joint-Secretary", value: "joint_secretary" },
    { label: "Cultural Com. Chairman", value: "cultural_com_chairman" },
    { label: "Trustee", value: "trustee" },
    { label: "Member", value: "member" }
];

const CommiteeMemberForm = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const [registeredUsersList, setRegisteredUsersList] = useState<CommunityMember[]>([]);
    const refresh = useSelector((state: RootState) => state.refresh.commitee);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
    const defaultData: CommitteeMember = useSelector((state: RootState) => state.dialog.payload);
    const isUpdate: boolean = !!defaultData?.id

    const dispatch = useDispatch()

    const fetchRegisteredUsersList = useCallback(async () => {
        setLoading(true);
        const filters: any = {
            limit: 100,
            offset: 0,
            status: 'approved',
            is_active: true,
            user_type: 1,
        };

        const { code, data } = await GetUserListService(filters);
        if (code === 200 && data) {
            setRegisteredUsersList(data.data);
        } else {
            setRegisteredUsersList([]);
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        fetchRegisteredUsersList();
    }, []);

    const formik = useFormik<MemberFormValues>({
        initialValues: {
            user_id: 0,
            name: "",
            post: [],
            contact_number: "",
            start_date: dayjs().format("YYYY-MM-DD"),
            end_date: dayjs().add(1, "year").format("YYYY-MM-DD"),
            status: "present",
            attachment: null,
        },
        validationSchema,
        onSubmit: async (values) => {
            const formData = new FormData();
            for (const key of Object.keys(values)) {
                if (key === "post") {
                    formData.append("post", JSON.stringify(values.post));
                } else if (key === "attachment" && values.attachment) {
                    formData.append("attachment", values.attachment);
                } else if (key === "start_date" && values.start_date) {
                    formData.append("start_date", dayjs(values.start_date).format("YYYY-MM-DD"));
                } else if (key === "end_date" && values.end_date) {
                    formData.append("end_date", dayjs(values.end_date).format("YYYY-MM-DD"));
                }
                else {
                    formData.append(key, (values as any)[key]);
                }
            }
            if (isUpdate) {
                formData.append("id", String(defaultData.id));

            }
            setIsSubmitting(true)
            const { code, message } = await StoreCommityMemberService(formData, isUpdate);
            if (code === 200) {
                dispatch(showSnackbar({ type: "success", message: message }));
                dispatch(closeDialog());
                dispatch(setModuleRefresh({ moduleName: 'commitee', refresh: !refresh }))

            } else {
                dispatch(showSnackbar({ type: "error", message: message }));

            }
            setIsSubmitting(false)
        },
    });

    const handleDateRangeChange = (startDate: string, endDate: string) => {
        formik.setFieldValue('start_date', startDate)
        formik.setFieldValue('end_date', endDate)
    };

    useEffect(() => {
        if (isUpdate) {
            formik.setFieldValue("user_id", defaultData.user_id);
            formik.setFieldValue("name", defaultData.name);
            formik.setFieldValue("post", defaultData.post);
            formik.setFieldValue("contact_number", defaultData.contact_number);
            formik.setFieldValue("start_date", dayjs(defaultData.start_date));
            formik.setFieldValue("end_date", dayjs(defaultData.end_date));
            formik.setFieldValue("status", defaultData.status);
        }

    }, []);
    return (
        <Box component="form" onSubmit={formik.handleSubmit} >

            <GlobalDialogContent
                dialogBody={
                    <Grid container spacing={2}>
                        {/* User ID */}
                        <Grid size={{ xs: 12 }}>
                            <Autocomplete
                                loading={loading}
                                options={registeredUsersList}
                                value={registeredUsersList.find((item) => item.id == formik.values.user_id) || null}
                                onChange={(_, newValue) => {
                                    if (newValue?.id) {
                                        formik.setFieldValue('user_id', newValue?.id)
                                        formik.setFieldValue('name', newValue?.name)
                                        formik.setFieldValue('contact_number', newValue?.mobile)
                                        formik.setFieldValue('contact_number', newValue?.mobile)
                                    } else {
                                        formik.setFieldValue('user_id', null)
                                        formik.setFieldValue('name', '')
                                        formik.setFieldValue('contact_number', '')
                                        formik.setFieldValue('contact_number', '')
                                    }

                                }}
                                getOptionLabel={(option) => option.name || ""}
                                renderOption={(props, option) => (
                                    <Box component="li" {...props} sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                                        <Avatar
                                            src={option.profile_attachement ? BaseUrls.S3_BUCKET_CDN_URL.url + option.profile_attachement : ""}
                                            sx={{ width: 32, height: 32 }}
                                        />
                                        <Box>
                                            <Typography fontWeight={600}>{option.name}</Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {option.email} • {option.mobile}
                                            </Typography>
                                        </Box>
                                    </Box>
                                )}
                                renderInput={(params) => (
                                    <TextField {...params} label="Select User" placeholder="Search by name, email, mobile" />
                                )}
                            />
                        </Grid>

                        {/* Name */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                fullWidth
                                label="Name"
                                disabled={!!formik.values.user_id}
                                name="name"
                                value={formik.values.name}
                                onChange={formik.handleChange}
                                error={formik.touched.name && Boolean(formik.errors.name)}
                                helperText={formik.touched.name && formik.errors.name}
                            />
                        </Grid>

                        {/* Contact Number */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                fullWidth
                                label="Contact Number"
                                name="contact_number"
                                disabled={!!formik.values.user_id}
                                value={formik.values.contact_number}
                                onChange={formik.handleChange}
                                error={
                                    formik.touched.contact_number &&
                                    Boolean(formik.errors.contact_number)
                                }
                                helperText={
                                    formik.touched.contact_number &&
                                    formik.errors.contact_number
                                }
                            />
                        </Grid>
                        {/* Post (multiple select) */}
                        <Grid size={{ xs: 12 }}>
                            <Autocomplete
                                multiple
                                options={postOptions}
                                getOptionLabel={(option) => option.label}
                                value={postOptions.filter((opt) => formik.values.post.includes(opt.value))}
                                onChange={(e, value) => {
                                    formik.setFieldValue(
                                        "post",
                                        value.map((v) => v.value)
                                    );
                                }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Post"
                                        placeholder="Select Post"
                                        error={formik.touched.post && Boolean(formik.errors.post)}
                                        helperText={formik.touched.post && formik.errors.post}
                                    />
                                )}
                            />
                        </Grid>


                        <Grid size={{ xs: 12 }}>
                            <DateRangePicker onChange={handleDateRangeChange} resetTrigger={false} start_date={formik.values?.start_date} end_date={formik.values?.end_date} />
                            {(formik.touched.start_date || formik.touched.end_date) &&
                                (formik.errors.start_date || formik.errors.end_date) && (
                                    <FormHelperText sx={{ ml: 1.5 }} error>
                                        Start Date and End Date are required
                                    </FormHelperText>
                                )}
                        </Grid>
                        {/* Status */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                select
                                fullWidth
                                label="Status"
                                name="status"
                                value={formik.values.status}
                                onChange={formik.handleChange}
                                error={formik.touched.status && Boolean(formik.errors.status)}
                                helperText={formik.touched.status && formik.errors.status}
                            >
                                <MenuItem value="present">Present</MenuItem>
                                <MenuItem value="past">Past</MenuItem>
                            </TextField>
                        </Grid>

                        {/* Attachment Upload */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box
                                display="flex"
                                flexDirection="column"
                                gap={1}
                            >
                                <Button
                                    disabled={!!formik.values.user_id}
                                    variant="contained"
                                    color="primary"
                                    component="label"
                                    sx={{ textTransform: "none" }}
                                >
                                    <span>Upload Attachment</span>
                                    <input
                                        name="attachment"
                                        type="file"
                                        hidden
                                        onChange={(e) => {
                                            formik.setFieldValue("attachment", e.currentTarget.files?.[0] || null);
                                        }}
                                    />
                                </Button>

                                {formik.values.attachment && (
                                    <Box display="flex" alignItems="center" gap={1}>
                                        <Chip
                                            label={formik.values.attachment.name}
                                            onDelete={() => formik.setFieldValue("attachment", null)}
                                            variant="outlined"
                                            color="primary"
                                        />
                                    </Box>
                                )}

                                {formik.touched.attachment && formik.errors.attachment && (
                                    <Typography variant="caption" color="error">
                                        {formik.errors.attachment}
                                    </Typography>
                                )}
                            </Box>
                        </Grid>
                    </Grid>

                }
                dialogFooter={
                    <Button
                        type="submit"
                        variant="contained"
                        color="success"
                        disabled={isSubmitting}
                        endIcon={
                            isSubmitting ? (
                                <CircularProgress size={20} color="inherit" />
                            ) : (
                                <CheckCircle />
                            )
                        }
                    >
                        {isSubmitting ? "Submitting..." : "Submit Member"}
                    </Button>

                }
            />
        </Box>
    );
};

export default CommiteeMemberForm;
