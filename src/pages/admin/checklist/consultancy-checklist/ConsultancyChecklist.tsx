import { useFormik, FormikProvider } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";

import {
    TextField, Button, CircularProgress, Grid, FormLabel, Autocomplete,
    FormControlLabel, Checkbox, Box, Typography, Divider, Card,
    Table, TableBody, TableRow, TableCell, TableHead, TableContainer,
    Paper, Stepper, Step, StepLabel, StepButton, IconButton,
} from "@mui/material";
import {
    Add, RemoveCircleOutline, Save, ArrowBack, ArrowForward,
    CheckCircleOutline, DescriptionOutlined,
} from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";
import PageContent from "@components/common/page/PageContent";
import PageHead from "@components/common/page/PageHead";

// ========== INTERFACES ==========
export interface PreviousBillEntry {
    bill_no: string;
    note_sheet_no: string;
    bill_amount: number | string;
    gross_payment: number | string;
    deduction: number | string;
    net_payment: number | string;
}

export interface VerificationItem {
    response: string;
    remark: string;
}

export interface BillDetailEntry {
    head: string;
    type: "gross" | "less" | "add_less" | "add" | "net";
    rate: number | string;
    amount: number | string;
    remark: string;
    isReadOnly?: boolean;
}

export interface ConsultancyChecklistFormValues {
    // ── Basic Details ──────────────────────────────────────
    name_of_ulb: string;
    month: string;
    financial_year: string;
    note_sheet_no: string;
    note_sheet_date: string;
    prepared_by: string;
    zone_dept: string;
    file_no: string;
    mode_of_selection: string;

    // ── Service Details ────────────────────────────────────
    name_of_service: string;
    details_of_service: string;

    // ── Estimate & Fund ────────────────────────────────────
    estimated_amount: number | string;
    source_of_fund: string;
    estimate_remark: string;

    // ── Admin Approval ─────────────────────────────────────
    admin_approval_no: string;
    admin_approval_date: string;
    admin_approval_value: number | string;
    approved_by_name: string;
    approved_by_designation: string;
    admin_approval_remark: string;

    // ── Tender Details ─────────────────────────────────────
    tender_published_in: string;
    tender_published_date: string;
    no_of_participants: number | string;
    tender_remark: string;

    // ── Tender Committee ───────────────────────────────────
    tender_committee_approval_no: string;
    tender_committee_approval_date: string;
    value_approved_by_tender_committee: number | string;
    headed_by: string;

    // ── Selected Consultant ────────────────────────────────
    selected_consultant_name: string;
    reason_for_selection: string;
    pan_no: string;
    tin_st_no: string;

    // ── Agreement & Work Order ─────────────────────────────
    agreement_no: string;
    agreement_date: string;
    agreement_value: number | string;
    work_order_no: string;
    work_order_date: string;

    // ── Bill Summary ───────────────────────────────────────
    bill_no: string;
    bill_amount: number | string;

    // ── Penal Provision ────────────────────────────────────
    penal_provision: string;

    // ── Previous Bills ─────────────────────────────────────
    previous_bill_entries: PreviousBillEntry[];
    comment_on_previous_payment: string;

    // ── Verification Checklist ─────────────────────────────
    verification_items: VerificationItem[];

    // ── Bill Detail Computation ────────────────────────────
    bill_detail_entries: BillDetailEntry[];

    // ── Books of Accounts ──────────────────────────────────
    books_cheque_register: boolean;
    books_cash_book: boolean;

    // ── Documents from Supplier ────────────────────────────
    docs_invoice: boolean;
    docs_attendance_sheet: boolean;
    docs_agreed_deliverables: boolean;

    // ── Bill Tracking ──────────────────────────────────────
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
    departmentOptions: ["Engineering", "Administration", "Finance", "Health", "Sanitation"],
    modeOfSelectionOptions: ["Quotation", "Tender", "Discretionary Power"],
    resultOptions: ["Pass", "Return", "Reject"],
    responseOptions: ["Yes", "No", "N/A"],
};

const VERIFICATION_ITEMS = [
    { sno: "1.1", label: "Whether Bill approved by appropriate authority?" },
    {
        sno: "1.2",
        label: "Whether deliverables submitted by consultant are as per agreement; please mention details of authority who reviewed the deliverables",
    },
    {
        sno: "1.3",
        label: "If payment is attendance based, whether proper attendance register maintained and approved by concerned authority",
    },
    {
        sno: "1.4",
        label: "Whether Earnest Money / Security Deposit is ---% or more of the estimated Consideration value",
    },
];

const INITIAL_BILL_DETAIL_ENTRIES: BillDetailEntry[] = [
    { head: "Gross Amount (Including All Taxes, Duties etc)", type: "gross", rate: "", amount: "", remark: "" },
    { head: "GST Amount (if applicable)", type: "gross", rate: "", amount: "", remark: "" },
    {
        head: "Gross Amount as approved by Auditor / Accounts Officer exclusive of GST",
        type: "net",
        rate: "",
        amount: "",
        remark: "",
        isReadOnly: true,
    },
    { head: "Security Deposit", type: "less", rate: "", amount: "", remark: "" },
    { head: "Service Tax", type: "less", rate: "", amount: "", remark: "" },
    { head: "Income Tax", type: "less", rate: "", amount: "", remark: "" },
    { head: "Penalty / LD", type: "less", rate: "", amount: "", remark: "" },
    { head: "Advance Adjusted", type: "less", rate: "", amount: "", remark: "" },
    { head: "Under / Over Payment in Last Bill", type: "add_less", rate: "", amount: "", remark: "" },
    {
        head: "Difference in Amount as per Agreement and Total Invoice till Date",
        type: "add_less",
        rate: "",
        amount: "",
        remark: "",
    },
    { head: "Net Amount Payable for Payment", type: "net", rate: "", amount: "", remark: "", isReadOnly: true },
    { head: "GST Amount (if applicable)", type: "add", rate: "", amount: "", remark: "" },
    { head: "Net Amount Eligible for Payment", type: "net", rate: "", amount: "", remark: "", isReadOnly: true },
];

const STEPS = [
    "Basic Details",
    "Tender & Consultant",
    "Agreement & Bill",
    "Previous Bills",
    "Verification",
    "Bill Computation",
    "Books & Tracking",
];

// ========== HELPERS ==========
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

const typeLabel: Record<string, string> = {
    gross: "",
    less: "Less:",
    add: "Add:",
    add_less: "Add / Less:",
    net: "",
};

const typeColor: Record<string, string> = {
    gross: "#334155",
    less: "#ef4444",
    add: "#10b981",
    add_less: "#f59e0b",
    net: "#1e40af",
};

// ========== MAIN COMPONENT ==========
const ConsultancyChecklist = () => {
    const dispatch = useDispatch();
    const [activeStep, setActiveStep] = useState(0);

    const formik = useFormik<ConsultancyChecklistFormValues>({
        enableReinitialize: true,
        initialValues: {
            name_of_ulb: "",
            month: "",
            financial_year: "",
            note_sheet_no: "",
            note_sheet_date: "",
            prepared_by: "",
            zone_dept: "",
            file_no: "",
            mode_of_selection: "",

            name_of_service: "",
            details_of_service: "",

            estimated_amount: "",
            source_of_fund: "",
            estimate_remark: "",

            admin_approval_no: "",
            admin_approval_date: "",
            admin_approval_value: "",
            approved_by_name: "",
            approved_by_designation: "",
            admin_approval_remark: "",

            tender_published_in: "",
            tender_published_date: "",
            no_of_participants: "",
            tender_remark: "",

            tender_committee_approval_no: "",
            tender_committee_approval_date: "",
            value_approved_by_tender_committee: "",
            headed_by: "",

            selected_consultant_name: "",
            reason_for_selection: "",
            pan_no: "",
            tin_st_no: "",

            agreement_no: "",
            agreement_date: "",
            agreement_value: "",
            work_order_no: "",
            work_order_date: "",

            bill_no: "",
            bill_amount: "",

            penal_provision: "",

            previous_bill_entries: [
                {
                    bill_no: "",
                    note_sheet_no: "",
                    bill_amount: "",
                    gross_payment: "",
                    deduction: "",
                    net_payment: "",
                },
            ],
            comment_on_previous_payment: "",

            verification_items: VERIFICATION_ITEMS.map(() => ({ response: "", remark: "" })),

            bill_detail_entries: INITIAL_BILL_DETAIL_ENTRIES,

            books_cheque_register: false,
            books_cash_book: false,

            docs_invoice: false,
            docs_attendance_sheet: false,
            docs_agreed_deliverables: false,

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
            file_no: Yup.string().required("File No. is required"),
            mode_of_selection: Yup.string().required("Mode of Selection is required"),

            // Service
            name_of_service: Yup.string().required("Name of Service is required"),
            details_of_service: Yup.string().required("Details of Service is required"),

            // Estimate
            estimated_amount: Yup.number().typeError("Must be a number").required("Estimated Amount is required"),
            source_of_fund: Yup.string().required("Source of Fund is required"),

            // Admin Approval
            admin_approval_no: Yup.string().required("Admin Approval No. is required"),
            admin_approval_date: Yup.string().required("Admin Approval Date is required"),
            admin_approval_value: Yup.number().typeError("Must be a number").required("Admin Approval Value is required"),
            approved_by_name: Yup.string().required("Approved By (Name) is required"),
            approved_by_designation: Yup.string().required("Approved By (Designation) is required"),

            // Tender
            tender_published_in: Yup.string().required("Tender Published In is required"),
            tender_published_date: Yup.string().required("Tender Published Date is required"),
            no_of_participants: Yup.number().typeError("Must be a number").required("No. of Participants is required"),

            // Tender Committee
            tender_committee_approval_no: Yup.string().required("Tender Committee Approval No. is required"),
            tender_committee_approval_date: Yup.string().required("Tender Committee Approval Date is required"),
            value_approved_by_tender_committee: Yup.number().typeError("Must be a number").required("Value approved by Tender Committee is required"),
            headed_by: Yup.string().required("Headed By is required"),

            // Consultant
            selected_consultant_name: Yup.string().required("Selected Consultant Name is required"),
            reason_for_selection: Yup.string().required("Reason for Selection is required"),
            pan_no: Yup.string().required("PAN No. is required"),

            // Agreement
            agreement_no: Yup.string().required("Agreement No. is required"),
            agreement_date: Yup.string().required("Agreement Date is required"),
            agreement_value: Yup.number().typeError("Must be a number").required("Agreement Value is required"),
            work_order_no: Yup.string().required("Work Order No. is required"),
            work_order_date: Yup.string().required("Work Order Date is required"),

            // Bill Summary
            bill_no: Yup.string().required("Bill No. is required"),
            bill_amount: Yup.number().typeError("Must be a number").required("Bill Amount is required"),

            // Penal
            penal_provision: Yup.string().required("Penal Provision as per agreement is required"),

            // Previous Bills
            previous_bill_entries: Yup.array()
                .of(
                    Yup.object({
                        bill_no: Yup.string().required("Bill No. is required"),
                        note_sheet_no: Yup.string().required("Note Sheet No. is required"),
                        bill_amount: Yup.number().typeError("Must be a number").required("Bill Amount is required"),
                        gross_payment: Yup.number().typeError("Must be a number").required("Gross Payment is required"),
                        deduction: Yup.number().typeError("Must be a number").required("Deduction is required"),
                        net_payment: Yup.number().typeError("Must be a number").required("Net Payment is required"),
                    })
                )
                .min(1, "At least one previous bill entry is required"),
            comment_on_previous_payment: Yup.string().required("Comment on previous payment is required"),

            // Verification
            verification_items: Yup.array().of(
                Yup.object({
                    response: Yup.string().required("Response is required"),
                })
            ),

            // Tracking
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
                dispatch(showSnackbar({ type: "success", message: "Consultancy Checklist saved successfully" }));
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
            case 1: return renderTenderAndConsultant();
            case 2: return renderAgreementAndBill();
            case 3: return renderPreviousBills();
            case 4: return renderVerificationChecklist();
            case 5: return renderBillComputation();
            case 6: return renderBooksAndTracking();
            default: return null;
        }
    };

    // ── STEP 0: BASIC DETAILS ───────────────────────────────────────────────
    const renderBasicDetails = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Checklist for Payment of Consultancy Bill — Basic Details" />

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
                <FormLabel sx={labelStyles}>File No. *</FormLabel>
                <TextField
                    placeholder="Enter File No." fullWidth size="small"
                    {...formik.getFieldProps("file_no")}
                    error={formik.touched.file_no && Boolean(formik.errors.file_no)}
                    helperText={formik.touched.file_no && formik.errors.file_no}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Mode of Selection *</FormLabel>
                <Autocomplete
                    options={Options.modeOfSelectionOptions}
                    value={formik.values.mode_of_selection || ""}
                    onChange={(_, val) => formik.setFieldValue("mode_of_selection", val || "")}
                    renderInput={(params) => (
                        <TextField
                            {...params} placeholder="Quotation / Tender / Discretionary" size="small"
                            error={formik.touched.mode_of_selection && Boolean(formik.errors.mode_of_selection)}
                            helperText={formik.touched.mode_of_selection && formik.errors.mode_of_selection}
                            sx={MasterTextFieldStyles}
                        />
                    )}
                />
            </Grid>

            <SectionHeader title="Service Details" />

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Name of Service *</FormLabel>
                <TextField
                    placeholder="Enter Service Name" fullWidth size="small"
                    {...formik.getFieldProps("name_of_service")}
                    error={formik.touched.name_of_service && Boolean(formik.errors.name_of_service)}
                    helperText={formik.touched.name_of_service && formik.errors.name_of_service}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 8 }}>
                <FormLabel sx={labelStyles}>Details of Service *</FormLabel>
                <TextField
                    placeholder="Describe the consultancy service in detail" fullWidth size="small" multiline rows={2}
                    {...formik.getFieldProps("details_of_service")}
                    error={formik.touched.details_of_service && Boolean(formik.errors.details_of_service)}
                    helperText={formik.touched.details_of_service && formik.errors.details_of_service}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <SectionHeader title="Estimate & Source of Fund" />

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Estimated Amount (Rs.) *</FormLabel>
                <TextField
                    placeholder="Enter Amount" fullWidth size="small" type="number"
                    {...formik.getFieldProps("estimated_amount")}
                    error={formik.touched.estimated_amount && Boolean(formik.errors.estimated_amount)}
                    helperText={formik.touched.estimated_amount && formik.errors.estimated_amount}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Source of Fund *</FormLabel>
                <TextField
                    placeholder="Enter Source" fullWidth size="small"
                    {...formik.getFieldProps("source_of_fund")}
                    error={formik.touched.source_of_fund && Boolean(formik.errors.source_of_fund)}
                    helperText={formik.touched.source_of_fund && formik.errors.source_of_fund}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Remark</FormLabel>
                <TextField
                    placeholder="Enter Remarks" fullWidth size="small"
                    {...formik.getFieldProps("estimate_remark")}
                    sx={MasterTextFieldStyles}
                />
            </Grid>
        </Grid>
    );

    // ── STEP 1: TENDER & CONSULTANT ─────────────────────────────────────────
    const renderTenderAndConsultant = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Admin Approval" />

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Approval No. *</FormLabel>
                <TextField
                    placeholder="Enter No." fullWidth size="small"
                    {...formik.getFieldProps("admin_approval_no")}
                    error={formik.touched.admin_approval_no && Boolean(formik.errors.admin_approval_no)}
                    helperText={formik.touched.admin_approval_no && formik.errors.admin_approval_no}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Approval Date *</FormLabel>
                <TextField
                    type="date" fullWidth size="small"
                    {...formik.getFieldProps("admin_approval_date")}
                    error={formik.touched.admin_approval_date && Boolean(formik.errors.admin_approval_date)}
                    helperText={formik.touched.admin_approval_date && formik.errors.admin_approval_date}
                    sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Approval Value (Rs.) *</FormLabel>
                <TextField
                    placeholder="Enter Value" fullWidth size="small" type="number"
                    {...formik.getFieldProps("admin_approval_value")}
                    error={formik.touched.admin_approval_value && Boolean(formik.errors.admin_approval_value)}
                    helperText={formik.touched.admin_approval_value && formik.errors.admin_approval_value}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Approved By — Name *</FormLabel>
                <TextField
                    placeholder="Enter Name" fullWidth size="small"
                    {...formik.getFieldProps("approved_by_name")}
                    error={formik.touched.approved_by_name && Boolean(formik.errors.approved_by_name)}
                    helperText={formik.touched.approved_by_name && formik.errors.approved_by_name}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Approved By — Designation *</FormLabel>
                <TextField
                    placeholder="Enter Designation" fullWidth size="small"
                    {...formik.getFieldProps("approved_by_designation")}
                    error={formik.touched.approved_by_designation && Boolean(formik.errors.approved_by_designation)}
                    helperText={formik.touched.approved_by_designation && formik.errors.approved_by_designation}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 12 }}>
                <FormLabel sx={labelStyles}>Admin Approval Remark</FormLabel>
                <TextField
                    placeholder="Enter Remarks" fullWidth size="small"
                    {...formik.getFieldProps("admin_approval_remark")}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <SectionHeader title="Tender Details" />

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Tender Published In *</FormLabel>
                <TextField
                    placeholder="Newspaper / Portal name" fullWidth size="small"
                    {...formik.getFieldProps("tender_published_in")}
                    error={formik.touched.tender_published_in && Boolean(formik.errors.tender_published_in)}
                    helperText={formik.touched.tender_published_in && formik.errors.tender_published_in}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Published Date *</FormLabel>
                <TextField
                    type="date" fullWidth size="small"
                    {...formik.getFieldProps("tender_published_date")}
                    error={formik.touched.tender_published_date && Boolean(formik.errors.tender_published_date)}
                    helperText={formik.touched.tender_published_date && formik.errors.tender_published_date}
                    sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>No. of Participants *</FormLabel>
                <TextField
                    placeholder="Enter Count" fullWidth size="small" type="number"
                    {...formik.getFieldProps("no_of_participants")}
                    error={formik.touched.no_of_participants && Boolean(formik.errors.no_of_participants)}
                    helperText={formik.touched.no_of_participants && formik.errors.no_of_participants}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Tender Remark</FormLabel>
                <TextField
                    placeholder="Enter Remarks" fullWidth size="small"
                    {...formik.getFieldProps("tender_remark")}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <SectionHeader title="Tender Committee Approval" />

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Approval No. *</FormLabel>
                <TextField
                    placeholder="Enter No." fullWidth size="small"
                    {...formik.getFieldProps("tender_committee_approval_no")}
                    error={formik.touched.tender_committee_approval_no && Boolean(formik.errors.tender_committee_approval_no)}
                    helperText={formik.touched.tender_committee_approval_no && formik.errors.tender_committee_approval_no}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Approval Date *</FormLabel>
                <TextField
                    type="date" fullWidth size="small"
                    {...formik.getFieldProps("tender_committee_approval_date")}
                    error={formik.touched.tender_committee_approval_date && Boolean(formik.errors.tender_committee_approval_date)}
                    helperText={formik.touched.tender_committee_approval_date && formik.errors.tender_committee_approval_date}
                    sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Value Approved by Tender Committee (Rs.) *</FormLabel>
                <TextField
                    placeholder="Enter Value" fullWidth size="small" type="number"
                    {...formik.getFieldProps("value_approved_by_tender_committee")}
                    error={formik.touched.value_approved_by_tender_committee && Boolean(formik.errors.value_approved_by_tender_committee)}
                    helperText={formik.touched.value_approved_by_tender_committee && formik.errors.value_approved_by_tender_committee}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Headed By *</FormLabel>
                <TextField
                    placeholder="Enter Name / Designation" fullWidth size="small"
                    {...formik.getFieldProps("headed_by")}
                    error={formik.touched.headed_by && Boolean(formik.errors.headed_by)}
                    helperText={formik.touched.headed_by && formik.errors.headed_by}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <SectionHeader title="Selected Consultant" />

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Selected Consultant Name *</FormLabel>
                <TextField
                    placeholder="Enter Consultant Name" fullWidth size="small"
                    {...formik.getFieldProps("selected_consultant_name")}
                    error={formik.touched.selected_consultant_name && Boolean(formik.errors.selected_consultant_name)}
                    helperText={formik.touched.selected_consultant_name && formik.errors.selected_consultant_name}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Reason for Selection *</FormLabel>
                <TextField
                    placeholder="Justify the selection" fullWidth size="small"
                    {...formik.getFieldProps("reason_for_selection")}
                    error={formik.touched.reason_for_selection && Boolean(formik.errors.reason_for_selection)}
                    helperText={formik.touched.reason_for_selection && formik.errors.reason_for_selection}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>PAN No. *</FormLabel>
                <TextField
                    placeholder="Enter PAN" fullWidth size="small"
                    {...formik.getFieldProps("pan_no")}
                    error={formik.touched.pan_no && Boolean(formik.errors.pan_no)}
                    helperText={formik.touched.pan_no && formik.errors.pan_no}
                    sx={MasterTextFieldStyles}
                    inputProps={{ style: { textTransform: "uppercase" } }}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>TIN No. / ST No.</FormLabel>
                <TextField
                    placeholder="Enter TIN / ST No." fullWidth size="small"
                    {...formik.getFieldProps("tin_st_no")}
                    sx={MasterTextFieldStyles}
                />
            </Grid>
        </Grid>
    );

    // ── STEP 2: AGREEMENT & BILL ────────────────────────────────────────────
    const renderAgreementAndBill = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Agreement & Work Order" />

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Agreement No. *</FormLabel>
                <TextField
                    placeholder="Enter No." fullWidth size="small"
                    {...formik.getFieldProps("agreement_no")}
                    error={formik.touched.agreement_no && Boolean(formik.errors.agreement_no)}
                    helperText={formik.touched.agreement_no && formik.errors.agreement_no}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Agreement Date *</FormLabel>
                <TextField
                    type="date" fullWidth size="small"
                    {...formik.getFieldProps("agreement_date")}
                    error={formik.touched.agreement_date && Boolean(formik.errors.agreement_date)}
                    helperText={formik.touched.agreement_date && formik.errors.agreement_date}
                    sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Agreement Value (Rs.) *</FormLabel>
                <TextField
                    placeholder="Enter Value" fullWidth size="small" type="number"
                    {...formik.getFieldProps("agreement_value")}
                    error={formik.touched.agreement_value && Boolean(formik.errors.agreement_value)}
                    helperText={formik.touched.agreement_value && formik.errors.agreement_value}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Work Order No. *</FormLabel>
                <TextField
                    placeholder="Enter No." fullWidth size="small"
                    {...formik.getFieldProps("work_order_no")}
                    error={formik.touched.work_order_no && Boolean(formik.errors.work_order_no)}
                    helperText={formik.touched.work_order_no && formik.errors.work_order_no}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Work Order Date *</FormLabel>
                <TextField
                    type="date" fullWidth size="small"
                    {...formik.getFieldProps("work_order_date")}
                    error={formik.touched.work_order_date && Boolean(formik.errors.work_order_date)}
                    helperText={formik.touched.work_order_date && formik.errors.work_order_date}
                    sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }}
                />
            </Grid>

            <SectionHeader title="Current Bill" />

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Bill No. *</FormLabel>
                <TextField
                    placeholder="Enter Bill No." fullWidth size="small"
                    {...formik.getFieldProps("bill_no")}
                    error={formik.touched.bill_no && Boolean(formik.errors.bill_no)}
                    helperText={formik.touched.bill_no && formik.errors.bill_no}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Bill Amount (Rs.) *</FormLabel>
                <TextField
                    placeholder="Enter Amount" fullWidth size="small" type="number"
                    {...formik.getFieldProps("bill_amount")}
                    error={formik.touched.bill_amount && Boolean(formik.errors.bill_amount)}
                    helperText={formik.touched.bill_amount && formik.errors.bill_amount}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <SectionHeader title="Penal Provision" />

            <Grid size={{ xs: 12 }}>
                <FormLabel sx={labelStyles}>Penal Provision as per Agreement *</FormLabel>
                <TextField
                    placeholder="Describe penal provision as per the consultancy agreement"
                    fullWidth size="small" multiline rows={3}
                    {...formik.getFieldProps("penal_provision")}
                    error={formik.touched.penal_provision && Boolean(formik.errors.penal_provision)}
                    helperText={formik.touched.penal_provision && formik.errors.penal_provision}
                    sx={MasterTextFieldStyles}
                />
            </Grid>
        </Grid>
    );

    // ── STEP 3: PREVIOUS BILLS ──────────────────────────────────────────────
    const renderPreviousBills = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Details of Previous Bill and Payment" />

            <Grid size={{ xs: 12 }}>
                <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: "12px" }}>
                    <Table size="small">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: "#f1f5f9" }}>
                                {["Bill No. *", "Note Sheet No. *", "Bill Amount (Rs.) *", "Gross Payment (Rs.) *", "Deduction (Rs.) *", "Net Payment (Rs.) *", "Action"].map((h) => (
                                    <TableCell key={h} sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>{h}</TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {formik.values.previous_bill_entries.map((_, index) => (
                                <TableRow key={index}>
                                    {(["bill_no", "note_sheet_no"] as const).map((field) => (
                                        <TableCell key={field}>
                                            <TextField
                                                placeholder={field === "bill_no" ? "Bill No." : "Note Sheet No."}
                                                size="small" fullWidth
                                                {...formik.getFieldProps(`previous_bill_entries[${index}].${field}`)}
                                                error={
                                                    (formik.touched.previous_bill_entries as any)?.[index]?.[field] &&
                                                    Boolean((formik.errors.previous_bill_entries as any)?.[index]?.[field])
                                                }
                                                helperText={
                                                    (formik.touched.previous_bill_entries as any)?.[index]?.[field] &&
                                                    (formik.errors.previous_bill_entries as any)?.[index]?.[field]
                                                }
                                                sx={MasterTextFieldStyles}
                                            />
                                        </TableCell>
                                    ))}
                                    {(["bill_amount", "gross_payment", "deduction", "net_payment"] as const).map((field) => (
                                        <TableCell key={field}>
                                            <TextField
                                                placeholder="0.00" size="small" fullWidth type="number"
                                                {...formik.getFieldProps(`previous_bill_entries[${index}].${field}`)}
                                                error={
                                                    (formik.touched.previous_bill_entries as any)?.[index]?.[field] &&
                                                    Boolean((formik.errors.previous_bill_entries as any)?.[index]?.[field])
                                                }
                                                helperText={
                                                    (formik.touched.previous_bill_entries as any)?.[index]?.[field] &&
                                                    (formik.errors.previous_bill_entries as any)?.[index]?.[field]
                                                }
                                                sx={MasterTextFieldStyles}
                                            />
                                        </TableCell>
                                    ))}
                                    <TableCell>
                                        {formik.values.previous_bill_entries.length > 1 && (
                                            <IconButton
                                                size="small"
                                                onClick={() => {
                                                    const updated = formik.values.previous_bill_entries.filter((_, i) => i !== index);
                                                    formik.setFieldValue("previous_bill_entries", updated);
                                                }}
                                                sx={{ color: "#ef4444" }}
                                            >
                                                <RemoveCircleOutline fontSize="small" />
                                            </IconButton>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>

                <Button
                    variant="outlined"
                    startIcon={<Add />}
                    onClick={() =>
                        formik.setFieldValue("previous_bill_entries", [
                            ...formik.values.previous_bill_entries,
                            { bill_no: "", note_sheet_no: "", bill_amount: "", gross_payment: "", deduction: "", net_payment: "" },
                        ])
                    }
                    sx={{ mt: 1.5, borderRadius: "8px", textTransform: "none", borderColor: "#4F46E5", color: "#4F46E5" }}
                >
                    Add Previous Bill Row
                </Button>
            </Grid>

            <Grid size={{ xs: 12 }}>
                <FormLabel sx={labelStyles}>Comments on Previous Payment (if any) *</FormLabel>
                <TextField
                    placeholder="Enter comments on previous payment"
                    fullWidth size="small" multiline rows={3}
                    {...formik.getFieldProps("comment_on_previous_payment")}
                    error={formik.touched.comment_on_previous_payment && Boolean(formik.errors.comment_on_previous_payment)}
                    helperText={formik.touched.comment_on_previous_payment && formik.errors.comment_on_previous_payment}
                    sx={MasterTextFieldStyles}
                />
            </Grid>
        </Grid>
    );

    // ── STEP 4: VERIFICATION CHECKLIST ──────────────────────────────────────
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

    // ── STEP 5: BILL COMPUTATION ────────────────────────────────────────────
    const renderBillComputation = () => {
        const highlightedHeads = [
            "Gross Amount as approved by Auditor / Accounts Officer exclusive of GST",
            "Net Amount Payable for Payment",
            "Net Amount Eligible for Payment",
        ];

        return (
            <Grid container spacing={2}>
                <SectionHeader title="Bill Detail Computation" />

                <Grid size={{ xs: 12 }}>
                    <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: "12px" }}>
                        <Table size="small">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: "#f1f5f9" }}>
                                    <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569", width: "9%" }}>Type</TableCell>
                                    <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>Head</TableCell>
                                    <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569", width: "15%" }}>Rate</TableCell>
                                    <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569", width: "18%" }}>Amount (Rs.)</TableCell>
                                    <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569", width: "22%" }}>Remark</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {formik.values.bill_detail_entries.map((entry, index) => {
                                    const isHighlighted = highlightedHeads.includes(entry.head);
                                    return (
                                        <TableRow
                                            key={index}
                                            sx={{
                                                backgroundColor: isHighlighted ? "#eff6ff" : "inherit",
                                                "&:hover": { backgroundColor: isHighlighted ? "#dbeafe" : "#f8fafc" },
                                            }}
                                        >
                                            <TableCell>
                                                <Typography
                                                    variant="caption"
                                                    sx={{
                                                        fontWeight: 700,
                                                        color: typeColor[entry.type],
                                                        fontSize: "0.72rem",
                                                    }}
                                                >
                                                    {typeLabel[entry.type]}
                                                </Typography>
                                            </TableCell>
                                            <TableCell
                                                sx={{
                                                    fontSize: "0.82rem",
                                                    color: "#334155",
                                                    fontWeight: isHighlighted ? 700 : 400,
                                                }}
                                            >
                                                {entry.head}
                                            </TableCell>
                                            <TableCell>
                                                {!entry.isReadOnly ? (
                                                    <TextField
                                                        placeholder="Rate" size="small" fullWidth type="number"
                                                        {...formik.getFieldProps(`bill_detail_entries[${index}].rate`)}
                                                        sx={MasterTextFieldStyles}
                                                    />
                                                ) : (
                                                    <Typography variant="body2" sx={{ color: "#94a3b8", fontSize: "0.78rem" }}>—</Typography>
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                <TextField
                                                    placeholder="0.00" size="small" fullWidth type="number"
                                                    {...formik.getFieldProps(`bill_detail_entries[${index}].amount`)}
                                                    sx={MasterTextFieldStyles}
                                                    InputProps={{ readOnly: entry.isReadOnly }}
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <TextField
                                                    placeholder="Remark" size="small" fullWidth
                                                    {...formik.getFieldProps(`bill_detail_entries[${index}].remark`)}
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

    // ── STEP 6: BOOKS & TRACKING ────────────────────────────────────────────
    const renderBooksAndTracking = () => (
        <Grid container spacing={2}>
            <SectionHeader title="C. Books of Accounts to be Updated" />

            <Grid size={{ xs: 12 }}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: "12px" }}>
                    <Grid container spacing={1}>
                        {[
                            { field: "books_cheque_register", label: "1. Cheque Issue Register" },
                            { field: "books_cash_book", label: "2. Cash Book" },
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
                                    label={<Typography variant="body2" sx={{ color: "#334155" }}>{item.label}</Typography>}
                                />
                            </Grid>
                        ))}
                    </Grid>
                </Paper>
            </Grid>

            <SectionHeader title="D. Documents to be Collected from Supplier" />

            <Grid size={{ xs: 12 }}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: "12px" }}>
                    <Grid container spacing={1}>
                        {[
                            { field: "docs_invoice", label: "1. Invoice" },
                            { field: "docs_attendance_sheet", label: "2. Attendance Sheet (if payment is attendance based)" },
                            {
                                field: "docs_agreed_deliverables",
                                label: "3. Agreed Deliverables within due date, otherwise penalty will be applicable as per applicable norms",
                            },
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
                                    label={<Typography variant="body2" sx={{ color: "#334155" }}>{item.label}</Typography>}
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

    // ── RENDER ──────────────────────────────────────────────────────────────
    return (
        <FormikProvider value={formik}>
            <PageContent>
                <PageHead
                    primary="Checklist for Payment of Consultancy Bill"
                    back={<DescriptionOutlined />}
                    secondary={
                        <Button
                            variant="contained"
                            startIcon={
                                formik.isSubmitting
                                    ? <CircularProgress size={18} color="inherit" />
                                    : <Save />
                            }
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

export default ConsultancyChecklist;