import { useFormik, FormikProvider } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";

import {
    TextField, Button, CircularProgress, Grid, FormLabel, Autocomplete,
    FormControlLabel, Checkbox, Box, Typography, Divider, Card,
    Table, TableBody, TableRow, TableCell, TableHead, TableContainer,
    Paper, Stepper, Step, StepLabel, StepButton,
} from "@mui/material";
import {
    Save, ArrowBack, ArrowForward,
    CheckCircleOutline, DescriptionOutlined,
} from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";
import PageContent from "@components/common/page/PageContent";
import PageHead from "@components/common/page/PageHead";

// ========== INTERFACES ==========
export interface FuelEntry {
    sr_no: number;
    vehicle_type: string;
    reg_number: string;
    log_book_no: string;
    purpose_of_vehicle: string;
    department: string;
    vehicle_incharge: string;
    vehicle_run_km: number | string;
    mileage_rule: number | string;
    mileage_actual: number | string;
    fuel_used: number | string;
    rate: number | string;
    amount: number | string;
}

export interface PaymentHead {
    head: string;
    rate: number | string;
    amount: number | string;
    remark: string;
}

export interface VerificationItem {
    response: string;
    remark: string;
}

export interface DieselChecklistFormValues {
    // Basic Details
    name_of_ulb: string;
    month: string;
    financial_year: string;
    note_sheet_no: string;
    note_sheet_date: string;
    prepared_by: string;
    zone_dept: string;
    work_file_no: string;

    // Log Book Details
    log_book_no: string;
    log_book_date: string;
    log_book_amount: number | string;
    log_book_signed_by_name: string;
    log_book_signed_by_desig: string;
    log_book_remark: string;

    // Source of Fund & Budget
    source_of_fund: string;
    total_amount: number | string;
    qty_petrol: number | string;
    qty_diesel: number | string;
    qty_kerosine: number | string;
    qty_other: number | string;
    budgeted_amount: number | string;
    remaining_funds_in_budget: number | string;

    // Verification Checklist
    verification_items: VerificationItem[];

    // Payment Heads
    gross_amount_approved: number | string;
    gst_cst_lst: number | string;
    under_over_payment: number | string;
    net_amount_eligible: number | string;

    // Books of Accounts
    books_cheque_register: boolean;
    books_cash_book: boolean;
    books_grant_register: boolean;
    books_work_file: boolean;
    books_budget_control_register: boolean;
    books_log_book_register: boolean;
    books_annexure: boolean;

    // Documents from Personnel
    docs_invoice: boolean;

    // Bill Tracking
    date_of_bill_received: string;
    date_of_bill_received_from: string;
    date_of_bill_forwarded: string;
    date_of_bill_forwarded_to: string;
    result: string;
    auditor_sign: boolean;
    major_clause_note_sheet: string;
    reason: string;
}

// ========== OPTIONS ==========
const Options = {
    resultOptions: ["Pass", "Return", "Reject"],
    yesNoOptions: ["Yes", "No", "N/A"],
};

// ========== VERIFICATION CHECKLIST ITEMS (from Excel) ==========
const VERIFICATION_ITEMS = [
    { sno: "1", label: "Whether Log Book Signed By Concerned Authority." },
    { sno: "2", label: "Please check detailed calculation of Log Book with Petrol/Diesel Rate" },
    { sno: "3", label: "If mistakes found" },
    { sno: "3.1", label: "1. Whether revised claim is less than actual amount, then proceed with revised value." },
    { sno: "3.2", label: "2. If revised claim is more than actual, return it to concerned Authority." },
    { sno: "4", label: "Prepare Calculation in Prescribed excel sheet" },
    { sno: "5", label: "Compare gross amount as approved in Voucher from excel sheet" },
    { sno: "6", label: "Gross amount approved by Concerned Authority" },
];

// ========== STEPS ==========
const STEPS = [
    "Basic Details",
    "Log Book & Budget",
    "Verification Checklist",
    "Payment Summary",
    "Books & Documents",
    "Bill Tracking",
];

// ========== SECTION HEADER ==========
const SectionHeader = ({ title }: { title: string }) => (
    <Grid size={{ xs: 12 }}>
        <Box sx={{ mb: 1, mt: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e293b", fontSize: "1.05rem" }}>
                {title}
            </Typography>
            <Divider sx={{ mt: 0.5, borderColor: "#e2e8f0" }} />
        </Box>
    </Grid>
);

// ========== MAIN COMPONENT ==========
const DieselChecklist = () => {
    const dispatch = useDispatch();
    const [activeStep, setActiveStep] = useState(0);

    const defaultFuelEntry = (): FuelEntry => ({
        sr_no: 1,
        vehicle_type: "",
        reg_number: "",
        log_book_no: "",
        purpose_of_vehicle: "",
        department: "",
        vehicle_incharge: "",
        vehicle_run_km: "",
        mileage_rule: "",
        mileage_actual: "",
        fuel_used: "",
        rate: "",
        amount: "",
    });

    const formik = useFormik<DieselChecklistFormValues>({
        enableReinitialize: true,
        initialValues: {
            name_of_ulb: "",
            month: "",
            financial_year: "",
            note_sheet_no: "",
            note_sheet_date: "",
            prepared_by: "",
            zone_dept: "",
            work_file_no: "",

            log_book_no: "",
            log_book_date: "",
            log_book_amount: "",
            log_book_signed_by_name: "",
            log_book_signed_by_desig: "",
            log_book_remark: "",

            source_of_fund: "",
            total_amount: "",
            qty_petrol: "",
            qty_diesel: "",
            qty_kerosine: "",
            qty_other: "",
            budgeted_amount: "",
            remaining_funds_in_budget: "",

            // fuel_entries: [defaultFuelEntry()],

            verification_items: VERIFICATION_ITEMS.map(() => ({ response: "", remark: "" })),

            gross_amount_approved: "",
            gst_cst_lst: "",
            under_over_payment: "",
            net_amount_eligible: "",

            books_cheque_register: false,
            books_cash_book: false,
            books_grant_register: false,
            books_work_file: false,
            books_budget_control_register: false,
            books_log_book_register: false,
            books_annexure: false,

            docs_invoice: false,

            date_of_bill_received: "",
            date_of_bill_received_from: "",
            date_of_bill_forwarded: "",
            date_of_bill_forwarded_to: "",
            result: "",
            auditor_sign: false,
            major_clause_note_sheet: "",
            reason: "",
        },
        validationSchema: Yup.object({
            name_of_ulb: Yup.string().required("Name of ULB is required"),
            month: Yup.string().required("Month is required"),
            financial_year: Yup.string().required("Financial Year is required"),
            note_sheet_no: Yup.string().required("Note Sheet No. is required"),
            note_sheet_date: Yup.string().required("Note Sheet Date is required"),
            prepared_by: Yup.string().required("Prepared By is required"),
            zone_dept: Yup.string().required("Zone / Department is required"),
            work_file_no: Yup.string().required("Work File No. is required"),

            log_book_no: Yup.string().required("Log Book No. is required"),
            log_book_date: Yup.string().required("Log Book Date is required"),
            log_book_signed_by_name: Yup.string().required("Signed By Name is required"),
            log_book_signed_by_desig: Yup.string().required("Signed By Designation is required"),

            source_of_fund: Yup.string().required("Source of Fund is required"),
            total_amount: Yup.number().typeError("Must be a number").required("Total Amount is required"),
            budgeted_amount: Yup.number().typeError("Must be a number").required("Budgeted Amount is required"),
            remaining_funds_in_budget: Yup.number().typeError("Must be a number").required("Remaining Funds in Budget is required"),

            fuel_entries: Yup.array().of(
                Yup.object({
                    vehicle_type: Yup.string().required("Vehicle Type is required"),
                    reg_number: Yup.string().required("Reg. Number is required"),
                    log_book_no: Yup.string().required("Log Book No. is required"),
                    department: Yup.string().required("Department is required"),
                    vehicle_incharge: Yup.string().required("Vehicle Incharge is required"),
                    vehicle_run_km: Yup.number().typeError("Must be a number").required("Vehicle Run (Km) is required"),
                    mileage_rule: Yup.number().typeError("Must be a number").required("Mileage (Rule) is required"),
                    mileage_actual: Yup.number().typeError("Must be a number").required("Mileage (Actual) is required"),
                    fuel_used: Yup.number().typeError("Must be a number").required("Fuel Used is required"),
                    rate: Yup.number().typeError("Must be a number").required("Rate is required"),
                    amount: Yup.number().typeError("Must be a number").required("Amount is required"),
                })
            ).min(1, "At least one fuel entry is required"),

            verification_items: Yup.array().of(
                Yup.object({
                    response: Yup.string().required("Response is required"),
                })
            ),

            gross_amount_approved: Yup.number().typeError("Must be a number").required("Gross Amount Approved is required"),
            net_amount_eligible: Yup.number().typeError("Must be a number").required("Net Amount Eligible is required"),

            date_of_bill_received: Yup.string().required("Date of Bill Received is required"),
            date_of_bill_received_from: Yup.string().required("Received From is required"),
            date_of_bill_forwarded: Yup.string().required("Date of Bill Forwarded is required"),
            date_of_bill_forwarded_to: Yup.string().required("Forwarded To is required"),
            result: Yup.string().required("Result is required"),
            reason: Yup.string().required("Reason is required"),
            major_clause_note_sheet: Yup.string().required("Major Clause in Note Sheet is required"),
        }),
        onSubmit: async (values) => {
            try {
                console.log("Form values:", values);
                dispatch(showSnackbar({ type: "success", message: "Diesel/Petrol/Kerosine Checklist saved successfully" }));
            } catch {
                dispatch(showSnackbar({ type: "error", message: "Failed to save checklist" }));
            }
        },
    });

    const handleNext = () => setActiveStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    const handleBack = () => setActiveStep((prev) => Math.max(prev - 1, 0));

    const renderStepContent = (step: number) => {
        switch (step) {
            case 0: return renderBasicDetails();
            case 1: return renderLogBookAndBudget();
            case 2: return renderVerificationChecklist();
            case 3: return renderPaymentSummary();
            case 4: return renderBooksAndDocuments();
            case 5: return renderBillTracking();
            default: return null;
        }
    };

    // ========== STEP 0: BASIC DETAILS ==========
    const renderBasicDetails = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Checklist for Payment of Petrol / Diesel / Kerosine — Basic Details" />

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Name of ULB *</FormLabel>
                <TextField
                    placeholder="Enter ULB Name" fullWidth size="small"
                    {...formik.getFieldProps("name_of_ulb")}
                    error={formik.touched.name_of_ulb && Boolean(formik.errors.name_of_ulb)}
                    helperText={formik.touched.name_of_ulb && formik.errors.name_of_ulb}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Month *</FormLabel>
                <TextField
                    placeholder="e.g., April" fullWidth size="small"
                    {...formik.getFieldProps("month")}
                    error={formik.touched.month && Boolean(formik.errors.month)}
                    helperText={formik.touched.month && formik.errors.month}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Financial Year *</FormLabel>
                <TextField
                    placeholder="2025-26" fullWidth size="small"
                    {...formik.getFieldProps("financial_year")}
                    error={formik.touched.financial_year && Boolean(formik.errors.financial_year)}
                    helperText={formik.touched.financial_year && formik.errors.financial_year}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Prepared By *</FormLabel>
                <TextField
                    placeholder="Enter Name" fullWidth size="small"
                    {...formik.getFieldProps("prepared_by")}
                    error={formik.touched.prepared_by && Boolean(formik.errors.prepared_by)}
                    helperText={formik.touched.prepared_by && formik.errors.prepared_by}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Note Sheet No. *</FormLabel>
                <TextField
                    placeholder="Enter No." fullWidth size="small"
                    {...formik.getFieldProps("note_sheet_no")}
                    error={formik.touched.note_sheet_no && Boolean(formik.errors.note_sheet_no)}
                    helperText={formik.touched.note_sheet_no && formik.errors.note_sheet_no}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Note Sheet Date *</FormLabel>
                <TextField
                    type="date" fullWidth size="small"
                    {...formik.getFieldProps("note_sheet_date")}
                    error={formik.touched.note_sheet_date && Boolean(formik.errors.note_sheet_date)}
                    helperText={formik.touched.note_sheet_date && formik.errors.note_sheet_date}
                    sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Zone / Department *</FormLabel>
                <TextField
                    placeholder="Enter Zone or Dept." fullWidth size="small"
                    {...formik.getFieldProps("zone_dept")}
                    error={formik.touched.zone_dept && Boolean(formik.errors.zone_dept)}
                    helperText={formik.touched.zone_dept && formik.errors.zone_dept}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Work File No. *</FormLabel>
                <TextField
                    placeholder="Enter File No." fullWidth size="small"
                    {...formik.getFieldProps("work_file_no")}
                    error={formik.touched.work_file_no && Boolean(formik.errors.work_file_no)}
                    helperText={formik.touched.work_file_no && formik.errors.work_file_no}
                    sx={MasterTextFieldStyles}
                />
            </Grid>
        </Grid>
    );

    // ========== STEP 1: LOG BOOK & BUDGET ==========
    const renderLogBookAndBudget = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Log Book Details" />

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Log Book No. *</FormLabel>
                <TextField
                    placeholder="Enter Log Book No." fullWidth size="small"
                    {...formik.getFieldProps("log_book_no")}
                    error={formik.touched.log_book_no && Boolean(formik.errors.log_book_no)}
                    helperText={formik.touched.log_book_no && formik.errors.log_book_no}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Date *</FormLabel>
                <TextField
                    type="date" fullWidth size="small"
                    {...formik.getFieldProps("log_book_date")}
                    error={formik.touched.log_book_date && Boolean(formik.errors.log_book_date)}
                    helperText={formik.touched.log_book_date && formik.errors.log_book_date}
                    sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Amount (Rs.)</FormLabel>
                <TextField
                    placeholder="Enter Amount" fullWidth size="small" type="number"
                    {...formik.getFieldProps("log_book_amount")}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Remark</FormLabel>
                <TextField
                    placeholder="Enter Remark" fullWidth size="small"
                    {...formik.getFieldProps("log_book_remark")}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Signed By — Name *</FormLabel>
                <TextField
                    placeholder="Enter Name" fullWidth size="small"
                    {...formik.getFieldProps("log_book_signed_by_name")}
                    error={formik.touched.log_book_signed_by_name && Boolean(formik.errors.log_book_signed_by_name)}
                    helperText={formik.touched.log_book_signed_by_name && formik.errors.log_book_signed_by_name}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Signed By — Designation *</FormLabel>
                <TextField
                    placeholder="Enter Designation" fullWidth size="small"
                    {...formik.getFieldProps("log_book_signed_by_desig")}
                    error={formik.touched.log_book_signed_by_desig && Boolean(formik.errors.log_book_signed_by_desig)}
                    helperText={formik.touched.log_book_signed_by_desig && formik.errors.log_book_signed_by_desig}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <SectionHeader title="Source of Fund & Quantity of Fuel" />

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Source of Fund *</FormLabel>
                <TextField
                    placeholder="e.g., Municipal Fund" fullWidth size="small"
                    {...formik.getFieldProps("source_of_fund")}
                    error={formik.touched.source_of_fund && Boolean(formik.errors.source_of_fund)}
                    helperText={formik.touched.source_of_fund && formik.errors.source_of_fund}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Total Amount (Rs.) *</FormLabel>
                <TextField
                    placeholder="Enter Total Amount" fullWidth size="small" type="number"
                    {...formik.getFieldProps("total_amount")}
                    error={formik.touched.total_amount && Boolean(formik.errors.total_amount)}
                    helperText={formik.touched.total_amount && formik.errors.total_amount}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Qty — Petrol (Ltr)</FormLabel>
                <TextField
                    placeholder="0" fullWidth size="small" type="number"
                    {...formik.getFieldProps("qty_petrol")}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Qty — Diesel (Ltr)</FormLabel>
                <TextField
                    placeholder="0" fullWidth size="small" type="number"
                    {...formik.getFieldProps("qty_diesel")}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Qty — Kerosine (Ltr)</FormLabel>
                <TextField
                    placeholder="0" fullWidth size="small" type="number"
                    {...formik.getFieldProps("qty_kerosine")}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Qty — Other</FormLabel>
                <TextField
                    placeholder="0" fullWidth size="small" type="number"
                    {...formik.getFieldProps("qty_other")}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Budgeted Amount (Rs.) *</FormLabel>
                <TextField
                    placeholder="Enter Budgeted Amount" fullWidth size="small" type="number"
                    {...formik.getFieldProps("budgeted_amount")}
                    error={formik.touched.budgeted_amount && Boolean(formik.errors.budgeted_amount)}
                    helperText={formik.touched.budgeted_amount && formik.errors.budgeted_amount}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Remaining Funds in Budget (Rs.) *</FormLabel>
                <TextField
                    placeholder="Enter Remaining Funds" fullWidth size="small" type="number"
                    {...formik.getFieldProps("remaining_funds_in_budget")}
                    error={formik.touched.remaining_funds_in_budget && Boolean(formik.errors.remaining_funds_in_budget)}
                    helperText={formik.touched.remaining_funds_in_budget && formik.errors.remaining_funds_in_budget}
                    sx={MasterTextFieldStyles}
                />
            </Grid>
        </Grid>
    );


    // ========== STEP 3: VERIFICATION CHECKLIST ==========
    const renderVerificationChecklist = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Verification Checklist" />

            <Grid size={{ xs: 12 }}>
                <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: "12px" }}>
                    <Table size="small">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: "#f1f5f9" }}>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569", width: 60 }}>S.No.</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>Particular</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569", width: 160 }}>Response *</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569", width: 200 }}>Remark</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {VERIFICATION_ITEMS.map((item, index) => (
                                <TableRow key={index} sx={{ backgroundColor: index % 2 === 0 ? "#ffffff" : "#f8fafc" }}>
                                    <TableCell sx={{ color: "#64748b", fontWeight: 600, fontSize: "0.85rem" }}>{item.sno}</TableCell>
                                    <TableCell>
                                        <Typography variant="body2" sx={{ color: "#334155", fontSize: "0.85rem" }}>
                                            {item.label}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Autocomplete
                                            options={Options.yesNoOptions}
                                            value={formik.values.verification_items[index]?.response || ""}
                                            onChange={(_, val) =>
                                                formik.setFieldValue(`verification_items[${index}].response`, val || "")
                                            }
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params} placeholder="Select" size="small"
                                                    error={
                                                        (formik.touched.verification_items as any)?.[index]?.response &&
                                                        Boolean((formik.errors.verification_items as any)?.[index]?.response)
                                                    }
                                                    helperText={
                                                        (formik.touched.verification_items as any)?.[index]?.response &&
                                                        (formik.errors.verification_items as any)?.[index]?.response
                                                    }
                                                    sx={MasterTextFieldStyles}
                                                />
                                            )}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <TextField
                                            placeholder="Enter Remark" size="small" fullWidth
                                            {...formik.getFieldProps(`verification_items[${index}].remark`)}
                                            sx={MasterTextFieldStyles}
                                        />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Grid>
        </Grid>
    );

    // ========== STEP 4: PAYMENT SUMMARY ==========
    const renderPaymentSummary = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Payment Summary" />

            <Grid size={{ xs: 12 }}>
                <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: "12px" }}>
                    <Table size="small">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: "#f1f5f9" }}>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>Head</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569", width: 180 }}>Amount (Rs.)</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569", width: 200 }}>Remark</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {[
                                { label: "Gross Amount as Approved by Auditor / Accounts Officer", field: "gross_amount_approved", required: true },
                                { label: "GST / CST / LST", field: "gst_cst_lst", required: false },
                                { label: "Under / Over Payment in Last Bill", field: "under_over_payment", required: false },
                                { label: "Net Amount Eligible for Payment", field: "net_amount_eligible", required: true , fontWeight: "bold" },
                            ].map((row) => (
                                <TableRow key={row.field}>
                                    <TableCell>
                                        <Typography variant="body2" sx={{ color: "#334155", fontSize: "0.85rem" }}>
                                            {row.label} {row.required && "*"}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <TextField
                                            placeholder="0.00" size="small" fullWidth type="number"
                                            {...formik.getFieldProps(row.field)}
                                            error={row.required && (formik.touched as any)[row.field] && Boolean((formik.errors as any)[row.field])}
                                            helperText={row.required && (formik.touched as any)[row.field] && (formik.errors as any)[row.field]}
                                            sx={MasterTextFieldStyles}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <TextField placeholder="Remark" size="small" fullWidth sx={MasterTextFieldStyles} />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Grid>
        </Grid>
    );

    // ========== STEP 5: BOOKS & DOCUMENTS ==========
    const renderBooksAndDocuments = () => (
        <Grid container spacing={2}>
            <SectionHeader title="C. Books of Accounts to be Updated" />

            <Grid size={{ xs: 12 }}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: "12px" }}>
                    <Grid container spacing={1}>
                        {[
                            { field: "books_cheque_register", label: "1. Cheque Issue Register" },
                            { field: "books_cash_book", label: "2. Cash Book" },
                            { field: "books_grant_register", label: "3. Grant Register" },
                            { field: "books_work_file", label: "4. Work File" },
                            { field: "books_budget_control_register", label: "5. Budget Control Register" },
                            { field: "books_log_book_register", label: "6. Log Book Register" },
                            { field: "books_annexure", label: "7. Annexure" },
                        ].map((item) => (
                            <Grid size={{ xs: 12, md: 6 }} key={item.field}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={(formik.values as any)[item.field]}
                                            onChange={(e) => formik.setFieldValue(item.field, e.target.checked)}
                                            sx={{ "&.Mui-checked": { color: "#4F46E5" } }}
                                        />
                                    }
                                    label={
                                        <Typography variant="body2" sx={{ color: "#334155" }}>
                                            {item.label}
                                        </Typography>
                                    }
                                />
                            </Grid>
                        ))}
                    </Grid>
                </Paper>
            </Grid>

            <SectionHeader title="D. Documents to be Collected from Personnel" />

            <Grid size={{ xs: 12 }}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: "12px" }}>
                    <Grid container spacing={1}>
                        {[
                            { field: "docs_invoice", label: "1. Invoice" },
                        ].map((item) => (
                            <Grid size={{ xs: 12, md: 6 }} key={item.field}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={(formik.values as any)[item.field]}
                                            onChange={(e) => formik.setFieldValue(item.field, e.target.checked)}
                                            sx={{ "&.Mui-checked": { color: "#4F46E5" } }}
                                        />
                                    }
                                    label={
                                        <Typography variant="body2" sx={{ color: "#334155" }}>
                                            {item.label}
                                        </Typography>
                                    }
                                />
                            </Grid>
                        ))}
                    </Grid>
                </Paper>
            </Grid>
        </Grid>
    );

    // ========== STEP 6: BILL TRACKING ==========
    const renderBillTracking = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Bill Tracking & Auditor Details" />

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Date of Bill Received *</FormLabel>
                <TextField
                    type="date" fullWidth size="small"
                    {...formik.getFieldProps("date_of_bill_received")}
                    error={formik.touched.date_of_bill_received && Boolean(formik.errors.date_of_bill_received)}
                    helperText={formik.touched.date_of_bill_received && formik.errors.date_of_bill_received}
                    sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Received From *</FormLabel>
                <TextField
                    placeholder="Name / Department" fullWidth size="small"
                    {...formik.getFieldProps("date_of_bill_received_from")}
                    error={formik.touched.date_of_bill_received_from && Boolean(formik.errors.date_of_bill_received_from)}
                    helperText={formik.touched.date_of_bill_received_from && formik.errors.date_of_bill_received_from}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Date of Bill Forwarded *</FormLabel>
                <TextField
                    type="date" fullWidth size="small"
                    {...formik.getFieldProps("date_of_bill_forwarded")}
                    error={formik.touched.date_of_bill_forwarded && Boolean(formik.errors.date_of_bill_forwarded)}
                    helperText={formik.touched.date_of_bill_forwarded && formik.errors.date_of_bill_forwarded}
                    sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Forwarded To *</FormLabel>
                <TextField
                    placeholder="Name / Department" fullWidth size="small"
                    {...formik.getFieldProps("date_of_bill_forwarded_to")}
                    error={formik.touched.date_of_bill_forwarded_to && Boolean(formik.errors.date_of_bill_forwarded_to)}
                    helperText={formik.touched.date_of_bill_forwarded_to && formik.errors.date_of_bill_forwarded_to}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Result *</FormLabel>
                <Autocomplete
                    options={Options.resultOptions}
                    value={formik.values.result || ""}
                    onChange={(_, val) => formik.setFieldValue("result", val || "")}
                    renderInput={(params) => (
                        <TextField
                            {...params} placeholder="Pass / Return / Reject" size="small"
                            error={formik.touched.result && Boolean(formik.errors.result)}
                            helperText={formik.touched.result && formik.errors.result}
                            sx={MasterTextFieldStyles}
                        />
                    )}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Reason *</FormLabel>
                <TextField
                    placeholder="Enter Reason" fullWidth size="small"
                    {...formik.getFieldProps("reason")}
                    error={formik.touched.reason && Boolean(formik.errors.reason)}
                    helperText={formik.touched.reason && formik.errors.reason}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Major Clause in Note Sheet *</FormLabel>
                <TextField
                    placeholder="Enter Clause" fullWidth size="small"
                    {...formik.getFieldProps("major_clause_note_sheet")}
                    error={formik.touched.major_clause_note_sheet && Boolean(formik.errors.major_clause_note_sheet)}
                    helperText={formik.touched.major_clause_note_sheet && formik.errors.major_clause_note_sheet}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12 }}>
                <FormControlLabel
                    control={
                        <Checkbox
                            checked={formik.values.auditor_sign}
                            onChange={(e) => formik.setFieldValue("auditor_sign", e.target.checked)}
                            sx={{ "&.Mui-checked": { color: "#4F46E5" } }}
                        />
                    }
                    label={
                        <Typography variant="body2" sx={{ color: "#334155", fontWeight: 600 }}>
                            Auditor's Sign Obtained
                        </Typography>
                    }
                />
            </Grid>
        </Grid>
    );

    // ========== RENDER ==========
    return (
        <FormikProvider value={formik}>
            <PageContent>
                <PageHead
                    primary="Checklist for Payment of Petrol / Diesel / Kerosine"
                    back={<DescriptionOutlined />}
                    secondary={
                        <Button
                            variant="contained"
                            startIcon={formik.isSubmitting ? <CircularProgress size={18} color="inherit" /> : <Save />}
                            onClick={() => formik.handleSubmit()}
                            disabled={formik.isSubmitting}
                            sx={{
                                px: 3,
                                borderRadius: "10px",
                                textTransform: "none",
                                fontWeight: 600,
                                backgroundColor: "#4F46E5",
                                "&:hover": { backgroundColor: "#4338CA" },
                            }}
                        >
                            {formik.isSubmitting ? "Saving..." : "Save Checklist"}
                        </Button>
                    }
                />

                <Card sx={{ mx: 2, mb: 2, p: 2, borderRadius: "16px", overflow: "visible" }}>
                    {/* Stepper */}
                    <Stepper
                        activeStep={activeStep}
                        alternativeLabel
                        nonLinear
                        sx={{
                            mb: 3,
                            "& .MuiStepLabel-label": { fontSize: "12px", fontWeight: 600 },
                            "& .MuiStepIcon-root.Mui-active": { color: "#4F46E5" },
                            "& .MuiStepIcon-root.Mui-completed": { color: "#10b981" },
                        }}
                    >
                        {STEPS.map((label, index) => (
                            <Step key={label}>
                                <StepButton onClick={() => setActiveStep(index)}>
                                    <StepLabel>{label}</StepLabel>
                                </StepButton>
                            </Step>
                        ))}
                    </Stepper>

                    {/* Step Content */}
                    <Box sx={{
                        minHeight: "50vh",
                        maxHeight: "calc(100vh - 280px)",
                        overflowY: "auto",
                        px: 1,
                        pb: 2,
                    }}>
                        {renderStepContent(activeStep)}
                    </Box>

                    {/* Navigation Buttons */}
                    <Box sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        pt: 2,
                        borderTop: "1px solid #e2e8f0",
                    }}>
                        <Button
                            variant="outlined"
                            startIcon={<ArrowBack />}
                            onClick={handleBack}
                            disabled={activeStep === 0}
                            sx={{ borderRadius: "10px", textTransform: "none" }}
                        >
                            Previous
                        </Button>

                        <Typography variant="body2" sx={{ color: "#94a3b8", alignSelf: "center" }}>
                            Step {activeStep + 1} of {STEPS.length}
                        </Typography>

                        {activeStep < STEPS.length - 1 ? (
                            <Button
                                variant="contained"
                                endIcon={<ArrowForward />}
                                onClick={handleNext}
                                sx={{
                                    borderRadius: "10px",
                                    textTransform: "none",
                                    backgroundColor: "#4F46E5",
                                    "&:hover": { backgroundColor: "#4338CA" },
                                }}
                            >
                                Next
                            </Button>
                        ) : (
                            <Button
                                variant="contained"
                                startIcon={formik.isSubmitting ? <CircularProgress size={18} color="inherit" /> : <CheckCircleOutline />}
                                onClick={() => formik.handleSubmit()}
                                disabled={formik.isSubmitting}
                                sx={{
                                    borderRadius: "10px",
                                    textTransform: "none",
                                    fontWeight: 600,
                                    backgroundColor: "#10b981",
                                    "&:hover": { backgroundColor: "#059669" },
                                }}
                            >
                                {formik.isSubmitting ? "Submitting..." : "Submit Checklist"}
                            </Button>
                        )}
                    </Box>
                </Card>
            </PageContent>
        </FormikProvider>
    );
};

export default DieselChecklist;