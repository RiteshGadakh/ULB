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
    MenuItem,
    TableCell,
    IconButton,
    Chip,
    TableRow,
    Divider,
    CardContent,
    TableContainer,
    Table,
    TableHead,
    TableBody,
    Box,
    Typography
} from "@mui/material";
import { Add, Delete, Save } from "@mui/icons-material";

import GlobalDialogContent from "../../GlobalDialogContent";
import { RootState } from "@redux/store";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { closeDialog } from "@redux/reducer/dialogSlice";
import { WaterTankCreateService, WaterTankUpdateService } from "@utils/services/master.service";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { useMemo } from "react";
import { StyledCard, StyledCardHeader } from "@components/common/CommonComponents";
interface RepairDate {
    repair_date: string;
}
interface TankMasterFormValues {
    tank_name: string;
    tank_code: string;
    capacity: string | number;
    status: string;

    tank_number: string;
    cleaning_date: string;
    construction_date: string;
    ward_number: string;
    manufacturer: string;

    repair_dates: RepairDate[];
}

const CreateWaterTankMaster = () => {
    const dispatch = useDispatch();
    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);

    const isUpdate = !!dialogPayload?.id;

    const formik = useFormik<TankMasterFormValues>({
        enableReinitialize: true,
        initialValues: {
            tank_name: dialogPayload?.tank_name || "",
            tank_code: dialogPayload?.tank_code || "",
            capacity: dialogPayload?.capacity || "",
            status: dialogPayload?.status || "Active",

            tank_number: dialogPayload?.tank_number || "",
            cleaning_date: dialogPayload?.cleaning_date || "",
            construction_date: dialogPayload?.construction_date || "",
            ward_number: dialogPayload?.ward_number || "",
            manufacturer: dialogPayload?.manufacturer || "",

            repair_dates: dialogPayload?.repair_dates?.length
                ? dialogPayload.repair_dates
                : [
                    {
                        repair_date: "",
                    },
                ],
        },
        validationSchema: Yup.object({
            tank_name: Yup.string().required("Tank Name is required"),
            tank_code: Yup.string().required("Tank Code is required"),
            tank_number: Yup.string().required("Tank Number is required"),
            capacity: Yup.number().required("Capacity is required"),
            cleaning_date: Yup.string().required("Cleaning Date is required"),
            construction_date: Yup.string().required("Construction Date is required"),
            ward_number: Yup.string().required("Ward Number is required"),
            manufacturer: Yup.string().required("Manufacturer is required"),
        }),
        onSubmit: async (values) => {
            const payload = {
                ...(dialogPayload?.id && { id: dialogPayload.id }),

                tank_name: values.tank_name,
                tank_code: values.tank_code,
                capacity: Number(values.capacity),
                status: values.status,

                tank_number: values.tank_number,
                cleaning_date: values.cleaning_date,
                construction_date: values.construction_date,
                ward_number: values.ward_number,
                manufacturer: values.manufacturer,

                repair_dates: values.repair_dates?.map((item: any) => ({
                    repair_date: item.repair_date,
                })),

            };

            let res;
            if (isUpdate) {
                res = await WaterTankUpdateService(payload);
            } else {
                res = await WaterTankCreateService(payload);
            }

            if (res?.code === 200) {
                dispatch(showSnackbar({ type: "success", message: res?.message || "Water Tank saved successfully", }));
                dispatch(setModuleRefresh({ moduleName: "WaterTankRefresh", refresh: true }));
                dispatch(closeDialog());
            } else {
                dispatch(showSnackbar({ type: "error", message: res?.message || "Failed to save Water Tank", }));
            }
        },
    });

    const renderDatePicker = (label: string, field: keyof TankMasterFormValues) => (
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
        const list = formik.values.repair_dates || [];
        formik.setFieldValue("repair_dates", [
            ...list,
            { repair_date: "", },
        ]);
    };

    const handleRemove = (index: number) => {
        const list = [...formik.values.repair_dates];
        list.splice(index, 1);
        formik.setFieldValue("repair_dates", list);
    };

    const reviseRows = useMemo(() => {
        return formik.values.repair_dates?.map((item: any, index: number) => (
            <TableRow key={index} hover>

                {/* Sr No as Chip */}
                <TableCell>
                    <Chip label={index + 1} color="primary" size="small" />
                </TableCell>

                {/* Revise From */}
                <TableCell>
                    <DatePicker
                        value={item.revise_from_date ? dayjs(item.repair_date) : null}
                        onChange={(val) => {
                            const list = [...formik.values.repair_dates];
                            list[index].repair_date = val ? val.format("YYYY-MM-DD") : "";
                            formik.setFieldValue("repair_date", list);
                        }}
                        slotProps={{
                            textField: { fullWidth: true, size: "small" },
                        }}
                    />
                </TableCell>

                {/* Delete Icon */}
                <TableCell align="center">
                    <IconButton color="error" onClick={() => handleRemove(index)} disabled={formik.values?.repair_dates?.length === 1}>
                        <Delete />
                    </IconButton>
                </TableCell>
            </TableRow>
        ));
    }, [formik.values.repair_dates]);


    return (
        <GlobalDialogContent
            dialogBody={
                <Stack spacing={2} sx={{ p: 1 }}>
                    <Grid container spacing={3}>

                        {/* Tank Name */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Tank Name</FormLabel>
                            <TextField
                                placeholder="Enter Tank Name"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("tank_name")}
                                error={formik.touched.tank_name && Boolean(formik.errors.tank_name)}
                                helperText={formik.touched.tank_name && (formik.errors.tank_name as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Tank Code */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Tank Code</FormLabel>
                            <TextField
                                placeholder="Enter Tank Code"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("tank_code")}
                                error={formik.touched.tank_code && Boolean(formik.errors.tank_code)}
                                helperText={formik.touched.tank_code && (formik.errors.tank_code as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Tank Number</FormLabel>
                            <TextField
                                placeholder="Enter Tank Number"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("tank_number")}
                                error={formik.touched.tank_number && Boolean(formik.errors.tank_number)}
                                helperText={formik.touched.tank_number && (formik.errors.tank_number as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Wand Number</FormLabel>
                            <TextField
                                placeholder="Enter Ward Number"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("ward_number")}
                                error={formik.touched.ward_number && Boolean(formik.errors.ward_number)}
                                helperText={formik.touched.ward_number && (formik.errors.ward_number as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Manufacturer Name</FormLabel>
                            <TextField
                                placeholder="Enter Manufacturer Name"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("manufacturer")}
                                error={formik.touched.manufacturer && Boolean(formik.errors.manufacturer)}
                                helperText={formik.touched.manufacturer && (formik.errors.manufacturer as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* Capacity */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Capacity (Liters)</FormLabel>
                            <TextField
                                type="number"
                                placeholder="Enter Capacity"
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("capacity")}
                                error={formik.touched.capacity && Boolean(formik.errors.capacity)}
                                helperText={formik.touched.capacity && (formik.errors.capacity as string)}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {renderDatePicker("Clean Date", "cleaning_date")}
                        {renderDatePicker("Constraction Date", "construction_date")}

                        {isUpdate && (
                            <Grid size={{ xs: 12 }}>
                                <StyledCard>
                                    <StyledCardHeader
                                        title={
                                            <Box display="flex" alignItems="center">
                                                <Typography variant="h6" fontWeight="bold">
                                                    Repair Date Information
                                                </Typography>

                                                <Box ml="auto">
                                                    <Button
                                                        variant="contained"
                                                        startIcon={<Add />}
                                                        onClick={handleAdd}
                                                        disabled={formik.values.repair_dates.length >= 10}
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
                                                        <TableCell>Repair Date</TableCell>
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

                        {/* Status */}
                        {/* <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Status</FormLabel>
                            <TextField
                                select
                                fullWidth
                                size="small"
                                {...formik.getFieldProps("status")}
                                error={formik.touched.status && Boolean(formik.errors.status)}
                                helperText={formik.touched.status && (formik.errors.status as string)}
                                sx={MasterTextFieldStyles}
                            >
                                <MenuItem value="Active">Active</MenuItem>
                                <MenuItem value="Inactive">Inactive</MenuItem>
                            </TextField>
                        </Grid> */}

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
                    {formik.isSubmitting ? "Saving..." : "Save Tank"}
                </Button>
            }
        />
    );
};

export default CreateWaterTankMaster;