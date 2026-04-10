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
export interface DisciplinaryAction {
    cause: string;
    amount: number | string;
    approved_by: string;
    recovery: number | string;
    pending: number | string;
}

export interface SalaryDeductionEntry {
    head: string;
    type: "earning" | "deduction" | "net" | "separator";
    rate: number | string;
    amount: number | string;
    remark: string;
    isReadOnly?: boolean;
}

export interface VerificationItem {
    response: string;
    remark: string;
}

export interface SalaryChecklistFormValues {
    // Basic Details
    name_of_ulb: string;
    month: string;
    financial_year: string;
    note_sheet_no: string;
    note_sheet_date: string;
    prepared_by: string;
    zone_dept: string;
    work_file_no: string;

    // Voucher & Department
    voucher_no: string;
    voucher_date: string;
    name_of_department: string;
    no_of_employees_per_voucher: number | string;

    // Salary Processing
    salary_sheet_prepared_by: string;
    paybill_prepared_by: string;
    paybill_approved_by: string;

    // Payment Details
    payment_approved_amount: number | string;
    rtgs_chq_no: string;
    name_of_bank: string;

    // Paybill Contract & Disciplinary
    pay_bill_as_per_service_contract: string;
    disciplinary_action_taken: string;
    disciplinary_actions: DisciplinaryAction[];

    // Verification Checklist
    verification_items: VerificationItem[];

    // Note Sheet References
    note_salary_approved_by_commissioner: string;
    note_same_amount_pension_dept: string;
    note_same_amount_accounts_dept: string;

    // Salary Deduction Entries
    salary_deduction_entries: SalaryDeductionEntry[];

    // Books of Accounts
    books_cheque_rtgs_register: boolean;
    books_cash_book: boolean;
    books_budget_control_register: boolean;
    books_advance_loan_register: boolean;
    books_pf_tds_liability_register: boolean;
    books_excel_employee_list: boolean;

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

// ========== STATIC DATA ==========
const Options = {
    departmentOptions: ["Engineering", "Administration", "Finance", "Health", "Sanitation", "General Administration"],
    resultOptions: ["Pass", "Return", "Reject"],
    yesNoOptions: ["Yes", "No"],
    responseOptions: ["Yes", "No", "N/A"],
};

const VERIFICATION_ITEMS = [
    { sno: "1.1", label: "Whether attendance register maintained" },
    { sno: "1.2", label: "Whether Attendance Certificate is attached" },
    { sno: "1.3", label: "Whether Salary Register maintained" },
    { sno: "1.4", label: "Whether proper deduction has been made" },
    { sno: "1.5", label: "Whether Basic pay as per grade" },
    { sno: "1.6", label: "Whether Grade Pay has been checked" },
    { sno: "1.7", label: "Whether all calculations have been checked minutely" },
];

const INITIAL_SALARY_DEDUCTION_ENTRIES: SalaryDeductionEntry[] = [
    // Earnings
    { head: "Basic Pay as per Grade", type: "earning", rate: "", amount: "", remark: "" },
    { head: "Dearness Allowances", type: "earning", rate: "", amount: "", remark: "" },
    { head: "Travelling Allowances", type: "earning", rate: "", amount: "", remark: "" },
    { head: "Conveyance Allowances", type: "earning", rate: "", amount: "", remark: "" },
    { head: "City Compensatory Allowances", type: "earning", rate: "", amount: "", remark: "" },
    { head: "House Rent Allowances", type: "earning", rate: "", amount: "", remark: "" },
    { head: "Medical Allowances", type: "earning", rate: "", amount: "", remark: "" },
    { head: "MCYA", type: "earning", rate: "", amount: "", remark: "" },
    { head: "Washing Allowances", type: "earning", rate: "", amount: "", remark: "" },
    { head: "Other Allowances", type: "earning", rate: "", amount: "", remark: "" },
    { head: "Gross Pay", type: "net", rate: "", amount: "", remark: "", isReadOnly: true },
    // Deductions
    { head: "GPF", type: "deduction", rate: "", amount: "", remark: "" },
    { head: "CPF", type: "deduction", rate: "", amount: "", remark: "" },
    { head: "ESI", type: "deduction", rate: "", amount: "", remark: "" },
    { head: "TDS", type: "deduction", rate: "", amount: "", remark: "" },
    { head: "Expenses Paid on Behalf of Employees", type: "deduction", rate: "", amount: "", remark: "" },
    { head: "Loan / Advance Adjusted", type: "deduction", rate: "", amount: "", remark: "" },
    { head: "Net Payable", type: "net", rate: "", amount: "", remark: "", isReadOnly: true },
    { head: "Penalty", type: "deduction", rate: "", amount: "", remark: "" },
    { head: "Net Amount Eligible for Payment", type: "net", rate: "", amount: "", remark: "", isReadOnly: true },
];

const STEPS = [
    "Basic Details",
    "Voucher & Payment",
    "Disciplinary",
    "Verification",
    "Note Sheet",
    "Salary Computation",
    "Books & Tracking",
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
const SalaryChecklist = () => {

    const tableCellStyle = {
        border: "1px solid rgba(224, 224, 224, 1)",
        padding: "8px",
        verticalAlign: "middle"
    };

    const headerCellStyle = {
        ...tableCellStyle,
        backgroundColor: "#f5f5f5",
        fontWeight: "bold",
        color: "#003366",
    };

    const noteRows = [
        {
            sno: 1,
            label: "Salary approved by commissioner/CMO",
            name: "note_salary_approved_by_commissioner"
        },
        {
            sno: 2,
            label: "Same amount approved by pension Department",
            name: "note_same_amount_pension_dept"
        },
        {
            sno: 3,
            label: "Same amount approved by Accounts Department",
            name: "note_same_amount_accounts_dept"
        }
    ];

    const dispatch = useDispatch();
    const [activeStep, setActiveStep] = useState(0);

    const formik = useFormik<SalaryChecklistFormValues>({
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

            voucher_no: "",
            voucher_date: "",
            name_of_department: "",
            no_of_employees_per_voucher: "",

            salary_sheet_prepared_by: "",
            paybill_prepared_by: "",
            paybill_approved_by: "",

            payment_approved_amount: "",
            rtgs_chq_no: "",
            name_of_bank: "",

            pay_bill_as_per_service_contract: "",
            disciplinary_action_taken: "",
            disciplinary_actions: [
                { cause: "", amount: "", approved_by: "", recovery: "", pending: "" },
            ],

            verification_items: VERIFICATION_ITEMS.map(() => ({ response: "", remark: "" })),

            note_salary_approved_by_commissioner: "",
            note_same_amount_pension_dept: "",
            note_same_amount_accounts_dept: "",

            salary_deduction_entries: INITIAL_SALARY_DEDUCTION_ENTRIES,

            books_cheque_rtgs_register: false,
            books_cash_book: false,
            books_budget_control_register: false,
            books_advance_loan_register: false,
            books_pf_tds_liability_register: false,
            books_excel_employee_list: false,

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
            // Basic Details
            name_of_ulb: Yup.string().required("Name of ULB is required"),
            month: Yup.string().required("Month is required"),
            financial_year: Yup.string().required("Financial Year is required"),
            note_sheet_no: Yup.string().required("Note Sheet No. is required"),
            note_sheet_date: Yup.string().required("Note Sheet Date is required"),
            prepared_by: Yup.string().required("Prepared By is required"),
            zone_dept: Yup.string().required("Zone / Department is required"),
            work_file_no: Yup.string().required("Work File No. is required"),

            // Voucher & Department
            voucher_no: Yup.string().required("Voucher No. is required"),
            voucher_date: Yup.string().required("Voucher Date is required"),
            name_of_department: Yup.string().required("Name of Department is required"),
            no_of_employees_per_voucher: Yup.number().typeError("Must be a number").required("No. of Employees per Voucher is required"),

            // Salary Processing
            salary_sheet_prepared_by: Yup.string().required("Salary Sheet Prepared By is required"),
            paybill_prepared_by: Yup.string().required("Paybill Prepared By is required"),
            paybill_approved_by: Yup.string().required("Paybill Approved By is required"),

            // Payment
            payment_approved_amount: Yup.number().typeError("Must be a number").required("Payment Approved Amount is required"),
            rtgs_chq_no: Yup.string().required("RTGS / Cheque No. is required"),
            name_of_bank: Yup.string().required("Name of Bank is required"),

            // Paybill Contract
            pay_bill_as_per_service_contract: Yup.string().required("Pay Bill as per Service Contract is required"),
            disciplinary_action_taken: Yup.string().required("Disciplinary Action field is required"),

            // Disciplinary Actions — required only when disciplinary_action_taken = "Yes"
            disciplinary_actions: Yup.array().when("disciplinary_action_taken", {
                is: "Yes",
                then: (schema) =>
                    schema.of(
                        Yup.object({
                            cause: Yup.string().required("Cause is required"),
                            amount: Yup.number().typeError("Must be a number").required("Amount is required"),
                            approved_by: Yup.string().required("Approved By is required"),
                            recovery: Yup.number().typeError("Must be a number").required("Recovery is required"),
                            pending: Yup.number().typeError("Must be a number").required("Pending is required"),
                        })
                    ).min(1, "At least one disciplinary action record is required"),
                otherwise: (schema) => schema.notRequired(),
            }),

            // Verification
            verification_items: Yup.array().of(
                Yup.object({
                    response: Yup.string().required("Response is required"),
                })
            ),

            // Note Sheet
            note_salary_approved_by_commissioner: Yup.string().required("Salary approved by Commissioner/CMO is required"),
            note_same_amount_pension_dept: Yup.string().required("Pension Department amount note is required"),
            note_same_amount_accounts_dept: Yup.string().required("Accounts Department amount note is required"),

            // Bill Tracking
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
                dispatch(showSnackbar({ type: "success", message: "Salary Checklist saved successfully" }));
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
            case 1: return renderVoucherAndPayment();
            case 2: return renderDisciplinary();
            case 3: return renderVerificationChecklist();
            case 4: return renderNoteSheet();
            case 5: return renderSalaryComputation();
            case 6: return renderBooksAndTracking();
            default: return null;
        }
    };

    // ========== STEP 0: BASIC DETAILS ==========
    const renderBasicDetails = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Checklist for Payment of Salary (Regular Employees) — Basic Details" />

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

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Note Sheet No. *</FormLabel>
                <TextField
                    placeholder="Enter No." fullWidth size="small"
                    {...formik.getFieldProps("note_sheet_no")}
                    error={formik.touched.note_sheet_no && Boolean(formik.errors.note_sheet_no)}
                    helperText={formik.touched.note_sheet_no && formik.errors.note_sheet_no}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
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
                <FormLabel sx={labelStyles}>Zone / Department *</FormLabel>
                <Autocomplete
                    options={Options.departmentOptions}
                    value={formik.values.zone_dept || ""}
                    onChange={(_, val) => formik.setFieldValue("zone_dept", val || "")}
                    renderInput={(params) => (
                        <TextField
                            {...params} placeholder="Select Department" size="small"
                            error={formik.touched.zone_dept && Boolean(formik.errors.zone_dept)}
                            helperText={formik.touched.zone_dept && formik.errors.zone_dept}
                            sx={MasterTextFieldStyles}
                        />
                    )}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Work File No. *</FormLabel>
                <TextField
                    placeholder="Enter Work File No." fullWidth size="small"
                    {...formik.getFieldProps("work_file_no")}
                    error={formik.touched.work_file_no && Boolean(formik.errors.work_file_no)}
                    helperText={formik.touched.work_file_no && formik.errors.work_file_no}
                    sx={MasterTextFieldStyles}
                />
            </Grid>
        </Grid>
    );

    // ========== STEP 1: VOUCHER & PAYMENT ==========
    const renderVoucherAndPayment = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Voucher & Department Details" />

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Voucher No. *</FormLabel>
                <TextField
                    placeholder="Enter Voucher No." fullWidth size="small"
                    {...formik.getFieldProps("voucher_no")}
                    error={formik.touched.voucher_no && Boolean(formik.errors.voucher_no)}
                    helperText={formik.touched.voucher_no && formik.errors.voucher_no}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Voucher Date *</FormLabel>
                <TextField
                    type="date" fullWidth size="small"
                    {...formik.getFieldProps("voucher_date")}
                    error={formik.touched.voucher_date && Boolean(formik.errors.voucher_date)}
                    helperText={formik.touched.voucher_date && formik.errors.voucher_date}
                    sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Name of Department (Salary Being Processed) *</FormLabel>
                <TextField
                    placeholder="Enter Department Name" fullWidth size="small"
                    {...formik.getFieldProps("name_of_department")}
                    error={formik.touched.name_of_department && Boolean(formik.errors.name_of_department)}
                    helperText={formik.touched.name_of_department && formik.errors.name_of_department}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>No. of Employees per Voucher *</FormLabel>
                <TextField
                    placeholder="Enter Count" fullWidth size="small" type="number"
                    {...formik.getFieldProps("no_of_employees_per_voucher")}
                    error={formik.touched.no_of_employees_per_voucher && Boolean(formik.errors.no_of_employees_per_voucher)}
                    helperText={formik.touched.no_of_employees_per_voucher && formik.errors.no_of_employees_per_voucher}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <SectionHeader title="Salary Sheet & Paybill" />

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Salary Sheet Prepared By *</FormLabel>
                <TextField
                    placeholder="Enter Name" fullWidth size="small"
                    {...formik.getFieldProps("salary_sheet_prepared_by")}
                    error={formik.touched.salary_sheet_prepared_by && Boolean(formik.errors.salary_sheet_prepared_by)}
                    helperText={formik.touched.salary_sheet_prepared_by && formik.errors.salary_sheet_prepared_by}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Paybill Prepared By *</FormLabel>
                <TextField
                    placeholder="Enter Name" fullWidth size="small"
                    {...formik.getFieldProps("paybill_prepared_by")}
                    error={formik.touched.paybill_prepared_by && Boolean(formik.errors.paybill_prepared_by)}
                    helperText={formik.touched.paybill_prepared_by && formik.errors.paybill_prepared_by}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Paybill Approved By *</FormLabel>
                <TextField
                    placeholder="Enter Name" fullWidth size="small"
                    {...formik.getFieldProps("paybill_approved_by")}
                    error={formik.touched.paybill_approved_by && Boolean(formik.errors.paybill_approved_by)}
                    helperText={formik.touched.paybill_approved_by && formik.errors.paybill_approved_by}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <SectionHeader title="Payment Details" />

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Payment Approved Amount (Rs.) *</FormLabel>
                <TextField
                    placeholder="Enter Amount" fullWidth size="small" type="number"
                    {...formik.getFieldProps("payment_approved_amount")}
                    error={formik.touched.payment_approved_amount && Boolean(formik.errors.payment_approved_amount)}
                    helperText={formik.touched.payment_approved_amount && formik.errors.payment_approved_amount}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>RTGS / Cheque No. *</FormLabel>
                <TextField
                    placeholder="Enter RTGS / Cheque No." fullWidth size="small"
                    {...formik.getFieldProps("rtgs_chq_no")}
                    error={formik.touched.rtgs_chq_no && Boolean(formik.errors.rtgs_chq_no)}
                    helperText={formik.touched.rtgs_chq_no && formik.errors.rtgs_chq_no}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Name of Bank *</FormLabel>
                <TextField
                    placeholder="Enter Bank Name" fullWidth size="small"
                    {...formik.getFieldProps("name_of_bank")}
                    error={formik.touched.name_of_bank && Boolean(formik.errors.name_of_bank)}
                    helperText={formik.touched.name_of_bank && formik.errors.name_of_bank}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Pay Bill as per Service Contract (Y/N) *</FormLabel>
                <Autocomplete
                    options={Options.yesNoOptions}
                    value={formik.values.pay_bill_as_per_service_contract || ""}
                    onChange={(_, val) => formik.setFieldValue("pay_bill_as_per_service_contract", val || "")}
                    renderInput={(params) => (
                        <TextField
                            {...params} placeholder="Select" size="small"
                            error={formik.touched.pay_bill_as_per_service_contract && Boolean(formik.errors.pay_bill_as_per_service_contract)}
                            helperText={formik.touched.pay_bill_as_per_service_contract && formik.errors.pay_bill_as_per_service_contract}
                            sx={MasterTextFieldStyles}
                        />
                    )}
                />
            </Grid>
        </Grid>
    );

    // ========== STEP 2: DISCIPLINARY ==========
    const renderDisciplinary = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Disciplinary Action Details" />

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Whether Any Disciplinary Action Has Been Taken Against Employee? *</FormLabel>
                <Autocomplete
                    options={Options.yesNoOptions}
                    value={formik.values.disciplinary_action_taken || ""}
                    onChange={(_, val) => formik.setFieldValue("disciplinary_action_taken", val || "")}
                    renderInput={(params) => (
                        <TextField
                            {...params} placeholder="Yes / No" size="small"
                            error={formik.touched.disciplinary_action_taken && Boolean(formik.errors.disciplinary_action_taken)}
                            helperText={formik.touched.disciplinary_action_taken && formik.errors.disciplinary_action_taken}
                            sx={MasterTextFieldStyles}
                        />
                    )}
                />
            </Grid>

            {formik.values.disciplinary_action_taken === "Yes" && (
                <Grid size={{ xs: 12 }}>
                    <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: "12px" }}>
                        <Table size="small">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: "#f1f5f9" }}>
                                    <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>Cause *</TableCell>
                                    <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>Amount (Rs.) *</TableCell>
                                    <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>Approved By *</TableCell>
                                    <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>Recovery (Rs.) *</TableCell>
                                    <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>Pending (Rs.) *</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {formik.values.disciplinary_actions.map((_, index) => (
                                    <TableRow key={index}>
                                        <TableCell>
                                            <TextField
                                                placeholder="Enter Cause" size="small" fullWidth
                                                {...formik.getFieldProps(`disciplinary_actions[${index}].cause`)}
                                                error={
                                                    (formik.touched.disciplinary_actions as any)?.[index]?.cause &&
                                                    Boolean((formik.errors.disciplinary_actions as any)?.[index]?.cause)
                                                }
                                                helperText={
                                                    (formik.touched.disciplinary_actions as any)?.[index]?.cause &&
                                                    (formik.errors.disciplinary_actions as any)?.[index]?.cause
                                                }
                                                sx={MasterTextFieldStyles}
                                            />
                                        </TableCell>
                                        {(["amount", "recovery", "pending"] as const).map((field) => (
                                            <TableCell key={field === "amount" ? "amt" : field}>
                                                <TextField
                                                    placeholder="0.00" size="small" fullWidth type="number"
                                                    {...formik.getFieldProps(`disciplinary_actions[${index}].${field}`)}
                                                    error={
                                                        (formik.touched.disciplinary_actions as any)?.[index]?.[field] &&
                                                        Boolean((formik.errors.disciplinary_actions as any)?.[index]?.[field])
                                                    }
                                                    helperText={
                                                        (formik.touched.disciplinary_actions as any)?.[index]?.[field] &&
                                                        (formik.errors.disciplinary_actions as any)?.[index]?.[field]
                                                    }
                                                    sx={MasterTextFieldStyles}
                                                />
                                            </TableCell>
                                        ))}
                                        <TableCell>
                                            <TextField
                                                placeholder="Enter Name" size="small" fullWidth
                                                {...formik.getFieldProps(`disciplinary_actions[${index}].approved_by`)}
                                                error={
                                                    (formik.touched.disciplinary_actions as any)?.[index]?.approved_by &&
                                                    Boolean((formik.errors.disciplinary_actions as any)?.[index]?.approved_by)
                                                }
                                                helperText={
                                                    (formik.touched.disciplinary_actions as any)?.[index]?.approved_by &&
                                                    (formik.errors.disciplinary_actions as any)?.[index]?.approved_by
                                                }
                                                sx={MasterTextFieldStyles}
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    <Button
                        variant="outlined"
                        onClick={() =>
                            formik.setFieldValue("disciplinary_actions", [
                                ...formik.values.disciplinary_actions,
                                { cause: "", amount: "", approved_by: "", recovery: "", pending: "" },
                            ])
                        }
                        sx={{ mt: 1.5, borderRadius: "8px", textTransform: "none", borderColor: "#4F46E5", color: "#4F46E5" }}
                    >
                        + Add Disciplinary Action Row
                    </Button>
                </Grid>
            )}

            {formik.values.disciplinary_action_taken === "No" && (
                <Grid size={{ xs: 12 }}>
                    <Paper variant="outlined" sx={{ p: 3, borderRadius: "12px", textAlign: "center", backgroundColor: "#f8fafc" }}>
                        <Typography variant="body2" sx={{ color: "#94a3b8" }}>
                            No disciplinary action taken. Proceed to the next step.
                        </Typography>
                    </Paper>
                </Grid>
            )}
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
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569", width: "6%" }}>S.No.</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>Particular</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569", width: "20%" }}>Response *</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569", width: "25%" }}>Remark</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {VERIFICATION_ITEMS.map((item, index) => (
                                <TableRow key={index} sx={{ "&:hover": { backgroundColor: "#f8fafc" } }}>
                                    <TableCell sx={{ fontSize: "0.82rem", fontWeight: 600, color: "#64748b" }}>{item.sno}</TableCell>
                                    <TableCell sx={{ fontSize: "0.82rem", color: "#334155" }}>{item.label}</TableCell>
                                    <TableCell>
                                        <Autocomplete
                                            options={Options.responseOptions}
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

    // ========== STEP 4: NOTE SHEET REFERENCES ==========
    const renderNoteSheet = () => (
        // <Grid container spacing={2}>
        //     <SectionHeader title="Refer Note Sheet " />

        //     <Grid size={{ xs: 12 }}>
        //         <Paper variant="outlined" sx={{ p: 2, borderRadius: "12px", backgroundColor: "#fefce8", borderColor: "#fde68a" }}>
        //             <Typography variant="body2" sx={{ color: "#92400e", fontWeight: 500 }}>
        //                 Verify that the same salary amount has been approved by all three authorities listed below. Enter the reference note / remark for each.
        //             </Typography>
        //         </Paper>
        //     </Grid>

        //     <Grid size={{ xs: 12, md: 4 }}>
        //         <FormLabel sx={labelStyles}>1. Salary Approved by Commissioner / CMO *</FormLabel>
        //         <TextField
        //             placeholder="Enter Note / Reference No." fullWidth size="small"
        //             {...formik.getFieldProps("note_salary_approved_by_commissioner")}
        //             error={formik.touched.note_salary_approved_by_commissioner && Boolean(formik.errors.note_salary_approved_by_commissioner)}
        //             helperText={formik.touched.note_salary_approved_by_commissioner && formik.errors.note_salary_approved_by_commissioner}
        //             sx={MasterTextFieldStyles}
        //         />
        //     </Grid>

        //     <Grid size={{ xs: 12, md: 4 }}>
        //         <FormLabel sx={labelStyles}>2. Same Amount Approved by Pension Department *</FormLabel>
        //         <TextField
        //             placeholder="Enter Note / Reference No." fullWidth size="small"
        //             {...formik.getFieldProps("note_same_amount_pension_dept")}
        //             error={formik.touched.note_same_amount_pension_dept && Boolean(formik.errors.note_same_amount_pension_dept)}
        //             helperText={formik.touched.note_same_amount_pension_dept && formik.errors.note_same_amount_pension_dept}
        //             sx={MasterTextFieldStyles}
        //         />
        //     </Grid>

        //     <Grid size={{ xs: 12, md: 4 }}>
        //         <FormLabel sx={labelStyles}>3. Same Amount Approved by Accounts Department *</FormLabel>
        //         <TextField
        //             placeholder="Enter Note / Reference No." fullWidth size="small"
        //             {...formik.getFieldProps("note_same_amount_accounts_dept")}
        //             error={formik.touched.note_same_amount_accounts_dept && Boolean(formik.errors.note_same_amount_accounts_dept)}
        //             helperText={formik.touched.note_same_amount_accounts_dept && formik.errors.note_same_amount_accounts_dept}
        //             sx={MasterTextFieldStyles}
        //         />
        //     </Grid>
        // </Grid>
        <TableContainer component={Paper} sx={{ boxShadow: "none", border: "1px solid #003366", mt: 3 }}>
            <Table size="small">
                <TableHead>
                    <TableRow>
                        <TableCell colSpan={4} sx={{ ...headerCellStyle, fontSize: "1rem" }}>
                            Refer Note Sheet
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell sx={{ ...headerCellStyle, width: "8%", textAlign: "center" }}>S.No</TableCell>
                        <TableCell sx={{ ...headerCellStyle, width: "42%" }}>Particular</TableCell>
                        <TableCell sx={{ ...headerCellStyle, width: "30%" }}>Response </TableCell>
                        <TableCell sx={{ ...headerCellStyle, width: "20%" }}>Remark</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {noteRows.map((row) => (
                        <TableRow key={row.sno}>
                            <TableCell sx={{ ...tableCellStyle, textAlign: "center" }}>
                                {row.sno}
                            </TableCell>
                            <TableCell sx={tableCellStyle}>
                                <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>
                                    {row.label}
                                </Typography>
                            </TableCell>
                            <TableCell sx={tableCellStyle}>
                                <TextField
                                    fullWidth
                                    size="small"
                                    {...formik.getFieldProps(row.name)}
                                   
                                    sx={MasterTextFieldStyles}
                                />
                            </TableCell>
                            <TableCell sx={tableCellStyle}>
                               <TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );

    // ========== STEP 5: SALARY COMPUTATION ==========
    const renderSalaryComputation = () => {
        const netRows = ["Gross Pay", "Net Payable", "Net Amount Eligible for Payment"];
        const separatorRows = ["Deductions: "];

        const rowBgColor = (entry: SalaryDeductionEntry) => {
            if (netRows.includes(entry.head)) return "#eff6ff";
            if (separatorRows.includes(entry.head)) return "#f8fafc";
            return "inherit";
        };

        return (
            <Grid container spacing={2}>
                <SectionHeader title="Salary Computation — Allowances & Deductions" />

                <Grid size={{ xs: 12 }}>
                    <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: "12px" }}>
                        <Table size="small">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: "#f1f5f9" }}>
                                    <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569", width: "8%" }}>Type</TableCell>
                                    <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>Head</TableCell>
                                    <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569", width: "16%" }}>Rate</TableCell>
                                    <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569", width: "18%" }}>Amount (Rs.)</TableCell>
                                    <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569", width: "22%" }}>Remark</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {formik.values.salary_deduction_entries.map((entry, index) => {
                                    const isNet = netRows.includes(entry.head);
                                    const typeColor =
                                        entry.type === "earning" ? "#10b981" :
                                        entry.type === "deduction" ? "#ef4444" :
                                        "#1e40af";
                                    const typeLabel =
                                        entry.type === "earning" ? "Earning" :
                                        entry.type === "deduction" ? "Deduction" :
                                        entry.type === "net" ? "Net" : "";

                                    return (
                                        <TableRow
                                            key={index}
                                            sx={{
                                                backgroundColor: rowBgColor(entry),
                                                "&:hover": { backgroundColor: isNet ? "#dbeafe" : "#f8fafc" },
                                            }}
                                        >
                                            <TableCell>
                                                <Typography
                                                    variant="caption"
                                                    sx={{ fontWeight: 700, color: typeColor, fontSize: "0.72rem" }}
                                                >
                                                    {typeLabel}
                                                </Typography>
                                            </TableCell>
                                            <TableCell
                                                sx={{
                                                    fontSize: "0.82rem",
                                                    color: "#334155",
                                                    fontWeight: isNet ? 700 : 400,
                                                }}
                                            >
                                                {entry.head}
                                            </TableCell>
                                            <TableCell>
                                                {!entry.isReadOnly ? (
                                                    <TextField
                                                        placeholder="Rate" size="small" fullWidth type="number"
                                                        {...formik.getFieldProps(`salary_deduction_entries[${index}].rate`)}
                                                        sx={MasterTextFieldStyles}
                                                    />
                                                ) : (
                                                    <Typography variant="body2" sx={{ color: "#94a3b8", fontSize: "0.78rem" }}>—</Typography>
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                <TextField
                                                    placeholder="0.00" size="small" fullWidth type="number"
                                                    {...formik.getFieldProps(`salary_deduction_entries[${index}].amount`)}
                                                    sx={MasterTextFieldStyles}
                                                    InputProps={{ readOnly: entry.isReadOnly }}
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <TextField
                                                    placeholder="Remark" size="small" fullWidth
                                                    {...formik.getFieldProps(`salary_deduction_entries[${index}].remark`)}
                                                    sx={MasterTextFieldStyles}
                                                />
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Grid>
            </Grid>
        );
    };

    // ========== STEP 6: BOOKS & TRACKING ==========
    const renderBooksAndTracking = () => (
        <Grid container spacing={2}>
            <SectionHeader title="C. Books of Accounts to be Updated" />

            <Grid size={{ xs: 12 }}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: "12px" }}>
                    <Grid container spacing={1}>
                        {[
                            { field: "books_cheque_rtgs_register", label: "1. Cheque / RTGS Issue Register" },
                            { field: "books_cash_book", label: "2. Cash Book" },
                            { field: "books_budget_control_register", label: "3. Budget Control Register" },
                            { field: "books_advance_loan_register", label: "4. Advance / Loan Register" },
                            { field: "books_pf_tds_liability_register", label: "5. PF / TDS and Other Statutory Liability Register" },
                            { field: "books_excel_employee_list", label: "6. Prepare Excel Sheet of Employee List with All Allowances & Deductions" },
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
                    primary="Checklist for Payment of Salary (Regular Employees)"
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
                    <Box
                        sx={{
                            minHeight: "50vh",
                            maxHeight: "calc(100vh - 280px)",
                            overflowY: "auto",
                            px: 1,
                            pb: 2,
                        }}
                    >
                        {renderStepContent(activeStep)}
                    </Box>

                    {/* Navigation */}
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            pt: 2,
                            borderTop: "1px solid #e2e8f0",
                        }}
                    >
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
                                startIcon={
                                    formik.isSubmitting
                                        ? <CircularProgress size={18} color="inherit" />
                                        : <CheckCircleOutline />
                                }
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

export default SalaryChecklist;