import { useFormik, FieldArray, FormikProvider } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";

import {
    TextField, Button, CircularProgress, Grid, FormLabel, Autocomplete,
    FormControlLabel, Checkbox, Box, Typography, Divider, IconButton,
    Card, Table, TableBody, TableRow, TableCell, TableHead, TableContainer,
    Paper, Stepper, Step, StepLabel, StepButton,

} from "@mui/material";
import {
    Add, RemoveCircleOutline, CheckCircleOutline, ArrowBack, ArrowForward,
    DescriptionOutlined, Save,
} from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";
import PageContent from "@components/common/page/PageContent";
import PageHead from "@components/common/page/PageHead";


// ========== INTERFACES ==========
export interface BillEntry {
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

export interface PaymentChecklistFormValues {
    name_of_ulb: string;
    month: string;
    financial_year: string;
    note_sheet_no: string;
    note_sheet_date: string;
    prepared_by: string;
    zone_dept: string;
    work_file_no: string;
    mode_of_purchase: string;
    name_of_work: string;
    name_of_inventories: string;
    estimated_amount: number | string;
    source_of_fund: string;
    remark_work: string;

    admin_approval_no: string;
    admin_approval_date: string;
    admin_approval_rs: number | string;
    admin_approved_by_name: string;
    admin_approved_by_designation: string;
    admin_approval_remark: string;

    tender_published_name: string;
    tender_published_date: string;
    newspaper_level: string;
    no_of_participants: number | string;
    tender_committee_no: string;
    tender_committee_date: string;
    value_approved_by_committee: number | string;
    headed_by: string;

    selected_supplier: string;
    supplier_class: string;
    reason_for_selection: string;
    pan_no: string;
    tin_no: string;

    agreement_no: string;
    agreement_date: string;
    agreement_value: number | string;
    purchase_order_no: string;
    purchase_order_date: string;
    demand_raised_by: string;
    demand_approved_by: string;
    demand_received_by: string;

    date_of_supply_po: string;
    actual_date_of_supply: string;
    extended_date_of_supply: string;
    extended_reason: string;
    penal_provision_agreement: string;
    emd_amount: number | string;
    emd_date: string;
    emd_bank: string;
    emd_fdr_no: string;

    bill_no: string;
    bill_date: string;
    bill_entries: BillEntry[];
    comment_on_previous_payment: string;

    verification_items: VerificationItem[];

    gross_amount_incl_taxes: number | string;
    gst_amount_initial: number | string;
    gross_amount_excl_gst: number | string;
    deduction_security_deposit: number | string;
    deduction_performance_deposit: number | string;
    deduction_it_tds: number | string;
    deduction_gst_tds: number | string;
    deduction_penalty_ld: number | string;
    deduction_advance_adjusted: number | string;
    adj_under_over_payment: number | string;
    difference_agreement_invoice: number | string;
    net_amount_eligible_before_gst: number | string;
    add_gst_amount: number | string;
    net_amount_eligible_final: number | string;

    book_stock_register: boolean;
    book_cheque_register: boolean;
    book_cash_book: boolean;
    book_work_file: boolean;
    book_grant_register: boolean;
    book_repair_maintenance: boolean;
    doc_invoice: boolean;
    doc_warranty_card: boolean;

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
    modeOfPurchaseOptions: ["CSIDC", "Quotation", "Tender"],
    newspaperLevelOptions: ["District", "State", "National"],
    resultOptions: ["Pass", "Return", "Reject"],
};

// ========== VERIFICATION CHECKLIST ITEMS ==========
const VERIFICATION_ITEMS_LIST = [
    { sno: "1.1", label: "Whether physical verification of inventories are proper." },
    { sno: "1.2", label: "Whether comparative statements prepared and approved by appropriate authority." },
    { sno: "1.3", label: "Whether copy of agreements/PO/tender for purchases more than Rs.1 lakh was inspected by the Auditor" },
    { sno: "1.4", label: "Whether earnest Money/Security Deposit is 3% or more of the estimated purchase value" },
    { sno: "1.5", label: "Whether Industries registered as Small-Scale Industrial Units were given priority as per rules" },
    { sno: "1.5.1", label: "If yes then whether they are given exemption from depositing EMD" },
    { sno: "1.6", label: "Whether important plant & machinery purchased from supplier registered with DGS&D" },
    { sno: "1.7", label: "Whether payment is likely to be made within 20 days of invoice/goods received" },
    { sno: "1.8", label: "Whether in case of late payment without reason, interest at prevailing bank rate to be paid along with payment" },
    { sno: "1.9", label: "Prepare Calculation in Prescribed excel sheet" },
];

// ========== STEPS ==========
const STEPS = [
    "Basic & Work Info",
    "Approvals & Tender",
    "Supplier & Agreement",
    "Supply & EMD",
    "Previous Payments",
    "Verification Checklist",
    "Bill Deductions",
    "Books & Documents",
    "Final Status",
];

// ========== HELPERS ==========
const numRequired = (label: string) =>
    Yup.number().typeError(`${label} must be a number`).min(0, `${label} cannot be negative`).required(`${label} is required`);

const strRequired = (label: string) =>
    Yup.string().required(`${label} is required`);

const dateRequired = (label: string) =>
    Yup.string().required(`${label} is required`);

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
const ProcurementChecklist = () => {

    const tableCellStyle = { 
        border: "1px solid rgba(224, 224, 224, 1)", 
        padding: "4px 8px",
        verticalAlign: "middle"
    };

    const headerCellStyle = {
        ...tableCellStyle,
        backgroundColor: "#f5f5f5", // Light grey for header consistency
        fontWeight: "bold",
        color: "#003366",
        textAlign: "center"
    };

    const dispatch = useDispatch();
    const [activeStep, setActiveStep] = useState(0);

    const formik = useFormik<PaymentChecklistFormValues>({
        initialValues: {
            name_of_ulb: "",
            month: "",
            financial_year: "",
            note_sheet_no: "",
            note_sheet_date: "",
            prepared_by: "",
            zone_dept: "",
            work_file_no: "",
            mode_of_purchase: "",
            name_of_work: "",
            name_of_inventories: "",
            estimated_amount: "",
            source_of_fund: "",
            remark_work: "",
            admin_approval_no: "",
            admin_approval_date: "",
            admin_approval_rs: "",
            admin_approved_by_name: "",
            admin_approved_by_designation: "",
            admin_approval_remark: "",
            tender_published_name: "",
            tender_published_date: "",
            newspaper_level: "",
            no_of_participants: "",
            tender_committee_no: "",
            tender_committee_date: "",
            value_approved_by_committee: "",
            headed_by: "",
            selected_supplier: "",
            supplier_class: "",
            reason_for_selection: "",
            pan_no: "",
            tin_no: "",
            agreement_no: "",
            agreement_date: "",
            agreement_value: "",
            purchase_order_no: "",
            purchase_order_date: "",
            demand_raised_by: "",
            demand_approved_by: "",
            demand_received_by: "",
            date_of_supply_po: "",
            actual_date_of_supply: "",
            extended_date_of_supply: "",
            extended_reason: "",
            penal_provision_agreement: "",
            emd_amount: "",
            emd_date: "",
            emd_bank: "",
            emd_fdr_no: "",
            bill_no: "",
            bill_date: "",
            bill_entries: [{ bill_no: "", note_sheet_no: "", bill_amount: "", gross_payment: "", deduction: "", net_payment: "" }],
            comment_on_previous_payment: "",
            verification_items: VERIFICATION_ITEMS_LIST.map(() => ({ response: "", remark: "" })),
            gross_amount_incl_taxes: "",
            gst_amount_initial: "",
            gross_amount_excl_gst: "",
            deduction_security_deposit: "",
            deduction_performance_deposit: "",
            deduction_it_tds: "",
            deduction_gst_tds: "",
            deduction_penalty_ld: "",
            deduction_advance_adjusted: "",
            adj_under_over_payment: "",
            difference_agreement_invoice: "",
            net_amount_eligible_before_gst: "",
            add_gst_amount: "",
            net_amount_eligible_final: "",
            book_stock_register: false,
            book_cheque_register: false,
            book_cash_book: false,
            book_work_file: false,
            book_grant_register: false,
            book_repair_maintenance: false,
            doc_invoice: false,
            doc_warranty_card: false,
            date_of_bill_received: "",
            date_of_bill_received_from: "",
            date_of_bill_forwarded: "",
            date_of_bill_forwarded_to: "",
            result: "",
            reason: "",
            auditor_sign: false,
            major_clause_note_sheet: "",
        },
        validationSchema: Yup.object({
            // Step 0 — Basic & Work Info
            name_of_ulb:        strRequired("Name of ULB"),
            month:              strRequired("Month"),
            financial_year:     strRequired("Financial Year"),
            note_sheet_no:      strRequired("Note Sheet No."),
            note_sheet_date:    dateRequired("Note Sheet Date"),
            prepared_by:        strRequired("Prepared By"),
            zone_dept:          strRequired("Zone / Department"),
            work_file_no:       strRequired("Work File No."),
            mode_of_purchase:   strRequired("Mode of Purchase"),
            name_of_work:       strRequired("Name of Work"),
            name_of_inventories: strRequired("Name of Inventories"),
            estimated_amount:   numRequired("Estimated Amount"),
            source_of_fund:     strRequired("Source of Fund"),

            // Step 1 — Admin Approval & Tender
            admin_approval_no:              strRequired("Admin Approval No."),
            admin_approval_date:            dateRequired("Admin Approval Date"),
            admin_approval_rs:              numRequired("Admin Approval Value"),
            admin_approved_by_name:         strRequired("Approved By (Name)"),
            admin_approved_by_designation:  strRequired("Approved By Designation"),
            tender_published_name:          strRequired("Tender Published In"),
            tender_published_date:          dateRequired("Tender Published Date"),
            newspaper_level:                strRequired("Newspaper Level"),
            no_of_participants:             numRequired("No. of Participants"),
            tender_committee_no:            strRequired("Tender Committee No."),
            tender_committee_date:          dateRequired("Committee Date"),
            value_approved_by_committee:    numRequired("Value Approved by Committee"),
            headed_by:                      strRequired("Headed By"),

            // Step 2 — Supplier & Agreement
            selected_supplier:      strRequired("Selected Supplier"),
            supplier_class:         strRequired("Supplier Class"),
            reason_for_selection:   strRequired("Reason for Selection"),
            pan_no:                 Yup.string()
                .matches(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Invalid PAN format (e.g. ABCDE1234F)")
                .required("PAN No. is required"),
            tin_no:                 strRequired("TIN No."),
            agreement_no:           strRequired("Agreement No."),
            agreement_date:         dateRequired("Agreement Date"),
            agreement_value:        numRequired("Agreement Value"),
            purchase_order_no:      strRequired("Purchase Order No."),
            purchase_order_date:    dateRequired("Purchase Order Date"),
            demand_raised_by:       strRequired("Demand Raised By"),
            demand_approved_by:     strRequired("Demand Approved By"),
            demand_received_by:     strRequired("Demand Received By"),

            // Step 3 — Supply & EMD
            date_of_supply_po:      dateRequired("Date of Supply (as per PO)"),
            actual_date_of_supply:  dateRequired("Actual Date of Supply"),
            emd_amount:             numRequired("EMD Amount"),
            emd_date:               dateRequired("EMD Date"),
            emd_bank:               strRequired("EMD Bank"),
            emd_fdr_no:             strRequired("FDR No."),

            // Step 4 — Previous Payments
            bill_no:    strRequired("Bill No."),
            bill_date:  dateRequired("Bill Date"),
            bill_entries: Yup.array().of(
                Yup.object({
                    bill_no:        strRequired("Bill No."),
                    note_sheet_no:  strRequired("Note Sheet No."),
                    bill_amount:    numRequired("Bill Amount"),
                    gross_payment:  numRequired("Gross Payment"),
                    deduction:      Yup.number().typeError("Must be a number").required("Deduction is required"),
                    net_payment:    numRequired("Net Payment"),
                })
            ).min(1, "At least one previous payment entry is required"),
            comment_on_previous_payment: strRequired("Comment on Previous Payment"),

            // Step 5 — Verification Checklist
            verification_items: Yup.array().of(
                Yup.object({
                    response: strRequired("Response"),
                })
            ),

            // Step 6 — Bill Deductions
            gross_amount_incl_taxes:        numRequired("Gross Amount (Incl. All Taxes)"),
            gst_amount_initial:             numRequired("GST Amount"),
            gross_amount_excl_gst:          numRequired("Gross Amount (Excl. GST)"),
            deduction_security_deposit:     numRequired("Security Deposit"),
            deduction_performance_deposit:  numRequired("Performance Deposit"),
            deduction_it_tds:               numRequired("IT (TDS)"),
            deduction_gst_tds:              numRequired("GST (TDS)"),
            deduction_penalty_ld:           numRequired("Penalty / LD"),
            deduction_advance_adjusted:     numRequired("Advance Adjusted"),
            adj_under_over_payment:         Yup.number().typeError("Must be a number").required("Under/Over Payment is required"),
            difference_agreement_invoice:   Yup.number().typeError("Must be a number").required("Difference in Agreement vs Invoice is required"),
            net_amount_eligible_before_gst: numRequired("Net Amount Eligible (Excl. GST)"),
            add_gst_amount:                 numRequired("Add GST Amount"),
            net_amount_eligible_final:      numRequired("Final Net Amount Eligible"),

            // Step 8 — Final Status
            date_of_bill_received:      dateRequired("Date of Bill Received"),
            date_of_bill_received_from: strRequired("Received From"),
            date_of_bill_forwarded:     dateRequired("Date of Bill Forwarded"),
            date_of_bill_forwarded_to:  strRequired("Forwarded To"),
            result:                     strRequired("Result"),
            reason:                     strRequired("Reason"),
            major_clause_note_sheet:    strRequired("Major Clause in Note Sheet"),
        }),
        onSubmit: async (values) => {
            try {
                console.log("Form values:", values);
                dispatch(showSnackbar({ type: "success", message: "Procurement Checklist saved successfully" }));
            } catch {
                dispatch(showSnackbar({ type: "error", message: "Failed to save checklist" }));
            }
        },
    });

    const handleNext = () => setActiveStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    const handleBack = () => setActiveStep((prev) => Math.max(prev - 1, 0));

    const fp = (name: keyof PaymentChecklistFormValues) => ({
        ...formik.getFieldProps(name),
        error: formik.touched[name] && Boolean(formik.errors[name]),
        helperText: formik.touched[name] && (formik.errors[name] as string),
    });

    const renderStepContent = (step: number) => {
        switch (step) {
            case 0: return renderBasicInfo();
            case 1: return renderApprovalsAndTender();
            case 2: return renderSupplierAgreement();
            case 3: return renderSupplyEMD();
            case 4: return renderPreviousPayments();
            case 5: return renderVerification();
            case 6: return renderBillDeductions();
            case 7: return renderBooksDocs();
            case 8: return renderFinalStatus();
            default: return null;
        }
    };

    // ── Step 0 ──────────────────────────────────
    const renderBasicInfo = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Basic Details" />
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Name of ULB *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Name" {...fp("name_of_ulb")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Month *</FormLabel>
                <TextField fullWidth size="small" placeholder="e.g. January" {...fp("month")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Financial Year *</FormLabel>
                <TextField fullWidth size="small" placeholder="2025-26" {...fp("financial_year")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Note Sheet No. *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Note Sheet No." {...fp("note_sheet_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Note Sheet Date *</FormLabel>
                <TextField type="date" fullWidth size="small" {...fp("note_sheet_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Prepared By *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Name" {...fp("prepared_by")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Zone / Dept. *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Zone or Department" {...fp("zone_dept")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Work File No. *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Work File No." {...fp("work_file_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Mode of Purchase *</FormLabel>
                <Autocomplete
                    options={Options.modeOfPurchaseOptions}
                    value={formik.values.mode_of_purchase || ""}
                    onChange={(_, v) => formik.setFieldValue("mode_of_purchase", v || "")}
                    renderInput={(params) => (
                        <TextField {...params} size="small"
                            error={formik.touched.mode_of_purchase && Boolean(formik.errors.mode_of_purchase)}
                            helperText={formik.touched.mode_of_purchase && formik.errors.mode_of_purchase}
                            sx={MasterTextFieldStyles}
                        />
                    )}
                />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Name of Work *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Name of Work" {...fp("name_of_work")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Name of Inventories *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Name of Inventories" {...fp("name_of_inventories")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Estimated Amount (Rs.) *</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Estimated Amount" {...fp("estimated_amount")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Source of Fund *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Source of Fund" {...fp("source_of_fund")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Remark</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Remark" {...formik.getFieldProps("remark_work")} sx={MasterTextFieldStyles} />
            </Grid>
        </Grid>
    );

    // ── Step 1 ──────────────────────────────────
    const renderApprovalsAndTender = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Admin Approval" />
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Approval No. *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Number" {...fp("admin_approval_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Date *</FormLabel>
                <TextField type="date" fullWidth size="small" {...fp("admin_approval_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Value (Rs.) *</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Approval Value" {...fp("admin_approval_rs")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Approved By (Name) *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Name" {...fp("admin_approved_by_name")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Designation *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Designation" {...fp("admin_approved_by_designation")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 9 }}>
                <FormLabel sx={labelStyles}>Remark</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Remark" {...formik.getFieldProps("admin_approval_remark")} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="Tender Details" />
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Tender Published In *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Newspaper/Portal Name" {...fp("tender_published_name")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Dated *</FormLabel>
                <TextField type="date" fullWidth size="small" {...fp("tender_published_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Newspaper Level *</FormLabel>
                <Autocomplete
                    options={Options.newspaperLevelOptions}
                    value={formik.values.newspaper_level || ""}
                    onChange={(_, v) => formik.setFieldValue("newspaper_level", v || "")}
                    renderInput={(params) => (
                        <TextField {...params} size="small"
                            error={formik.touched.newspaper_level && Boolean(formik.errors.newspaper_level)}
                            helperText={formik.touched.newspaper_level && formik.errors.newspaper_level}
                            sx={MasterTextFieldStyles}
                        />
                    )}
                />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>No. of Participants *</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Number" {...fp("no_of_participants")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Tender Committee No. *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Committee No." {...fp("tender_committee_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Committee Date *</FormLabel>
                <TextField type="date" fullWidth size="small" {...fp("tender_committee_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Value Approved by Committee *</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Value" {...fp("value_approved_by_committee")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Headed By *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Name" {...fp("headed_by")} sx={MasterTextFieldStyles} />
            </Grid>
        </Grid>
    );

    // ── Step 2 ──────────────────────────────────
    const renderSupplierAgreement = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Supplier Details" />
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Selected Supplier *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Supplier Name" {...fp("selected_supplier")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Supplier Class *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Supplier Class" {...fp("supplier_class")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Reason for Selection *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Reason" {...fp("reason_for_selection")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>PAN No. *</FormLabel>
                <TextField fullWidth size="small" placeholder="ABCDE1234F" {...fp("pan_no")} sx={MasterTextFieldStyles} inputProps={{ style: { textTransform: "uppercase" } }} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>TIN No. *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter TIN No." {...fp("tin_no")} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="Agreement & Purchase Order" />
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Agreement No. *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Agreement No." {...fp("agreement_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Agreement Date *</FormLabel>
                <TextField type="date" fullWidth size="small" {...fp("agreement_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Agreement Value (Rs.) *</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Value" {...fp("agreement_value")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Purchase Order No. *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter PO No." {...fp("purchase_order_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>PO Date *</FormLabel>
                <TextField type="date" fullWidth size="small" {...fp("purchase_order_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Demand Raised By *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Name" {...fp("demand_raised_by")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Demand Approved By *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Name" {...fp("demand_approved_by")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Demand Received By *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Name" {...fp("demand_received_by")} sx={MasterTextFieldStyles} />
            </Grid>
        </Grid>
    );

    // ── Step 3 ──────────────────────────────────
    const renderSupplyEMD = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Supply Details" />
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Date of Supply (as per PO) *</FormLabel>
                <TextField type="date" fullWidth size="small" {...fp("date_of_supply_po")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Actual Date of Supply *</FormLabel>
                <TextField type="date" fullWidth size="small" {...fp("actual_date_of_supply")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Extended Date of Supply</FormLabel>
                <TextField type="date" fullWidth size="small" {...formik.getFieldProps("extended_date_of_supply")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Reason for Extension</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Reason" {...formik.getFieldProps("extended_reason")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Penal Provision as per Agreement</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Penal Provision" {...formik.getFieldProps("penal_provision_agreement")} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="EMD Details" />
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>EMD Amount (Rs.) *</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...fp("emd_amount")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>EMD Date *</FormLabel>
                <TextField type="date" fullWidth size="small" {...fp("emd_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Bank *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Bank Name" {...fp("emd_bank")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>FDR No. *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter FDR No." {...fp("emd_fdr_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Bill No. *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Bill No." {...fp("bill_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Bill Date *</FormLabel>
                <TextField type="date" fullWidth size="small" {...fp("bill_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
        </Grid>
    );

    // ── Step 4 ──────────────────────────────────
    const renderPreviousPayments = () => (
        <Grid container spacing={2}>

            

            <SectionHeader title="Details of Previous Payment" />
            <Grid size={{ xs: 12 }}>
                <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: "12px" }}>
                    <Table size="small">
                        <TableHead sx={{ backgroundColor: "#f1f5f9" }}>
                            <TableRow>
                                {["Bill No. *", "Note Sheet No. *", "Bill Amount *", "Gross Payment *", "Deduction *", "Net Payment *", ""].map((h) => (
                                    <TableCell key={h} sx={{ fontWeight: 700, fontSize: "0.75rem", color: "#475569" }}>{h}</TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <FieldArray
                                name="bill_entries"
                                render={(arrayHelpers) => (
                                    <>
                                        {formik.values.bill_entries.map((_, index) => {
                                            const t = (formik.touched.bill_entries as any)?.[index];
                                            const e = (formik.errors.bill_entries as any)?.[index];
                                            const gfp = (field: keyof BillEntry) => ({
                                                ...formik.getFieldProps(`bill_entries.${index}.${field}`),
                                                error: t?.[field] && Boolean(e?.[field]),
                                                helperText: t?.[field] && e?.[field],
                                            });
                                            return (
                                                <TableRow key={index}>
                                                    <TableCell><TextField fullWidth size="small" {...gfp("bill_no")} sx={MasterTextFieldStyles} /></TableCell>
                                                    <TableCell><TextField fullWidth size="small" {...gfp("note_sheet_no")} sx={MasterTextFieldStyles} /></TableCell>
                                                    <TableCell><TextField type="number" fullWidth size="small" {...gfp("bill_amount")} sx={MasterTextFieldStyles} /></TableCell>
                                                    <TableCell><TextField type="number" fullWidth size="small" {...gfp("gross_payment")} sx={MasterTextFieldStyles} /></TableCell>
                                                    <TableCell><TextField type="number" fullWidth size="small" {...gfp("deduction")} sx={MasterTextFieldStyles} /></TableCell>
                                                    <TableCell><TextField type="number" fullWidth size="small" {...gfp("net_payment")} sx={MasterTextFieldStyles} /></TableCell>
                                                    <TableCell>
                                                        <IconButton color="error" onClick={() => arrayHelpers.remove(index)} disabled={formik.values.bill_entries.length === 1}>
                                                            <RemoveCircleOutline fontSize="small" />
                                                        </IconButton>
                                                    </TableCell>
                                                </TableRow>
                                            );
                                        })}
                                        <TableRow>
                                            <TableCell colSpan={7}>
                                                <Button startIcon={<Add />} size="small" onClick={() =>
                                                    arrayHelpers.push({ bill_no: "", note_sheet_no: "", bill_amount: "", gross_payment: "", deduction: "", net_payment: "" })
                                                }>
                                                    Add Payment Row
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    </>
                                )}
                            />
                        </TableBody>
                    </Table>
                </TableContainer>
                {typeof formik.errors.bill_entries === "string" && (
                    <Typography variant="caption" color="error" sx={{ mt: 0.5, display: "block" }}>
                        {formik.errors.bill_entries}
                    </Typography>
                )}
            </Grid>
            <Grid size={{ xs: 12 }}>
                <FormLabel sx={labelStyles}>Comment on Previous Payment *</FormLabel>
                <TextField fullWidth size="small" multiline rows={2} {...fp("comment_on_previous_payment")} sx={MasterTextFieldStyles} />
            </Grid>
        </Grid>
    );

    // ── Step 5 ──────────────────────────────────
    const renderVerification = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Verification Checklist" />
            <Grid size={{ xs: 12 }}>
                <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: "12px" }}>
                    <Table size="small">
                        <TableHead sx={{ backgroundColor: "#f1f5f9" }}>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.75rem", color: "#475569", width: 70 }}>S.No.</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.75rem", color: "#475569" }}>Particular</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.75rem", color: "#475569", width: 160 }}>Response *</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.75rem", color: "#475569", width: 200 }}>Remark</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {VERIFICATION_ITEMS_LIST.map((item, index) => {
                                const tErr = (formik.touched.verification_items as any)?.[index]?.response;
                                const vErr = (formik.errors.verification_items as any)?.[index]?.response;
                                return (
                                    <TableRow key={index} sx={{ backgroundColor: index % 2 === 0 ? "#fff" : "#f8fafc" }}>
                                        <TableCell sx={{ fontWeight: 600, color: "#64748b" }}>{item.sno}</TableCell>
                                        <TableCell>
                                            <Typography variant="body2" sx={{ color: "#334155", fontSize: "0.84rem" }}>{item.label}</Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Autocomplete
                                                options={["Yes", "No", "N/A"]}
                                                value={formik.values.verification_items[index]?.response || ""}
                                                onChange={(_, val) => formik.setFieldValue(`verification_items.${index}.response`, val || "")}
                                                renderInput={(params) => (
                                                    <TextField {...params} size="small"
                                                        error={tErr && Boolean(vErr)}
                                                        helperText={tErr && vErr}
                                                        sx={MasterTextFieldStyles}
                                                    />
                                                )}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <TextField fullWidth size="small" placeholder="Enter Remark"
                                                {...formik.getFieldProps(`verification_items.${index}.remark`)}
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

    // ── Step 6 ──────────────────────────────────
    const renderBillDeductions = () => (
        // <Grid container spacing={2}>
        //     <SectionHeader title="Bill Details" />
        //     <Grid size={{ xs: 12, md: 6 }}>
        //         <FormLabel sx={labelStyles}>Gross Amount (Incl. All Taxes) *</FormLabel>
        //         <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...fp("gross_amount_incl_taxes")} sx={MasterTextFieldStyles} />
        //     </Grid>
        //     <Grid size={{ xs: 12, md: 6 }}>
        //         <FormLabel sx={labelStyles}>GST Amount (if applicable) *</FormLabel>
        //         <TextField type="number" fullWidth size="small" placeholder="Enter GST" {...fp("gst_amount_initial")} sx={MasterTextFieldStyles} />
        //     </Grid>
        //     <Grid size={{ xs: 12, md: 6 }}>
        //         <FormLabel sx={labelStyles}>Gross Amount (Excl. GST) *</FormLabel>
        //         <TextField type="number" fullWidth size="small" placeholder="Enter Gross Amount" {...fp("gross_amount_excl_gst")} sx={MasterTextFieldStyles} />
        //     </Grid>

        //     <SectionHeader title="Deductions (Less)" />
        //     <Grid size={{ xs: 12, md: 4 }}>
        //         <FormLabel sx={labelStyles}>Security Deposit *</FormLabel>
        //         <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...fp("deduction_security_deposit")} sx={MasterTextFieldStyles} />
        //     </Grid>
        //     <Grid size={{ xs: 12, md: 4 }}>
        //         <FormLabel sx={labelStyles}>Performance Deposit *</FormLabel>
        //         <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...fp("deduction_performance_deposit")} sx={MasterTextFieldStyles} />
        //     </Grid>
        //     <Grid size={{ xs: 12, md: 4 }}>
        //         <FormLabel sx={labelStyles}>IT (TDS) *</FormLabel>
        //         <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...fp("deduction_it_tds")} sx={MasterTextFieldStyles} />
        //     </Grid>
        //     <Grid size={{ xs: 12, md: 4 }}>
        //         <FormLabel sx={labelStyles}>GST (TDS) *</FormLabel>
        //         <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...fp("deduction_gst_tds")} sx={MasterTextFieldStyles} />
        //     </Grid>
        //     <Grid size={{ xs: 12, md: 4 }}>
        //         <FormLabel sx={labelStyles}>Penalty / LD *</FormLabel>
        //         <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...fp("deduction_penalty_ld")} sx={MasterTextFieldStyles} />
        //     </Grid>
        //     <Grid size={{ xs: 12, md: 4 }}>
        //         <FormLabel sx={labelStyles}>Advance Adjusted *</FormLabel>
        //         <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...fp("deduction_advance_adjusted")} sx={MasterTextFieldStyles} />
        //     </Grid>

        //     <SectionHeader title="Adjustments & Final" />
        //     <Grid size={{ xs: 12, md: 4 }}>
        //         <FormLabel sx={labelStyles}>Under/Over Payment in Last Bill (+/-) *</FormLabel>
        //         <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...fp("adj_under_over_payment")} sx={MasterTextFieldStyles} />
        //     </Grid>
        //     <Grid size={{ xs: 12, md: 4 }}>
        //         <FormLabel sx={labelStyles}>Diff. in Agreement vs Invoice *</FormLabel>
        //         <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...fp("difference_agreement_invoice")} sx={MasterTextFieldStyles} />
        //     </Grid>
        //     <Grid size={{ xs: 12, md: 4 }}>
        //         <FormLabel sx={labelStyles}>Net Amount Eligible (Excl. GST) *</FormLabel>
        //         <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...fp("net_amount_eligible_before_gst")} sx={MasterTextFieldStyles} />
        //     </Grid>
        //     <Grid size={{ xs: 12, md: 6 }}>
        //         <FormLabel sx={labelStyles}>Add GST Amount *</FormLabel>
        //         <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...fp("add_gst_amount")} sx={MasterTextFieldStyles} />
        //     </Grid>
        //     <Grid size={{ xs: 12, md: 6 }}>
        //         <FormLabel sx={labelStyles}>Final Net Amount Eligible *</FormLabel>
        //         <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...fp("net_amount_eligible_final")} sx={MasterTextFieldStyles} />
        //     </Grid>
        // </Grid>


        <TableContainer component={Paper} sx={{ boxShadow: "none", border: "1px solid #003366", mt: 2 }}>
            <Table size="small">
                <TableHead>
                    <TableRow>
                        <TableCell colSpan={5} sx={{ ...headerCellStyle, fontSize: "1.1rem" }}>Bill Details</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell sx={{ ...headerCellStyle, width: "10%" }}>S.No</TableCell>
                        <TableCell sx={{ ...headerCellStyle, width: "40%" }}>Head</TableCell>
                        <TableCell sx={{ ...headerCellStyle, width: "15%" }}>Rate</TableCell>
                        <TableCell sx={{ ...headerCellStyle, width: "15%" }}>Amount</TableCell>
                        <TableCell sx={{ ...headerCellStyle, width: "20%" }}>Remark</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {/* --- Top Section --- */}
                    <TableRow>
                        <TableCell sx={tableCellStyle}></TableCell>
                        <TableCell sx={tableCellStyle}><FormLabel sx={labelStyles}>Gross Amount (Including All Taxes, Duties etc) *</FormLabel></TableCell>
                        <TableCell sx={tableCellStyle}><TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} /></TableCell>
                        <TableCell sx={tableCellStyle}>
                            <TextField type="number" fullWidth size="small" {...fp("gross_amount_incl_taxes")} sx={MasterTextFieldStyles} />
                        </TableCell>
                        <TableCell sx={tableCellStyle}><TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} /></TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell sx={tableCellStyle}></TableCell>
                        <TableCell sx={tableCellStyle}><FormLabel sx={labelStyles}>GST Amount (if applicable) *</FormLabel></TableCell>
                        <TableCell sx={tableCellStyle}><TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} /></TableCell>
                        <TableCell sx={tableCellStyle}>
                            <TextField type="number" fullWidth size="small" {...fp("gst_amount_initial")} sx={MasterTextFieldStyles} />
                        </TableCell>
                        <TableCell sx={tableCellStyle}><TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} /></TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell sx={tableCellStyle}></TableCell>
                        <TableCell sx={tableCellStyle}><FormLabel sx={labelStyles}>Gross Amount as approved by Auditor/Accounts Officer exclusive of GST *</FormLabel></TableCell>
                        <TableCell sx={tableCellStyle}><TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} /></TableCell>
                        <TableCell sx={tableCellStyle}>
                            <TextField type="number" fullWidth size="small" {...fp("gross_amount_excl_gst")} sx={MasterTextFieldStyles} />
                        </TableCell>
                        <TableCell sx={tableCellStyle}><TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} /></TableCell>
                    </TableRow>

                    {/* --- Deductions Section --- */}
                    {[
                        { label: "Security Deposit", key: "deduction_security_deposit" },
                        { label: "Performance Deposit", key: "deduction_performance_deposit" },
                        { label: "IT (TDS)", key: "deduction_it_tds" },
                        { label: "GST (TDS)", key: "deduction_gst_tds" },
                        { label: "Penalty/ LD", key: "deduction_penalty_ld" },
                        { label: "Advance adjusted", key: "deduction_advance_adjusted" },
                    ].map((item) => (
                        <TableRow key={item.key}>
                            <TableCell sx={{ ...tableCellStyle, fontWeight: "bold" }}>Less:</TableCell>
                            <TableCell sx={tableCellStyle}><FormLabel sx={labelStyles}>{item.label} *</FormLabel></TableCell>
                            <TableCell sx={tableCellStyle}><TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} /></TableCell>
                            <TableCell sx={tableCellStyle}>
                                <TextField type="number" fullWidth size="small" sx={MasterTextFieldStyles} />
                            </TableCell>
                            <TableCell sx={tableCellStyle}><TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} /></TableCell>
                        </TableRow>
                    ))}

                    {/* --- Adjustments --- */}
                    <TableRow>
                        <TableCell sx={{ ...tableCellStyle, fontWeight: "bold" }}>Add/Less:</TableCell>
                        <TableCell sx={tableCellStyle}><FormLabel sx={labelStyles}>Under/ over payment in last bill *</FormLabel></TableCell>
                        <TableCell sx={tableCellStyle}><TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} /></TableCell>
                        <TableCell sx={tableCellStyle}>
                            <TextField type="number" fullWidth size="small" {...fp("adj_under_over_payment")} sx={MasterTextFieldStyles} />
                        </TableCell>
                        <TableCell sx={tableCellStyle}><TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} /></TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell sx={tableCellStyle}></TableCell>
                        <TableCell sx={tableCellStyle}><FormLabel sx={labelStyles}>Difference in Amount as per agreement and total invoice till date *</FormLabel></TableCell>
                        <TableCell sx={tableCellStyle}><TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} /></TableCell>
                        <TableCell sx={tableCellStyle}>
                            <TextField type="number" fullWidth size="small" {...fp("difference_agreement_invoice")} sx={MasterTextFieldStyles} />
                        </TableCell>
                        <TableCell sx={tableCellStyle}><TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} /></TableCell>
                    </TableRow>

                    {/* --- Net Amount Before GST --- */}
                    <TableRow sx={{ backgroundColor: "#f9f9f9" }}>
                        <TableCell colSpan={2} sx={{ ...tableCellStyle, textAlign: "center", fontWeight: "bold", color: "#003366" }}>
                            Net Amount eligible for payment
                        </TableCell>
                        <TableCell sx={tableCellStyle}><TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} /></TableCell>
                        <TableCell sx={tableCellStyle}>
                            <TextField type="number" fullWidth size="small" {...fp("net_amount_eligible_before_gst")} sx={MasterTextFieldStyles} />
                        </TableCell>
                        <TableCell sx={tableCellStyle}><TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} /></TableCell>
                    </TableRow>

                    {/* --- Final GST Add --- */}
                    <TableRow>
                        <TableCell sx={{ ...tableCellStyle, fontWeight: "bold" }}>Add:</TableCell>
                        <TableCell sx={tableCellStyle}><FormLabel sx={labelStyles}>GST Amount (if applicable) *</FormLabel></TableCell>
                        <TableCell sx={tableCellStyle}><TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} /></TableCell>
                        <TableCell sx={tableCellStyle}>
                            <TextField type="number" fullWidth size="small" {...fp("add_gst_amount")} sx={MasterTextFieldStyles} />
                        </TableCell>
                        <TableCell sx={tableCellStyle}><TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} /></TableCell>
                    </TableRow>

                    {/* --- Grand Total --- */}
                    <TableRow sx={{ backgroundColor: "#eef4ff" }}>
                        <TableCell colSpan={2} sx={{ ...tableCellStyle, textAlign: "center", fontWeight: "bold", color: "#003366" }}>
                            Net Amount eligible for payment (Final)
                            
                        </TableCell>
                        
                        <TableCell sx={tableCellStyle}><TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} /></TableCell>
                        <TableCell sx={{ ...tableCellStyle, fontWeight: "bold" }}>
                            <TextField type="number" fullWidth size="small" {...fp("net_amount_eligible_final")} sx={MasterTextFieldStyles} />
                        </TableCell>
                        <TableCell sx={tableCellStyle}><TextField type="text" fullWidth size="small"  sx={MasterTextFieldStyles} /></TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </TableContainer>
    

    );

    // ── Step 7 ──────────────────────────────────
    const renderBooksDocs = () => (
        <Grid container spacing={2}>
            <SectionHeader title="C. Books of Accounts to be Updated" />
            <Grid size={{ xs: 12 }}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: "12px" }}>
                    <Grid container spacing={1}>
                        {[
                            { label: "Stock Register",                    key: "book_stock_register" },
                            { label: "Cheque Issue Register",             key: "book_cheque_register" },
                            { label: "Cash Book",                         key: "book_cash_book" },
                            { label: "Work File",                         key: "book_work_file" },
                            { label: "Grant Register (if applicable)",    key: "book_grant_register" },
                            { label: "Repair & Maintenance Register",     key: "book_repair_maintenance" },
                        ].map((book) => (
                            <Grid size={{ xs: 12, md: 4 }} key={book.key}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={formik.values[book.key as keyof PaymentChecklistFormValues] as boolean}
                                            onChange={(e) => formik.setFieldValue(book.key, e.target.checked)}
                                            sx={{ "&.Mui-checked": { color: "#4F46E5" } }}
                                        />
                                    }
                                    label={<Typography variant="body2" sx={{ color: "#334155" }}>{book.label}</Typography>}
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
                            { label: "Invoice",                       key: "doc_invoice" },
                            { label: "Warranty Card (if applicable)", key: "doc_warranty_card" },
                        ].map((doc) => (
                            <Grid size={{ xs: 12, md: 6 }} key={doc.key}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={formik.values[doc.key as keyof PaymentChecklistFormValues] as boolean}
                                            onChange={(e) => formik.setFieldValue(doc.key, e.target.checked)}
                                            sx={{ "&.Mui-checked": { color: "#4F46E5" } }}
                                        />
                                    }
                                    label={<Typography variant="body2" sx={{ color: "#334155" }}>{doc.label}</Typography>}
                                />
                            </Grid>
                        ))}
                    </Grid>
                </Paper>
            </Grid>
        </Grid>
    );

    // ── Step 8 ──────────────────────────────────
    const renderFinalStatus = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Bill Tracking & Auditor Details" />
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Date of Bill Received *</FormLabel>
                <TextField type="date" fullWidth size="small" {...fp("date_of_bill_received")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Received From *</FormLabel>
                <TextField fullWidth size="small" placeholder="Name / Department" {...fp("date_of_bill_received_from")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Date of Bill Forwarded *</FormLabel>
                <TextField type="date" fullWidth size="small" {...fp("date_of_bill_forwarded")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Forwarded To *</FormLabel>
                <TextField fullWidth size="small" placeholder="Name / Department" {...fp("date_of_bill_forwarded_to")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Result *</FormLabel>
                <Autocomplete
                    options={Options.resultOptions}
                    value={formik.values.result || ""}
                    onChange={(_, v) => formik.setFieldValue("result", v || "")}
                    renderInput={(params) => (
                        <TextField {...params} size="small"
                            error={formik.touched.result && Boolean(formik.errors.result)}
                            helperText={formik.touched.result && formik.errors.result}
                            sx={MasterTextFieldStyles}
                        />
                    )}
                />
            </Grid>
            <Grid size={{ xs: 12, md: 8 }}>
                <FormLabel sx={labelStyles}>Reason *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Reason" {...fp("reason")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 12 }}>
                <FormLabel sx={labelStyles}>Major Clause in Note Sheet *</FormLabel>
                <TextField fullWidth size="small" multiline rows={2} placeholder="Enter Major Clause" {...fp("major_clause_note_sheet")} sx={MasterTextFieldStyles} />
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
                    label={<Typography variant="body2" sx={{ color: "#334155", fontWeight: 600 }}>Auditor's Sign Obtained</Typography>}
                />
            </Grid>
        </Grid>
    );

    // ── RENDER ───────────────────────────────────
    return (
        <FormikProvider value={formik}>
            <PageContent>
                <PageHead
                    primary="Checklist for Payment of Procurement"
                    back={<DescriptionOutlined />}
                    secondary={
                        <Button
                            variant="contained"
                            startIcon={formik.isSubmitting ? <CircularProgress size={18} color="inherit" /> : <Save />}
                            onClick={() => formik.handleSubmit()}
                            disabled={formik.isSubmitting}
                            sx={{ px: 3, borderRadius: "10px", textTransform: "none", fontWeight: 600, backgroundColor: "#4F46E5", "&:hover": { backgroundColor: "#4338CA" } }}
                        >
                            {formik.isSubmitting ? "Saving..." : "Save Checklist"}
                        </Button>
                    }
                />
                <Card sx={{ mx: 2, mb: 2, p: 2, borderRadius: "16px", overflow: "visible" }}>
                    <Stepper activeStep={activeStep} alternativeLabel nonLinear
                        sx={{ mb: 3, "& .MuiStepLabel-label": { fontSize: "12px", fontWeight: 600 }, "& .MuiStepIcon-root.Mui-active": { color: "#4F46E5" }, "& .MuiStepIcon-root.Mui-completed": { color: "#10b981" } }}
                    >
                        {STEPS.map((label, index) => (
                            <Step key={label}>
                                <StepButton onClick={() => setActiveStep(index)}>
                                    <StepLabel>{label}</StepLabel>
                                </StepButton>
                            </Step>
                        ))}
                    </Stepper>
                    <Box sx={{ minHeight: "50vh", maxHeight: "calc(100vh - 280px)", overflowY: "auto", px: 1, pb: 2 }}>
                        {renderStepContent(activeStep)}
                    </Box>
                    <Box sx={{ display: "flex", justifyContent: "space-between", pt: 2, borderTop: "1px solid #e2e8f0" }}>
                        <Button variant="outlined" startIcon={<ArrowBack />} onClick={handleBack} disabled={activeStep === 0} sx={{ borderRadius: "10px", textTransform: "none" }}>
                            Previous
                        </Button>
                        <Typography variant="body2" sx={{ color: "#94a3b8", alignSelf: "center" }}>
                            Step {activeStep + 1} of {STEPS.length}
                        </Typography>
                        {activeStep < STEPS.length - 1 ? (
                            <Button variant="contained" endIcon={<ArrowForward />} onClick={handleNext}
                                sx={{ borderRadius: "10px", textTransform: "none", backgroundColor: "#4F46E5", "&:hover": { backgroundColor: "#4338CA" } }}>
                                Next
                            </Button>
                        ) : (
                            <Button variant="contained"
                                startIcon={formik.isSubmitting ? <CircularProgress size={18} color="inherit" /> : <CheckCircleOutline />}
                                onClick={() => formik.handleSubmit()} disabled={formik.isSubmitting}
                                sx={{ borderRadius: "10px", textTransform: "none", fontWeight: 600, backgroundColor: "#10b981", "&:hover": { backgroundColor: "#059669" } }}>
                                {formik.isSubmitting ? "Submitting..." : "Submit Checklist"}
                            </Button>
                        )}
                    </Box>
                </Card>
            </PageContent>
        </FormikProvider>
    );
};

export default ProcurementChecklist;