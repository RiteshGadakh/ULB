import { useFormik, FormikProvider } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";

import { TextField, Button, Grid as Grid, FormLabel, Autocomplete, FormControlLabel, Checkbox, Box, Typography, Divider, Card, Table, TableBody, TableRow, TableCell, TableHead, TableContainer, Paper, Stepper, Step, StepLabel, StepButton, Radio, RadioGroup, FormControl } from "@mui/material";
import { ArrowBack, ArrowForward, CheckCircleOutline, DescriptionOutlined, } from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";
import PageContent from "@components/common/page/PageContent";
import PageHead from "@components/common/page/PageHead";

// ========== INTERFACES ==========
export interface MiscChecklistFormValues {
    // Header Info (Mapped from Excel)
    name_of_ulb: string;
    financial_year: string;
    note_sheet_no_date: string;
    prepared_by: string;
    zone_dept: string;
    work_file_no: string;
    purchase_rent_type: string;
    name_of_work: string;
    detail_of_inventories: string;
    demand_raised_by: string;
    total_estimated_amount: number | string;
    sanctioned_by: string;
    sanctioned_amount: number | string;
    mode_of_purchase: string; // CSIDC / Quotation

    // Bill Details
    bill_no_date: string;
    supplier_tin_no: string;
    gross_bill_amount: number | string;
    taxes_adjustments: number | string;
    net_bill_amount: number | string;
    advance_paid: number | string;
    stock_register_updated: string; // Yes / No
    source_of_fund: string;
    previous_payment_comment: string;

    // Verification Checklist (Excel S.No 1-5)
    verification_items: { response: string; remark: string }[];

    // Books of Accounts (Excel Section C)
    books_stock_register: boolean;
    books_cheque_register: boolean;
    books_cash_book: boolean;
    books_work_file: boolean;
    books_grant_register: boolean;
}

// ========== VERIFICATION ITEMS FROM EXCEL ==========
const VERIFICATION_ITEMS = [
    "Whether annual demand of the item is less than Rs 5,000",
    "Whether Industries registered as Small-Scale Industrial Units were given priority as per rules",
    "Whether payment is likely to be made within 20 days of invoice/goods received",
    "Incase of late payment without reason, interest at prevailing bank rate to be paid alongwith payment",
    "Prepare Calculation in Prescribed excel sheet"
];

const STEPS = ["Purchase Details", "Billing & Funds", "Verification Checklist", "Books & Review"];

const MiscellaneousChecklist = () => {
    const dispatch = useDispatch();
    const [activeStep, setActiveStep] = useState(0);

    const formik = useFormik<MiscChecklistFormValues>({
        initialValues: {
            name_of_ulb: "",
            financial_year: "",
            note_sheet_no_date: "",
            prepared_by: "",
            zone_dept: "",
            work_file_no: "",
            purchase_rent_type: "",
            name_of_work: "",
            detail_of_inventories: "",
            demand_raised_by: "",
            total_estimated_amount: "",
            sanctioned_by: "",
            sanctioned_amount: "",
            mode_of_purchase: "Quotation",
            bill_no_date: "",
            supplier_tin_no: "",
            gross_bill_amount: "",
            taxes_adjustments: "",
            net_bill_amount: "",
            advance_paid: "",
            stock_register_updated: "No",
            source_of_fund: "",
            previous_payment_comment: "",
            verification_items: VERIFICATION_ITEMS.map(() => ({ response: "", remark: "" })),
            books_stock_register: false,
            books_cheque_register: false,
            books_cash_book: false,
            books_work_file: false,
            books_grant_register: false,
        },
        onSubmit: async (values) => {
            dispatch(showSnackbar({ type: "success", message: "Miscellaneous Checklist Saved" }));
        },
    });

    const handleNext = () => setActiveStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    const handleBack = () => setActiveStep((prev) => Math.max(prev - 1, 0));

    return (
        <FormikProvider value={formik}>
            <PageContent>
                <PageHead primary="Checklist for Miscellaneous Payment" back={<DescriptionOutlined />} />
                
                <Card sx={{ mx: 2, mb: 2, p: 3, borderRadius: "16px" }}>
                    <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
                        {STEPS.map((label, index) => (
                            <Step key={label}><StepButton onClick={() => setActiveStep(index)}><StepLabel>{label}</StepLabel></StepButton></Step>
                        ))}
                    </Stepper>

                    <Box sx={{ minHeight: "50vh", mb: 4 }}>
                        {/* STEP 1: PURCHASE DETAILS */}
                        {activeStep === 0 && (
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12 }}><Typography variant="h6">General Purchase Information</Typography></Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Name of ULB</FormLabel>
                                    <TextField fullWidth size="small" {...formik.getFieldProps("name_of_ulb")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Zone / Dept</FormLabel>
                                    <TextField fullWidth size="small" {...formik.getFieldProps("zone_dept")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Mode of Purchase</FormLabel>
                                    <RadioGroup row {...formik.getFieldProps("mode_of_purchase")}>
                                        <FormControlLabel value="CSIDC" control={<Radio size="small" />} label="CSIDC" />
                                        <FormControlLabel value="Quotation" control={<Radio size="small" />} label="Quotation" />
                                    </RadioGroup>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>Detail of Inventories</FormLabel>
                                    <TextField fullWidth multiline rows={2} {...formik.getFieldProps("detail_of_inventories")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Demand Raised By</FormLabel>
                                    <TextField fullWidth size="small" {...formik.getFieldProps("demand_raised_by")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Sanctioned Amount</FormLabel>
                                    <TextField type="number" fullWidth size="small" {...formik.getFieldProps("sanctioned_amount")} sx={MasterTextFieldStyles} />
                                </Grid>
                            </Grid>
                        )}

                        {/* STEP 2: BILLING & FUNDS */}
                        {activeStep === 1 && (
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12 }}><Typography variant="h6">Bill Details & Financials</Typography></Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Bill No. & Date</FormLabel>
                                    <TextField fullWidth size="small" {...formik.getFieldProps("bill_no_date")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Supplier & TIN No.</FormLabel>
                                    <TextField fullWidth size="small" {...formik.getFieldProps("supplier_tin_no")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Source of Fund</FormLabel>
                                    <TextField fullWidth size="small" {...formik.getFieldProps("source_of_fund")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Gross Bill Amount</FormLabel>
                                    <TextField type="number" fullWidth size="small" {...formik.getFieldProps("gross_bill_amount")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Taxes/Adjustments</FormLabel>
                                    <TextField type="number" fullWidth size="small" {...formik.getFieldProps("taxes_adjustments")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Net Bill Amount</FormLabel>
                                    <TextField type="number" fullWidth size="small" {...formik.getFieldProps("net_bill_amount")} sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Stock Reg. Updated?</FormLabel>
                                    <Autocomplete options={["Yes", "No"]} value={formik.values.stock_register_updated} 
                                        onChange={(_, v) => formik.setFieldValue("stock_register_updated", v)}
                                        renderInput={(p) => <TextField {...p} size="small" />} />
                                </Grid>
                            </Grid>
                        )}

                        {/* STEP 3: VERIFICATION */}
                        {activeStep === 2 && (
                            <TableContainer component={Paper} variant="outlined">
                                <Table size="small">
                                    <TableHead sx={{ bgcolor: "#f8fafc" }}>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 700 }}>S.No</TableCell>
                                            <TableCell sx={{ fontWeight: 700 }}>Particulars</TableCell>
                                            <TableCell sx={{ fontWeight: 700 }}>Response</TableCell>
                                            <TableCell sx={{ fontWeight: 700 }}>Remark</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {VERIFICATION_ITEMS.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell>{index + 1}</TableCell>
                                                <TableCell sx={{ fontSize: "0.85rem" }}>{item}</TableCell>
                                                <TableCell>
                                                    <Autocomplete options={["Yes", "No", "N/A"]}
                                                        value={formik.values.verification_items[index].response}
                                                        onChange={(_, v) => formik.setFieldValue(`verification_items[${index}].response`, v)}
                                                        renderInput={(p) => <TextField {...p} size="small" sx={{ width: 120 }} />} />
                                                </TableCell>
                                                <TableCell><TextField fullWidth size="small" {...formik.getFieldProps(`verification_items[${index}].remark`)} /></TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        )}

                        {/* STEP 4: BOOKS & REVIEW */}
                        {activeStep === 3 && (
                            <Grid container spacing={3}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Paper variant="outlined" sx={{ p: 2 }}>
                                        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 700 }}>Books of Accounts to be Updated</Typography>
                                        <FormControlLabel control={<Checkbox checked={formik.values.books_stock_register} onChange={(e) => formik.setFieldValue("books_stock_register", e.target.checked)} />} label="Stock Register" />
                                        <FormControlLabel control={<Checkbox checked={formik.values.books_cash_book} onChange={(e) => formik.setFieldValue("books_cash_book", e.target.checked)} />} label="Cash Book" />
                                        <FormControlLabel control={<Checkbox checked={formik.values.books_grant_register} onChange={(e) => formik.setFieldValue("books_grant_register", e.target.checked)} />} label="Grant Register" />
                                    </Paper>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>Comment on Previous Payment</FormLabel>
                                    <TextField multiline rows={4} fullWidth {...formik.getFieldProps("previous_payment_comment")} sx={MasterTextFieldStyles} />
                                </Grid>
                            </Grid>
                        )}
                    </Box>

                    <Box sx={{ display: "flex", justifyContent: "space-between", pt: 2, borderTop: "1px solid #e2e8f0" }}>
                        <Button variant="outlined" startIcon={<ArrowBack />} onClick={handleBack} disabled={activeStep === 0}>Back</Button>
                        {activeStep < STEPS.length - 1 ? (
                            <Button variant="contained" endIcon={<ArrowForward />} onClick={handleNext} sx={{ backgroundColor: "#4F46E5" }}>Next</Button>
                        ) : (
                            <Button variant="contained" startIcon={<CheckCircleOutline />} onClick={() => formik.handleSubmit()} sx={{ backgroundColor: "#10b981" }}>Submit Final Checklist</Button>
                        )}
                    </Box>
                </Card>
            </PageContent>
        </FormikProvider>
    );
};

export default MiscellaneousChecklist;