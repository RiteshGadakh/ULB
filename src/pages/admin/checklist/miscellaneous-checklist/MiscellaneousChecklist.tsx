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
export interface BillEntry {
    bill_no_date: string;
    selected_supplier_tin: string;
    gross_bill_amount: number | string;
    taxes_other_adjustments: number | string;
    net_bill_amount: number | string;
    advance_if_any: number | string;
    stock_register_updated: string;
    source_of_fund: string;
}

export interface MiscVerificationItem {
    response: string;
    remark: string;
}

export interface MiscellaneousChecklistFormValues {
    // ── Basic Details ──
    name_of_ulb: string;
    month: string;
    financial_year: string;
    note_sheet_no: string;
    note_sheet_date: string;
    prepared_by: string;
    zone_dept: string;
    work_file_no: string;

    // ── Work / Purchase Details ──
    purchase_or_rent: string;          // "Purchase" | "Rent"
    name_of_work: string;
    detail_of_inventories: string;
    demand_raised_by: string;
    total_estimated_amount: number | string;
    sanctioned_by: string;
    sanctioned_amount: number | string;
    mode_of_purchase_csidc: boolean;
    mode_of_purchase_quotation: boolean;

    // ── Bill Entries (dynamic rows) ──
    bill_entries: BillEntry[];
    comment_on_previous_payment: string;

    // ── Verification Checklist ──
    verification_items: MiscVerificationItem[];

    // ── C. Books of Accounts ──
    books_stock_register: boolean;
    books_cheque_register: boolean;
    books_cash_book: boolean;
    books_work_file: boolean;
    books_grant_register: boolean;

    // ── D. Documents from Supplier ──
    docs_invoice: boolean;

    // ── Bill Tracking ──
    date_of_bill_received: string;
    date_of_bill_received_from: string;
    date_of_bill_forwarded: string;
    date_of_bill_forwarded_to: string;
    result: string;
    reason: string;
    auditor_sign: boolean;
    major_clause_note_sheet: string;
}

// ========== OPTIONS ==========
const Options = {
    resultOptions: ["Pass", "Return", "Reject"],
    yesNoOptions: ["Yes", "No", "N/A"],
    purchaseRentOptions: ["Purchase", "Rent"],
};

// ========== VERIFICATION CHECKLIST (from Excel rows 15–19) ==========
const VERIFICATION_ITEMS = [
    { sno: "1", label: "Whether annual demand of the item is less than Rs 5,000" },
    { sno: "2", label: "Whether Industries registered as Small-Scale Industrial Units were given priority as per rules" },
    { sno: "3", label: "Whether payment is likely to be made within 20 days of invoice / goods received" },
    { sno: "4", label: "In case of late payment without reason, interest at prevailing bank rate to be paid along with payment" },
    { sno: "5", label: "Prepare Calculation in Prescribed excel sheet" },
];

// ========== STEPS ==========
const STEPS = [
    "Basic Details",
    "Work / Purchase Details",
    "Bill Entries",
    "Verification Checklist",
    "Books & Documents",
    "Bill Tracking",
];

// ========== HELPERS ==========
const defaultBillEntry = (): BillEntry => ({
    bill_no_date: "",
    selected_supplier_tin: "",
    gross_bill_amount: "",
    taxes_other_adjustments: "",
    net_bill_amount: "",
    advance_if_any: "",
    stock_register_updated: "",
    source_of_fund: "",
});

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
const MiscellaneousChecklist = () => {
    const dispatch = useDispatch();
    const [activeStep, setActiveStep] = useState(0);

    // ── Validation Schema ──
    const validationSchema = Yup.object({
        // Basic Details
        name_of_ulb: Yup.string().required("Name of ULB is required"),
        month: Yup.string().required("Month is required"),
        financial_year: Yup.string().required("Financial Year is required"),
        note_sheet_no: Yup.string().required("Note Sheet No. is required"),
        note_sheet_date: Yup.string().required("Note Sheet Date is required"),
        prepared_by: Yup.string().required("Prepared By is required"),
        zone_dept: Yup.string().required("Zone / Department is required"),
        work_file_no: Yup.string().required("Work File No. is required"),

        // Work / Purchase Details
        purchase_or_rent: Yup.string().required("Purchase / Rent is required"),
        name_of_work: Yup.string().required("Name of Work is required"),
        detail_of_inventories: Yup.string().required("Detail of Inventories is required"),
        demand_raised_by: Yup.string().required("Demand Raised By is required"),
        total_estimated_amount: Yup.number()
            .typeError("Must be a number")
            .min(0, "Cannot be negative")
            .required("Total Estimated Amount is required"),
        sanctioned_by: Yup.string().required("Sanctioned By is required"),
        sanctioned_amount: Yup.number()
            .typeError("Must be a number")
            .min(0, "Cannot be negative")
            .required("Sanctioned Amount is required"),

        // Bill Entries
        bill_entries: Yup.array()
            .of(
                Yup.object({
                    bill_no_date: Yup.string().required("Bill No. & Date is required"),
                    selected_supplier_tin: Yup.string().required("Supplier & TIN No. is required"),
                    gross_bill_amount: Yup.number()
                        .typeError("Must be a number")
                        .min(0, "Cannot be negative")
                        .required("Gross Bill Amount is required"),
                    taxes_other_adjustments: Yup.number()
                        .typeError("Must be a number")
                        .required("Taxes & Adjustments is required"),
                    net_bill_amount: Yup.number()
                        .typeError("Must be a number")
                        .min(0, "Cannot be negative")
                        .required("Net Bill Amount is required"),
                    advance_if_any: Yup.number()
                        .typeError("Must be a number")
                        .min(0, "Cannot be negative")
                        .required("Advance (if any) is required"),
                    stock_register_updated: Yup.string().required("Stock Register Updated status is required"),
                    source_of_fund: Yup.string().required("Source of Fund is required"),
                })
            )
            .min(1, "At least one bill entry is required"),
        comment_on_previous_payment: Yup.string().required("Comment on previous payment is required"),

        // Verification Checklist
        verification_items: Yup.array().of(
            Yup.object({
                response: Yup.string().required("Response is required"),
            })
        ),

        // Bill Tracking
        date_of_bill_received: Yup.string().required("Date of Bill Received is required"),
        date_of_bill_received_from: Yup.string().required("Received From is required"),
        date_of_bill_forwarded: Yup.string().required("Date of Bill Forwarded is required"),
        date_of_bill_forwarded_to: Yup.string().required("Forwarded To is required"),
        result: Yup.string().required("Result is required"),
        reason: Yup.string().required("Reason is required"),
        major_clause_note_sheet: Yup.string().required("Major Clause in Note Sheet is required"),
    });

    const formik = useFormik<MiscellaneousChecklistFormValues>({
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

            purchase_or_rent: "",
            name_of_work: "",
            detail_of_inventories: "",
            demand_raised_by: "",
            total_estimated_amount: "",
            sanctioned_by: "",
            sanctioned_amount: "",
            mode_of_purchase_csidc: false,
            mode_of_purchase_quotation: false,

            bill_entries: [defaultBillEntry()],
            comment_on_previous_payment: "",

            verification_items: VERIFICATION_ITEMS.map(() => ({ response: "", remark: "" })),

            books_stock_register: false,
            books_cheque_register: false,
            books_cash_book: false,
            books_work_file: false,
            books_grant_register: false,

            docs_invoice: false,

            date_of_bill_received: "",
            date_of_bill_received_from: "",
            date_of_bill_forwarded: "",
            date_of_bill_forwarded_to: "",
            result: "",
            reason: "",
            auditor_sign: false,
            major_clause_note_sheet: "",
        },
        validationSchema,
        onSubmit: async (values) => {
            try {
                console.log("Misc Checklist values:", values);
                dispatch(showSnackbar({ type: "success", message: "Miscellaneous Payment Checklist saved successfully" }));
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
            case 1: return renderWorkPurchaseDetails();
            case 2: return renderBillEntries();
            case 3: return renderVerificationChecklist();
            case 4: return renderBooksAndDocuments();
            case 5: return renderBillTracking();
            default: return null;
        }
    };

    // ═══════════════════════════════════════════
    // STEP 0 — Basic Details
    // ═══════════════════════════════════════════
    const renderBasicDetails = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Checklist for Miscellaneous Payment — Basic Details" />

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

    // ═══════════════════════════════════════════
    // STEP 1 — Work / Purchase Details
    // ═══════════════════════════════════════════
    const renderWorkPurchaseDetails = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Work / Purchase Details" />

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Purchase / Rent *</FormLabel>
                <Autocomplete
                    options={Options.purchaseRentOptions}
                    value={formik.values.purchase_or_rent || ""}
                    onChange={(_, val) => formik.setFieldValue("purchase_or_rent", val || "")}
                    renderInput={(params) => (
                        <TextField
                            {...params} placeholder="Select" size="small"
                            error={formik.touched.purchase_or_rent && Boolean(formik.errors.purchase_or_rent)}
                            helperText={formik.touched.purchase_or_rent && formik.errors.purchase_or_rent}
                            sx={MasterTextFieldStyles}
                        />
                    )}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 5 }}>
                <FormLabel sx={labelStyles}>Name of Work *</FormLabel>
                <TextField
                    placeholder="Enter Name of Work" fullWidth size="small"
                    {...formik.getFieldProps("name_of_work")}
                    error={formik.touched.name_of_work && Boolean(formik.errors.name_of_work)}
                    helperText={formik.touched.name_of_work && formik.errors.name_of_work}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Detail of Inventories *</FormLabel>
                <TextField
                    placeholder="Enter Inventory Details" fullWidth size="small"
                    {...formik.getFieldProps("detail_of_inventories")}
                    error={formik.touched.detail_of_inventories && Boolean(formik.errors.detail_of_inventories)}
                    helperText={formik.touched.detail_of_inventories && formik.errors.detail_of_inventories}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Demand Raised By *</FormLabel>
                <TextField
                    placeholder="Enter Name / Dept." fullWidth size="small"
                    {...formik.getFieldProps("demand_raised_by")}
                    error={formik.touched.demand_raised_by && Boolean(formik.errors.demand_raised_by)}
                    helperText={formik.touched.demand_raised_by && formik.errors.demand_raised_by}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Total Estimated Amount (Rs.) *</FormLabel>
                <TextField
                    placeholder="0.00" fullWidth size="small" type="number"
                    {...formik.getFieldProps("total_estimated_amount")}
                    error={formik.touched.total_estimated_amount && Boolean(formik.errors.total_estimated_amount)}
                    helperText={formik.touched.total_estimated_amount && formik.errors.total_estimated_amount}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Sanctioned By *</FormLabel>
                <TextField
                    placeholder="Enter Authority Name" fullWidth size="small"
                    {...formik.getFieldProps("sanctioned_by")}
                    error={formik.touched.sanctioned_by && Boolean(formik.errors.sanctioned_by)}
                    helperText={formik.touched.sanctioned_by && formik.errors.sanctioned_by}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Sanctioned Amount (Rs.) *</FormLabel>
                <TextField
                    placeholder="0.00" fullWidth size="small" type="number"
                    {...formik.getFieldProps("sanctioned_amount")}
                    error={formik.touched.sanctioned_amount && Boolean(formik.errors.sanctioned_amount)}
                    helperText={formik.touched.sanctioned_amount && formik.errors.sanctioned_amount}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <SectionHeader title="Mode of Purchase" />

            <Grid size={{ xs: 12 }}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: "12px" }}>
                    <Typography variant="body2" sx={{ color: "#64748b", mb: 1, fontSize: "0.82rem" }}>
                        Mark (✓) applicable mode(s):
                    </Typography>
                    <Grid container spacing={1}>
                        {[
                            { field: "mode_of_purchase_csidc", label: "CSIDC" },
                            { field: "mode_of_purchase_quotation", label: "Quotation" },
                        ].map((item) => (
                            <Grid size={{ xs: 12, md: 4 }} key={item.field}>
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

    // ═══════════════════════════════════════════
    // STEP 2 — Bill Entries
    // ═══════════════════════════════════════════
    const renderBillEntries = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Bill Entries" />

            <Grid size={{ xs: 12 }}>
                <Box sx={{ overflowX: "auto" }}>
                    <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: "12px", minWidth: 1300 }}>
                        <Table size="small">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: "#f1f5f9" }}>
                                    {[
                                        "Bill No. & Date *",
                                        "Selected Supplier & TIN No. *",
                                        "Gross Bill Amount (Rs.) *",
                                        "Taxes & Other Adjustments *",
                                        "Net Bill Amount (Rs.) *",
                                        "Advance, if any *",
                                        "Stock Register Updated *",
                                        "Source of Fund *",
                                        "Comment on Previous Payment",
                                        "Action",
                                    ].map((col) => (
                                        <TableCell
                                            key={col}
                                            sx={{ fontWeight: 700, fontSize: "0.75rem", color: "#475569", whiteSpace: "nowrap" }}
                                        >
                                            {col}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {formik.values.bill_entries.map((_, index) => {
                                    const touched = (formik.touched.bill_entries as any)?.[index];
                                    const errors = (formik.errors.bill_entries as any)?.[index];
                                    const fp = (field: keyof BillEntry) =>
                                        formik.getFieldProps(`bill_entries[${index}].${field}`);

                                    return (
                                        <TableRow key={index}>
                                            {/* Bill No. & Date */}
                                            <TableCell sx={{ minWidth: 150 }}>
                                                <TextField
                                                    placeholder="e.g., INV-001 / 01-Apr-25"
                                                    size="small" fullWidth
                                                    {...fp("bill_no_date")}
                                                    error={touched?.bill_no_date && Boolean(errors?.bill_no_date)}
                                                    helperText={touched?.bill_no_date && errors?.bill_no_date}
                                                    sx={MasterTextFieldStyles}
                                                />
                                            </TableCell>

                                            {/* Supplier & TIN */}
                                            <TableCell sx={{ minWidth: 180 }}>
                                                <TextField
                                                    placeholder="Supplier Name / TIN No."
                                                    size="small" fullWidth
                                                    {...fp("selected_supplier_tin")}
                                                    error={touched?.selected_supplier_tin && Boolean(errors?.selected_supplier_tin)}
                                                    helperText={touched?.selected_supplier_tin && errors?.selected_supplier_tin}
                                                    sx={MasterTextFieldStyles}
                                                />
                                            </TableCell>

                                            {/* Gross Bill Amount */}
                                            <TableCell sx={{ minWidth: 140 }}>
                                                <TextField
                                                    placeholder="0.00" size="small" fullWidth type="number"
                                                    {...fp("gross_bill_amount")}
                                                    error={touched?.gross_bill_amount && Boolean(errors?.gross_bill_amount)}
                                                    helperText={touched?.gross_bill_amount && errors?.gross_bill_amount}
                                                    sx={MasterTextFieldStyles}
                                                />
                                            </TableCell>

                                            {/* Taxes & Adjustments */}
                                            <TableCell sx={{ minWidth: 140 }}>
                                                <TextField
                                                    placeholder="0.00" size="small" fullWidth type="number"
                                                    {...fp("taxes_other_adjustments")}
                                                    error={touched?.taxes_other_adjustments && Boolean(errors?.taxes_other_adjustments)}
                                                    helperText={touched?.taxes_other_adjustments && errors?.taxes_other_adjustments}
                                                    sx={MasterTextFieldStyles}
                                                />
                                            </TableCell>

                                            {/* Net Bill Amount */}
                                            <TableCell sx={{ minWidth: 140 }}>
                                                <TextField
                                                    placeholder="0.00" size="small" fullWidth type="number"
                                                    {...fp("net_bill_amount")}
                                                    error={touched?.net_bill_amount && Boolean(errors?.net_bill_amount)}
                                                    helperText={touched?.net_bill_amount && errors?.net_bill_amount}
                                                    sx={MasterTextFieldStyles}
                                                />
                                            </TableCell>

                                            {/* Advance */}
                                            <TableCell sx={{ minWidth: 120 }}>
                                                <TextField
                                                    placeholder="0.00" size="small" fullWidth type="number"
                                                    {...fp("advance_if_any")}
                                                    error={touched?.advance_if_any && Boolean(errors?.advance_if_any)}
                                                    helperText={touched?.advance_if_any && errors?.advance_if_any}
                                                    sx={MasterTextFieldStyles}
                                                />
                                            </TableCell>

                                            {/* Stock Register Updated */}
                                            <TableCell sx={{ minWidth: 150 }}>
                                                <Autocomplete
                                                    options={Options.yesNoOptions}
                                                    value={formik.values.bill_entries[index]?.stock_register_updated || ""}
                                                    onChange={(_, val) =>
                                                        formik.setFieldValue(`bill_entries[${index}].stock_register_updated`, val || "")
                                                    }
                                                    renderInput={(params) => (
                                                        <TextField
                                                            {...params} placeholder="Select" size="small"
                                                            error={touched?.stock_register_updated && Boolean(errors?.stock_register_updated)}
                                                            helperText={touched?.stock_register_updated && errors?.stock_register_updated}
                                                            sx={MasterTextFieldStyles}
                                                        />
                                                    )}
                                                />
                                            </TableCell>

                                            {/* Source of Fund */}
                                            <TableCell sx={{ minWidth: 150 }}>
                                                <TextField
                                                    placeholder="e.g., Municipal Fund"
                                                    size="small" fullWidth
                                                    {...fp("source_of_fund")}
                                                    error={touched?.source_of_fund && Boolean(errors?.source_of_fund)}
                                                    helperText={touched?.source_of_fund && errors?.source_of_fund}
                                                    sx={MasterTextFieldStyles}
                                                />
                                            </TableCell>

                            {/* Comment on previous payment */}
                            <Grid size={{ xs: 12 }}>
                               
                                <TextField
                                    placeholder="Enter comment on previous payment" fullWidth size="small" multiline rows={2}
                                    {...formik.getFieldProps("comment_on_previous_payment")}
                                    error={formik.touched.comment_on_previous_payment && Boolean(formik.errors.comment_on_previous_payment)}
                                    helperText={formik.touched.comment_on_previous_payment && formik.errors.comment_on_previous_payment}
                                    sx={MasterTextFieldStyles}
                                />
                            </Grid>
                                            {/* Action */}
                                            <TableCell>
                                                <IconButton
                                                    size="small"
                                                    color="error"
                                                    disabled={formik.values.bill_entries.length === 1}
                                                    onClick={() => {
                                                        const updated = formik.values.bill_entries.filter((_, i) => i !== index);
                                                        formik.setFieldValue("bill_entries", updated);
                                                    }}
                                                >
                                                    <RemoveCircleOutline fontSize="small" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>
            </Grid>

            {/* Add Row */}
            <Grid size={{ xs: 12 }}>
                <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Add />}
                    onClick={() =>
                        formik.setFieldValue("bill_entries", [...formik.values.bill_entries, defaultBillEntry()])
                    }
                    sx={{ borderRadius: "8px", textTransform: "none" }}
                >
                    Add Bill Entry
                </Button>
            </Grid>

            {/* Totals row (read-only computed) */}
            <Grid size={{ xs: 12 }}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: "12px", backgroundColor: "#f8fafc" }}>
                    <Grid container spacing={2}>
                        {[
                            {
                                label: "Total Gross Bill Amount",
                                value: formik.values.bill_entries.reduce(
                                    (sum, e) => sum + (parseFloat(String(e.gross_bill_amount)) || 0), 0
                                ),
                            },
                            {
                                label: "Total Taxes & Adjustments",
                                value: formik.values.bill_entries.reduce(
                                    (sum, e) => sum + (parseFloat(String(e.taxes_other_adjustments)) || 0), 0
                                ),
                            },
                            {
                                label: "Total Net Bill Amount",
                                value: formik.values.bill_entries.reduce(
                                    (sum, e) => sum + (parseFloat(String(e.net_bill_amount)) || 0), 0
                                ),
                            },
                        ].map((item) => (
                            <Grid size={{ xs: 12, md: 4 }} key={item.label}>
                                <Typography variant="caption" sx={{ color: "#64748b", fontWeight: 600, display: "block" }}>
                                    {item.label}
                                </Typography>
                                <Typography variant="body1" sx={{ fontWeight: 700, color: "#1e293b" }}>
                                    ₹ {item.value.toFixed(2)}
                                </Typography>
                            </Grid>
                        ))}
                    </Grid>
                </Paper>
            </Grid>

        </Grid>
    );

    // ═══════════════════════════════════════════
    // STEP 3 — Verification Checklist
    // ═══════════════════════════════════════════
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
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569", width: 170 }}>Response *</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569", width: 220 }}>Remark</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {VERIFICATION_ITEMS.map((item, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ backgroundColor: index % 2 === 0 ? "#ffffff" : "#f8fafc" }}
                                >
                                    <TableCell sx={{ color: "#64748b", fontWeight: 600, fontSize: "0.85rem" }}>
                                        {item.sno}
                                    </TableCell>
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

    // ═══════════════════════════════════════════
    // STEP 4 — Books & Documents
    // ═══════════════════════════════════════════
    const renderBooksAndDocuments = () => (
        <Grid container spacing={2}>
            <SectionHeader title="C. Books of Accounts to be Updated" />

            <Grid size={{ xs: 12 }}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: "12px" }}>
                    <Grid container spacing={1}>
                        {[
                            { field: "books_stock_register",   label: "1. Stock Register" },
                            { field: "books_cheque_register",  label: "2. Cheque Issue Register" },
                            { field: "books_cash_book",        label: "3. Cash Book" },
                            { field: "books_work_file",        label: "4. Work File" },
                            { field: "books_grant_register",   label: "5. Grant Register (if applicable)" },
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

            <SectionHeader title="D. Documents to be Collected from Supplier" />

            <Grid size={{ xs: 12 }}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: "12px" }}>
                    <Grid container spacing={1}>
                        {[{ field: "docs_invoice", label: "1. Invoice" }].map((item) => (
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

    // ═══════════════════════════════════════════
    // STEP 5 — Bill Tracking
    // ═══════════════════════════════════════════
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

    // ═══════════════════════════════════════════
    // RENDER
    // ═══════════════════════════════════════════
    return (
        <FormikProvider value={formik}>
            <PageContent>
                <PageHead
                    primary="Checklist for Miscellaneous Payment"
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
                    {/* ── Stepper ── */}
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

                    {/* ── Step Content ── */}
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

                    {/* ── Navigation ── */}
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

export default MiscellaneousChecklist;