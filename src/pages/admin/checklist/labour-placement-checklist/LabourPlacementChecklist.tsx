import React, { useState } from "react";
import { useFormik, FormikProvider, FieldArray } from "formik";
import * as Yup from "yup";

import { 
    TextField, Button, FormLabel, Autocomplete, FormControlLabel, 
    Checkbox, Box, Typography, Divider, Card, Table, 
    TableBody, TableRow, TableCell, TableHead, TableContainer, 
    Paper, Stepper, Step, StepLabel, StepButton, IconButton,
    Grid
} from "@mui/material";
import { 
    Add, RemoveCircleOutline, ArrowBack, ArrowForward, 
    CheckCircleOutline, DescriptionOutlined 
} from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";
import PageContent from "@components/common/page/PageContent";
import PageHead from "@components/common/page/PageHead";

// ========== INTERFACES ==========
export interface PlacementChecklistFormValues {
    // Header Info
    name_of_ulb: string;
    financial_year: string;
    note_sheet_info: string;
    zone_dept: string;
    service_provider_name: string;
    pan_st_no: string;
    agreement_info: string;
    
    // Personnel Details
    skilled_personnel: number | string;
    unskilled_personnel: number | string;

    // Previous Bill History
    previous_bills: { bill_no: string; note_no: string; bill_amt: string; net_pay: string }[];

    // Bill Components (Financials)
    gross_amount: number | string;
    service_charge: number | string;
    security_deposit: number | string;
    gst_tds: number | string;
    income_tax_tds: number | string;
    epf_contribution: number | string;
    esic_contribution: number | string;
    net_eligible_payment: number | string;

    // Verification Items (1.1 - 2.5)
    verification_items: { response: string; remark: string }[];

    // Books
    books_cash_book: boolean;
    books_employee_register: boolean;
    books_cheque_register: boolean;
}

const VERIFICATION_LABELS = [
    "Whether Bill approved by competent authority?",
    "Whether contractual appointment are made in appropriate manner",
    "Whether proper attendance register maintained (Biometric/Manual)",
    "Whether selection committee is same as prescribed",
    "Whether performance appraisal report is recorded",
    "Whether EMD/Security Deposit is % as per agreement",
    "Whether payment made by contractor to employees within time",
    "Whether all EPF challans presented with bill",
    "Whether all ESI challans presented with bill",
    "Whether contract period is extended (if applicable)"
];

const STEPS = ["Contract Details", "Bill History", "Verification", "Financials"];

const LaboursPlacementChecklist = () => {
    const dispatch = useDispatch();
    const [activeStep, setActiveStep] = useState(0);

    const formik = useFormik<PlacementChecklistFormValues>({
        initialValues: {
            name_of_ulb: "",
            financial_year: "",
            note_sheet_info: "",
            zone_dept: "",
            service_provider_name: "",
            pan_st_no: "",
            agreement_info: "",
            skilled_personnel: "",
            unskilled_personnel: "",
            previous_bills: [{ bill_no: "", note_no: "", bill_amt: "", net_pay: "" }],
            gross_amount: "",
            service_charge: "",
            security_deposit: "",
            gst_tds: "",
            income_tax_tds: "",
            epf_contribution: "",
            esic_contribution: "",
            net_eligible_payment: "",
            verification_items: VERIFICATION_LABELS.map(() => ({ response: "", remark: "" })),
            books_cash_book: false,
            books_employee_register: false,
            books_cheque_register: false,
        },
        onSubmit: async (values) => {
            dispatch(showSnackbar({ type: "success", message: "Placement Checklist Saved" }));
        },
    });

    const handleNext = () => setActiveStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    const handleBack = () => setActiveStep((prev) => Math.max(prev - 1, 0));

    return (
        <FormikProvider value={formik}>
            <PageContent>
                <PageHead primary="Checklist for Payment of Placement Labours" back={<DescriptionOutlined />} />

                <Card sx={{ mx: 2, mb: 2, p: 3, borderRadius: "16px" }}>
                    <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
                        {STEPS.map((label, index) => (
                            <Step key={label}><StepButton onClick={() => setActiveStep(index)}><StepLabel>{label}</StepLabel></StepButton></Step>
                        ))}
                    </Stepper>

                    <Box sx={{ minHeight: "50vh", mb: 4 }}>
                        {/* STEP 1: CONTRACT DETAILS */}
                        {activeStep === 0 && (
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Name of ULB</FormLabel>
                                    <TextField fullWidth size="small" {...formik.getFieldProps("name_of_ulb")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Service Provider Name</FormLabel>
                                    <TextField fullWidth size="small" {...formik.getFieldProps("service_provider_name")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Agreement No. & Date</FormLabel>
                                    <TextField fullWidth size="small" {...formik.getFieldProps("agreement_info")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Skilled Personnel</FormLabel>
                                    <TextField type="number" fullWidth size="small" {...formik.getFieldProps("skilled_personnel")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Unskilled Personnel</FormLabel>
                                    <TextField type="number" fullWidth size="small" {...formik.getFieldProps("unskilled_personnel")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>PAN / ST NO.</FormLabel>
                                    <TextField fullWidth size="small" {...formik.getFieldProps("pan_st_no")} sx={MasterTextFieldStyles} />
                                </Grid>
                            </Grid>
                        )}

                        {/* STEP 2: BILL HISTORY */}
                        {activeStep === 1 && (
                            <FieldArray name="previous_bills" render={arrayHelpers => (
                                <TableContainer component={Paper} variant="outlined">
                                    <Table size="small">
                                        <TableHead><TableRow><TableCell>Bill No</TableCell><TableCell>Note Sheet No</TableCell><TableCell>Bill Amt</TableCell><TableCell>Net Payment</TableCell><TableCell>Action</TableCell></TableRow></TableHead>
                                        <TableBody>
                                            {formik.values.previous_bills.map((_, index) => (
                                                <TableRow key={index}>
                                                    <TableCell><TextField size="small" {...formik.getFieldProps(`previous_bills[${index}].bill_no`)} /></TableCell>
                                                    <TableCell><TextField size="small" {...formik.getFieldProps(`previous_bills[${index}].note_no`)} /></TableCell>
                                                    <TableCell><TextField size="small" {...formik.getFieldProps(`previous_bills[${index}].bill_amt`)} /></TableCell>
                                                    <TableCell><TextField size="small" {...formik.getFieldProps(`previous_bills[${index}].net_pay`)} /></TableCell>
                                                    <TableCell>
                                                        <IconButton onClick={() => arrayHelpers.remove(index)} color="error"><RemoveCircleOutline /></IconButton>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                            <TableRow><TableCell colSpan={5}><Button startIcon={<Add />} onClick={() => arrayHelpers.push({ bill_no: "", note_no: "", bill_amt: "", net_pay: "" })}>Add Row</Button></TableCell></TableRow>
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            )} />
                        )}

                        {/* STEP 3: VERIFICATION */}
                        {activeStep === 2 && (
                            <TableContainer component={Paper} variant="outlined">
                                <Table size="small">
                                    <TableHead sx={{ bgcolor: "#f8fafc" }}><TableRow><TableCell>S.No</TableCell><TableCell>Particulars</TableCell><TableCell>Response</TableCell><TableCell>Remark</TableCell></TableRow></TableHead>
                                    <TableBody>
                                        {VERIFICATION_LABELS.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell>{index + 1.1}</TableCell>
                                                <TableCell sx={{ fontSize: "0.8rem" }}>{item}</TableCell>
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

                        {/* STEP 4: FINANCIALS */}
                        {activeStep === 3 && (
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Gross Amount (Incl. Taxes)</FormLabel>
                                    <TextField type="number" fullWidth size="small" {...formik.getFieldProps("gross_amount")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Service Charge (+)</FormLabel>
                                    <TextField type="number" fullWidth size="small" {...formik.getFieldProps("service_charge")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Security Deposit (-)</FormLabel>
                                    <TextField type="number" fullWidth size="small" {...formik.getFieldProps("security_deposit")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>EPF Contribution</FormLabel>
                                    <TextField type="number" fullWidth size="small" {...formik.getFieldProps("epf_contribution")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>ESI Contribution</FormLabel>
                                    <TextField type="number" fullWidth size="small" {...formik.getFieldProps("esic_contribution")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>GST (TDS)</FormLabel>
                                    <TextField type="number" fullWidth size="small" {...formik.getFieldProps("gst_tds")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Income Tax (TDS)</FormLabel>
                                    <TextField type="number" fullWidth size="small" {...formik.getFieldProps("income_tax_tds")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12 }} sx={{ mt: 2 }}>
                                    <Paper sx={{ p: 2, bgcolor: "#f0fdf4", textAlign: "center" }}>
                                        <Typography variant="h6">Net Amount Eligible: {formik.values.net_eligible_payment || 0}</Typography>
                                    </Paper>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="subtitle2" sx={{ mb: 1 }}>Books Updated</Typography>
                                    <FormControlLabel control={<Checkbox checked={formik.values.books_employee_register} onChange={(e) => formik.setFieldValue("books_employee_register", e.target.checked)} />} label="Employee Register" />
                                    <FormControlLabel control={<Checkbox checked={formik.values.books_cash_book} onChange={(e) => formik.setFieldValue("books_cash_book", e.target.checked)} />} label="Cash Book" />
                                </Grid>
                            </Grid>
                        )}
                    </Box>

                    <Box sx={{ display: "flex", justifyContent: "space-between", pt: 2, borderTop: "1px solid #e2e8f0" }}>
                        <Button variant="outlined" startIcon={<ArrowBack />} onClick={handleBack} disabled={activeStep === 0}>Back</Button>
                        {activeStep < STEPS.length - 1 ? (
                            <Button variant="contained" endIcon={<ArrowForward />} onClick={handleNext} sx={{ backgroundColor: "#4F46E5" }}>Next</Button>
                        ) : (
                            <Button variant="contained" startIcon={<CheckCircleOutline />} onClick={() => formik.handleSubmit()} sx={{ backgroundColor: "#10b981" }}>Submit Checklist</Button>
                        )}
                    </Box>
                </Card>
            </PageContent>
        </FormikProvider>
    );
};

export default LaboursPlacementChecklist;