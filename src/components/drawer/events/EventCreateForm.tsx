import React, { useEffect, useState } from "react";
import {
    Box,
    Button,
    CardContent,
    Divider,
    FormHelperText,
    FormLabel,
    Grid,
    IconButton,
    Stack,
    TextField,
    Tooltip,
    Typography,
    useTheme,
} from "@mui/material";
import { Add, DateRange, LocationOn, PeopleOutline, RemoveCircleOutline } from "@mui/icons-material";
import { useFormik, FormikProvider, FieldArray, FormikErrors } from "formik";
import * as Yup from "yup";
import GlobalDrawerContent from "../GlobalDrawerContent";
import dayjs, { Dayjs } from "dayjs";
import { DatePicker, TimePicker } from "@mui/x-date-pickers";
import { StyledCard, StyledCardHeader } from "@components/common/CommonComponents";
import { StoreEventService } from "@utils/services/events.service";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { useDispatch, useSelector } from "react-redux";
import { closeDrawer } from "@redux/reducer/drawerSlice";
import { RootState } from "@redux/store";
import { resetProjectLocation, setProjectLocation } from "@redux/reducer/locationSlice";
import { openDialog } from "@redux/reducer/dialogSlice";
import useResponsive from "@hooks/useResponsive";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { EventData, EventDetails } from "@utils/dto/module/event.type";

interface Guest {
    guest_name: string;
    guest_details: string;
}

interface EventFormValues {
    event_name: string;
    event_description: string;
    event_date: string;
    event_time: string;
    venue: string;
    latitude: string;
    longitude: string;
    status: string;
    banner_photo: File | null;
    guests: Guest[];
}

// ✅ Yup validation schema
const EventValidationSchema = Yup.object({
    event_name: Yup.string()
        .required("Event name is required")
        .max(100, "Event name cannot exceed 100 characters"),
    event_description: Yup.string()
        .required("Please enter a description")
        .max(500, "Description too long"),
    event_date: Yup.string().required("Event date is required"),
    event_time: Yup.string().required("Event time is required"),
    venue: Yup.string().required("Venue is required"),
    latitude: Yup.string().required("Location is required"),
    longitude: Yup.string().required("Longitude is required"),
    banner_photo: Yup.mixed().required("Please upload a banner photo"),
    guests: Yup.array()
        .of(
            Yup.object({
                guest_name: Yup.string().required("Guest name is required"),
                guest_details: Yup.string().required("Guest details are required"),
            })
        )
        .min(1, "At least one guest is required"),
});

const EventCreateForm: React.FC = () => {
    const theme = useTheme()
    const dispatch = useDispatch()
    const { isMobile } = useResponsive();
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
    const ProjectLocation = useSelector((state: RootState) => state.location);
    const refresh = useSelector((state: RootState) => state.refresh.event);
    const drawerData: EventData = useSelector((state: RootState) => state.drawer.drawerData);

    const formik = useFormik<EventFormValues>({
        initialValues: {
            event_name: drawerData?.event ? drawerData?.event.event_name : '',
            event_description: drawerData?.event ? drawerData?.event?.event_description : '',
            event_date: drawerData?.event ? drawerData?.event.event_date : '',
            event_time: drawerData?.event ? drawerData?.event.event_time : '',
            venue: drawerData?.event ? drawerData?.event.venue : '',
            latitude: drawerData?.event ? drawerData?.event.latitude : '',
            longitude: drawerData?.event ? drawerData?.event.longitude : '',
            status: "pending",
            banner_photo: null,
            guests: drawerData?.guests?.length > 0 ? drawerData.guests : [{ guest_name: "", guest_details: "" }],
        },
        validationSchema: EventValidationSchema,
        onSubmit: async (values) => {
            setIsSubmitting(true)
            const formData = new FormData();
            for (const [key, val] of Object.entries(values)) {
                if (key === "guests") {
                    for (const [idx, guest] of values.guests.entries()) {
                        formData.append(`guest_name[${idx}]`, guest.guest_name);
                        formData.append(`guest_details[${idx}]`, guest.guest_details);
                    }
                } else if (key === "banner_photo" && val) {
                    formData.append("banner_photo", val as File);
                } else if (key === "event_date" && val)
                    formData.append("event_date", dayjs(val).format("YYYY-MM-DD"))
                else if (key === "event_time" && val)
                    formData.append("event_time", dayjs(val, "HH:mm").format("hh:mm A"))
                else {
                    formData.append(key, val as string);
                }
            }
            const { code, message } = await StoreEventService(formData);
            if (code === 200) {
                dispatch(showSnackbar({ type: "success", message: message }));
                dispatch(closeDrawer());
                dispatch(setModuleRefresh({ moduleName: 'event', refresh: !refresh }))

            } else {
                dispatch(showSnackbar({ type: "error", message: message }));

            }
            setIsSubmitting(false)
        },
    });

    const { values, errors, touched, handleChange, setFieldValue, handleSubmit } = formik;

    const handleLocation = () => {
        dispatch(resetProjectLocation())
        dispatch(openDialog({ dialogType: 'ActivityLocationPick', size: 'md', payload: '', title: "Select Location" }));
    }

    useEffect(() => {
        setFieldValue("latitude", ProjectLocation.latitude)
        setFieldValue("longitude", ProjectLocation.longitude)
    }, [ProjectLocation.address, ProjectLocation.latitude, ProjectLocation.longitude])

    useEffect(() => {
        if (drawerData?.event?.id){
            dispatch(setProjectLocation({ latitude: drawerData.event.latitude, longitude: drawerData.event.longitude, address: drawerData.event.venue, }));
        }
    }, [drawerData?.event?.id])
     

    return (
        <GlobalDrawerContent
            drawerBody={
                <FormikProvider value={formik}>
                    <form onSubmit={handleSubmit}>
                        <Box px={1.5}>

                            <StyledCard sx={{ mb: 2 }}>
                                <StyledCardHeader avatar={<DateRange />} title="Event Details" />
                                <Divider sx={{ borderColor: theme.palette.divider }} />
                                <CardContent sx={{ p: 2 }}>
                                    <Grid container spacing={2}>
                                        <Grid size={{ xs: 12 }}>
                                            <FormLabel>Event Name : <span style={{ color: 'red' }}>*</span></FormLabel>
                                            <TextField
                                                fullWidth
                                                size="small"
                                                placeholder="Enter event name"
                                                name="event_name"
                                                value={values.event_name}
                                                onChange={handleChange}
                                                error={touched.event_name && Boolean(errors.event_name)}
                                                helperText={touched.event_name && errors.event_name}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12 }}>
                                            <FormLabel>Event Description : <span style={{ color: 'red' }}>*</span></FormLabel>
                                            <TextField
                                                fullWidth
                                                multiline
                                                minRows={3}
                                                size="small"
                                                placeholder="Enter event description"
                                                name="event_description"
                                                value={values.event_description}
                                                onChange={handleChange}
                                                error={
                                                    touched.event_description &&
                                                    Boolean(errors.event_description)
                                                }
                                                helperText={
                                                    touched.event_description && errors.event_description
                                                }
                                            />
                                        </Grid>

                                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                            <FormLabel>
                                                Upload Banner Photo : <span style={{ color: "red" }}>*</span>
                                            </FormLabel>
                                            <Button
                                                variant="outlined"
                                                component="label"
                                                fullWidth
                                                sx={{
                                                    justifyContent: "space-between",
                                                    textTransform: "none",
                                                    py: 1
                                                }}
                                            >
                                                <Tooltip arrow title={values.banner_photo?.name || ""}>
                                                    <span
                                                        style={{
                                                            display: "inline-block",
                                                            maxWidth: "90%",
                                                            overflow: "hidden",
                                                            textOverflow: "ellipsis",
                                                            whiteSpace: "nowrap",
                                                            verticalAlign: "middle",
                                                        }}
                                                    >
                                                        {values.banner_photo ? values.banner_photo.name : "Upload Image"}
                                                    </span>
                                                </Tooltip>

                                                <input
                                                    hidden
                                                    accept="image/*"
                                                    type="file"
                                                    onChange={(e) =>
                                                        setFieldValue("banner_photo", e.currentTarget.files?.[0] || null)
                                                    }
                                                />
                                            </Button>

                                            {touched.banner_photo && errors.banner_photo && (
                                                <FormHelperText error>{errors.banner_photo}</FormHelperText>
                                            )}
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                            <FormLabel>Event Date : <span style={{ color: 'red' }}>*</span></FormLabel>
                                            <DatePicker
                                                value={values.event_date ? dayjs(values.event_date) : null}
                                                format="DD/MM/YYYY"
                                                onChange={(date) => { setFieldValue("event_date", date) }}
                                                slotProps={{
                                                    textField: {
                                                        fullWidth: true,
                                                        variant: "outlined",
                                                        size: "small",
                                                        error:
                                                            touched.event_date && Boolean(errors.event_date),
                                                        helperText: touched.event_date && errors.event_date,
                                                    },
                                                }}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                            <FormLabel>Event Time : <span style={{ color: 'red' }}>*</span></FormLabel>
                                            <TimePicker
                                                value={values.event_time ? dayjs(values.event_time, "HH:mm") : null}
                                                onChange={(newValue: Dayjs | null) => {
                                                    setFieldValue("event_time", newValue ? newValue.format("HH:mm") : "");
                                                }}
                                                slotProps={{
                                                    textField: {
                                                        fullWidth: true,
                                                        size: "small",
                                                        placeholder: 'Select Event Time',
                                                        error: touched.event_time && Boolean(errors.event_time),
                                                        helperText: touched.event_time && errors.event_time,
                                                    },
                                                }}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12 }}>
                                            <FormLabel>Event Venue : <span style={{ color: 'red' }}>*</span></FormLabel>
                                            <TextField
                                                fullWidth
                                                size="small"
                                                placeholder="Enter venue"
                                                name="venue"
                                                value={values.venue}
                                                onChange={handleChange}
                                                error={touched.venue && Boolean(errors.venue)}
                                                helperText={touched.venue && errors.venue}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12 }}>
                                            <FormLabel>Location Details : <span style={{ color: 'red' }}>*</span></FormLabel>

                                            <Box display={"flex"} alignItems={"center"} justifyContent={"flex-start"} gap={1} flexDirection={isMobile ? "column" : 'row'}>
                                                <Button variant="outlined" size="medium" sx={{ p: 1, borderRadius: 3 }} startIcon={<LocationOn />} onClick={() => handleLocation()} >
                                                    Get Location
                                                </Button>
                                                {ProjectLocation?.address ? (
                                                    <Tooltip title={ProjectLocation.address} arrow>
                                                        <Typography
                                                            variant="body2"
                                                            sx={{
                                                                p: 1,
                                                                border: '1px solid #ccc',
                                                                borderRadius: 1,
                                                                backgroundColor: '#f9f9f9',
                                                                boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.1)',
                                                                overflow: 'hidden',
                                                                textOverflow: 'ellipsis',
                                                            }}
                                                        >
                                                            <strong>Address:</strong> {ProjectLocation.address}
                                                        </Typography>
                                                    </Tooltip>
                                                ) : (
                                                    <Typography
                                                        variant="body2"
                                                        color="error"
                                                        sx={{
                                                            p: 1,
                                                            border: '1px dashed red',
                                                            borderRadius: 1,
                                                            backgroundColor: '#fff0f0',
                                                        }}
                                                    >
                                                        ⚠️ Please select a location
                                                    </Typography>
                                                )}
                                            </Box>
                                            {touched.latitude && errors.latitude && (
                                                <FormHelperText error>{errors.latitude}</FormHelperText>
                                            )}
                                        </Grid>
                                    </Grid>
                                </CardContent>
                            </StyledCard>

                            <FieldArray name="guests">
                                {({ push, remove }) => (
                                    <StyledCard >
                                        <StyledCardHeader avatar={<PeopleOutline />} action={<Button
                                            variant="outlined"
                                            size="small"
                                            sx={{ mr: 2 }}
                                            disabled={formik.values.guests.length === 8}
                                            startIcon={<Add />}
                                            onClick={() => push({ guest_name: "", guest_details: "" })}
                                        >
                                            Add Guest
                                        </Button>} title="Guests Details" />
                                        <Divider sx={{ borderColor: theme.palette.divider }} />
                                        <CardContent sx={{ p: 2 }}>
                                            <Grid container spacing={2}>
                                                <Grid size={{ xs: 12 }}>
                                                    {values.guests.map((guest, index) => {
                                                        const guestError =
                                                            (Array.isArray(errors.guests) ? errors.guests[index] : undefined) as
                                                            | FormikErrors<Guest>
                                                            | undefined;

                                                        const guestTouched =
                                                            (Array.isArray(touched.guests)
                                                                ? touched.guests[index]
                                                                : undefined) as
                                                            | { guest_name?: boolean; guest_details?: boolean }
                                                            | undefined;

                                                        return (<>
                                                            <Stack direction="row" spacing={2} alignItems="center" key={index + ''} >
                                                                <Box>
                                                                    <FormLabel>Guest {index + 1} Name : <span style={{ color: 'red' }}>*</span></FormLabel>
                                                                    <TextField
                                                                        fullWidth
                                                                        size="small"
                                                                        placeholder="Enter Guest Name"
                                                                        name={`guests[${index}].guest_name`}
                                                                        value={guest.guest_name}
                                                                        onChange={handleChange}
                                                                        error={Boolean(
                                                                            guestTouched?.guest_name && guestError?.guest_name
                                                                        )}
                                                                        helperText={
                                                                            guestTouched?.guest_name && guestError?.guest_name
                                                                                ? guestError.guest_name
                                                                                : ""
                                                                        }
                                                                    />
                                                                </Box>
                                                                <Box>
                                                                    <FormLabel>Guest Details : <span style={{ color: 'red' }}>*</span></FormLabel>
                                                                    <TextField
                                                                        fullWidth
                                                                        size="small"
                                                                        placeholder="Enter Guest Details"
                                                                        name={`guests[${index}].guest_details`}
                                                                        value={guest.guest_details}
                                                                        onChange={handleChange}
                                                                        error={Boolean(
                                                                            guestTouched?.guest_details && guestError?.guest_details
                                                                        )}
                                                                        helperText={
                                                                            guestTouched?.guest_details && guestError?.guest_details
                                                                                ? guestError.guest_details
                                                                                : ""
                                                                        }
                                                                    />
                                                                </Box>
                                                                <Box>
                                                                    <IconButton
                                                                        sx={{ mt: 2 }}
                                                                        color="error"
                                                                        onClick={() => remove(index)}
                                                                        disabled={values.guests.length === 1}
                                                                    >
                                                                        <RemoveCircleOutline fontSize="small" />
                                                                    </IconButton>
                                                                </Box>
                                                            </Stack>
                                                            <Divider sx={{ my: 1 }} />
                                                        </>);
                                                    })}
                                                </Grid>
                                            </Grid>
                                            {/* </Grid> */}
                                        </CardContent>
                                    </StyledCard>
                                )}
                            </FieldArray>
                        </Box>
                    </form>
                </FormikProvider>
            }
            drawerFooter={
                <Button disabled={isSubmitting} variant="contained" onClick={() => formik.submitForm()}>
                    {isSubmitting ? 'Submiting...' : 'Submit Event'}
                </Button>
            }
        />
    );
};

export default EventCreateForm;
