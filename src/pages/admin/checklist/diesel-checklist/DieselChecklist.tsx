import React, { useState } from "react";
import { useFormik, FormikProvider, FieldArray } from "formik";
import * as Yup from "yup";

import { 
    TextField, Button, FormLabel, Autocomplete, FormControlLabel, 
    Checkbox, Box, Typography, Divider, Card, Table, 
    TableBody, TableRow, TableCell, TableHead, TableContainer, 
    Paper, Stepper, Step, StepLabel, StepButton, IconButton,Grid
} from "@mui/material";

import { 
    Add, RemoveCircleOutline, ArrowBack, ArrowForward, 
    CheckCircleOutline, LocalGasStationOutlined 
} from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";
import PageContent from "@components/common/page/PageContent";
import PageHead from "@components/common/page/PageHead";

// ========== INTERFACES ==========
export interface FuelChecklistFormValues {
    // Header Info
    name_of_ulb: string;
    financial_year: string;
    note_sheet_info: string;
    zone_dept: string;
    log_book_no: string;
    signed_by_name: string;
    signed_by_desig: string;
    source_of_fund: string;
    
    // Fuel Stats
    qty_petrol: string;
    qty_diesel: string;
    qty_kerosene: string;
    budgeted_amount: number | string;
    remaining_budget: number | string;

    // Vehicle Detail Table (From Sheet1)
    vehicle_details: {
        reg_no: string;
        run_km: string;
        mileage_rule: string;
        mileage_actual: string;
        fuel_used: string;
        amount: string;
    }[];

    // Verification Items
    verification_items: { response: string; remark: string }[];

    // Financials
    gross_approved_amount: number | string;
    gst_cst_lst: number | string;
    adjustment_last_bill: number | string;
    net_eligible_amount: number | string;

    // Books
    books_log_book_reg: boolean;
    books_cash_book: boolean;
    books_budget_control: boolean;
    books_annexure: boolean;
}

const VERIFICATION_LABELS = [
    "Whether Log Book Signed By Concerned Authority",
    "Whether detailed calculation of Log Book checked with Petrol/Diesel Rate",
    "Whether revised claim is less than actual amount (if mistakes found)",
    "If revised claim is more than actual, has it been returned to authority?",
    "Prepare Calculation in Prescribed excel sheet",
    "Compare gross amount as approved in Voucher from excel sheet",
    "Gross amount approved by Concerned Authority"
];

const STEPS = ["General Details", "Vehicle Usage", "Verification", "Final Payment"];

const DieselChecklist = () => {
    const dispatch = useDispatch();
    const [activeStep, setActiveStep] = useState(0);

    const formik = useFormik<FuelChecklistFormValues>({
        initialValues: {
            name_of_ulb: "",
            financial_year: "",
            note_sheet_info: "",
            zone_dept: "",
            log_book_no: "",
            signed_by_name: "",
            signed_by_desig: "",
            source_of_fund: "Municipal Fund",
            qty_petrol: "",
            qty_diesel: "",
            qty_kerosene: "",
            budgeted_amount: "",
            remaining_budget: "",
            vehicle_details: [{ reg_no: "", run_km: "", mileage_rule: "", mileage_actual: "", fuel_used: "", amount: "" }],
            verification_items: VERIFICATION_LABELS.map(() => ({ response: "", remark: "" })),
            gross_approved_amount: "",
            gst_cst_lst: "",
            adjustment_last_bill: "",
            net_eligible_amount: "",
            books_log_book_reg: false,
            books_cash_book: false,
            books_budget_control: false,
            books_annexure: false,
        },
        onSubmit: async (values) => {
            dispatch(showSnackbar({ type: "success", message: "Fuel Checklist Saved" }));
        },
    });

    const handleNext = () => setActiveStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    const handleBack = () => setActiveStep((prev) => Math.max(prev - 1, 0));

    return (
        <FormikProvider value={formik}>
            <PageContent>
                <PageHead primary="Checklist for Petrol/Diesel/Kerosene Payment" back={<LocalGasStationOutlined />} />

                <Card sx={{ mx: 2, mb: 2, p: 3, borderRadius: "16px" }}>
                    <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
                        {STEPS.map((label, index) => (
                            <Step key={label}><StepButton onClick={() => setActiveStep(index)}><StepLabel>{label}</StepLabel></StepButton></Step>
                        ))}
                    </Stepper>

                    <Box sx={{ minHeight: "50vh", mb: 4 }}>
                        {/* STEP 1: GENERAL DETAILS */}
                        {activeStep === 0 && (
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Name of ULB</FormLabel>
                                    <TextField fullWidth size="small" {...formik.getFieldProps("name_of_ulb")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Log Book No.</FormLabel>
                                    <TextField fullWidth size="small" {...formik.getFieldProps("log_book_no")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Signed By (Name & Desig)</FormLabel>
                                    <Box sx={{ display: 'flex', gap: 1 }}>
                                        <TextField placeholder="Name" fullWidth size="small" {...formik.getFieldProps("signed_by_name")} />
                                        <TextField placeholder="Desig" fullWidth size="small" {...formik.getFieldProps("signed_by_desig")} />
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Qty: Petrol (Ltrs)</FormLabel>
                                    <TextField fullWidth size="small" {...formik.getFieldProps("qty_petrol")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Qty: Diesel (Ltrs)</FormLabel>
                                    <TextField fullWidth size="small" {...formik.getFieldProps("qty_diesel")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Source of Fund</FormLabel>
                                    <TextField fullWidth size="small" {...formik.getFieldProps("source_of_fund")} sx={MasterTextFieldStyles} />
                                </Grid>
                            </Grid>
                        )}

                        {/* STEP 2: VEHICLE USAGE (FROM SHEET 1) */}
                        {activeStep === 1 && (
                            <FieldArray name="vehicle_details" render={arrayHelpers => (
                                <TableContainer component={Paper} variant="outlined">
                                    <Table size="small">
                                        <TableHead sx={{ bgcolor: "#f1f5f9" }}>
                                            <TableRow>
                                                <TableCell>Reg. Number</TableCell>
                                                <TableCell>Run (KM)</TableCell>
                                                <TableCell>Mileage (Rule)</TableCell>
                                                <TableCell>Fuel Used</TableCell>
                                                <TableCell>Amount</TableCell>
                                                <TableCell>Action</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {formik.values.vehicle_details.map((_, index) => (
                                                <TableRow key={index}>
                                                    <TableCell><TextField size="small" {...formik.getFieldProps(`vehicle_details[${index}].reg_no`)} /></TableCell>
                                                    <TableCell><TextField size="small" {...formik.getFieldProps(`vehicle_details[${index}].run_km`)} /></TableCell>
                                                    <TableCell><TextField size="small" {...formik.getFieldProps(`vehicle_details[${index}].mileage_rule`)} /></TableCell>
                                                    <TableCell><TextField size="small" {...formik.getFieldProps(`vehicle_details[${index}].fuel_used`)} /></TableCell>
                                                    <TableCell><TextField size="small" {...formik.getFieldProps(`vehicle_details[${index}].amount`)} /></TableCell>
                                                    <TableCell>
                                                        <IconButton onClick={() => arrayHelpers.remove(index)} color="error"><RemoveCircleOutline /></IconButton>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                            <TableRow><TableCell colSpan={6}><Button startIcon={<Add />} onClick={() => arrayHelpers.push({ reg_no: "", run_km: "", mileage_rule: "", mileage_actual: "", fuel_used: "", amount: "" })}>Add Vehicle Entry</Button></TableCell></TableRow>
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            )} />
                        )}

                        {/* STEP 3: VERIFICATION */}
                        {activeStep === 2 && (
                            <TableContainer component={Paper} variant="outlined">
                                <Table size="small">
                                    <TableHead><TableRow><TableCell>S.No</TableCell><TableCell>Particulars</TableCell><TableCell>Response</TableCell><TableCell>Remark</TableCell></TableRow></TableHead>
                                    <TableBody>
                                        {VERIFICATION_LABELS.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell>{index + 1}</TableCell>
                                                <TableCell sx={{ fontSize: "0.85rem" }}>{item}</TableCell>
                                                <TableCell>
                                                    <Autocomplete options={["Yes", "No", "N/A"]} 
                                                        value={formik.values.verification_items[index].response}
                                                        onChange={(_, v) => formik.setFieldValue(`verification_items[${index}].response`, v)}
                                                        renderInput={(p) => <TextField {...p} size="small" sx={{ width: 100 }} />} />
                                                </TableCell>
                                                <TableCell><TextField fullWidth size="small" {...formik.getFieldProps(`verification_items[${index}].remark`)} /></TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        )}

                        {/* STEP 4: FINAL PAYMENT */}
                        {activeStep === 3 && (
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>Gross Amount (Approved by Auditor)</FormLabel>
                                    <TextField type="number" fullWidth size="small" {...formik.getFieldProps("gross_approved_amount")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>GST / CST / LST</FormLabel>
                                    <TextField type="number" fullWidth size="small" {...formik.getFieldProps("gst_cst_lst")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>Adjustment (Last Bill)</FormLabel>
                                    <TextField type="number" fullWidth size="small" {...formik.getFieldProps("adjustment_last_bill")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Paper sx={{ p: 2, bgcolor: "#fff7ed", border: '1px solid #fdba74' }}>
                                        <Typography variant="subtitle2">Books to Update</Typography>
                                        <FormControlLabel control={<Checkbox checked={formik.values.books_log_book_reg} onChange={(e) => formik.setFieldValue("books_log_book_reg", e.target.checked)} />} label="Log Book Register" />
                                        <FormControlLabel control={<Checkbox checked={formik.values.books_annexure} onChange={(e) => formik.setFieldValue("books_annexure", e.target.checked)} />} label="Annexure" />
                                    </Paper>
                                </Grid>
                                <Grid size={{ xs: 12 }} sx={{ mt: 3 }}>
                                    <Box sx={{ p: 3, bgcolor: "#1e293b", color: "white", borderRadius: 2, textAlign: "center" }}>
                                        <Typography variant="h5">Net Eligible Amount: ₹ {formik.values.net_eligible_amount || 0}</Typography>
                                    </Box>
                                </Grid>
                            </Grid>
                        )}
                    </Box>

                    <Box sx={{ display: "flex", justifyContent: "space-between", pt: 2, borderTop: "1px solid #e2e8f0" }}>
                        <Button variant="outlined" startIcon={<ArrowBack />} onClick={handleBack} disabled={activeStep === 0}>Back</Button>
                        {activeStep < STEPS.length - 1 ? (
                            <Button variant="contained" endIcon={<ArrowForward />} onClick={handleNext} sx={{ backgroundColor: "#4F46E5" }}>Next</Button>
                        ) : (
                            <Button variant="contained" startIcon={<CheckCircleOutline />} onClick={() => formik.handleSubmit()} sx={{ backgroundColor: "#10b981" }}>Submit Fuel Checklist</Button>
                        )}
                    </Box>
                </Card>
            </PageContent>
        </FormikProvider>
    );
};

export default DieselChecklist;