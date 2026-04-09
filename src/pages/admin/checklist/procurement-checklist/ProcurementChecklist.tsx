import { useFormik, FieldArray, FormikProvider } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";

import { TextField, Button, CircularProgress, Grid, FormLabel, Autocomplete, FormControlLabel, Checkbox, Box, Typography, Divider, IconButton, Card, Table, TableBody, TableRow, TableCell, TableHead, TableContainer, Paper, Stepper, Step, StepLabel, StepButton, } from "@mui/material";
import { Add, RemoveCircleOutline, CheckCircleOutline, ArrowBack, ArrowForward, DescriptionOutlined, Save, } from "@mui/icons-material";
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
    // Header Info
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

    // Admin Approval
    admin_approval_no: string;
    admin_approval_date: string;
    admin_approval_rs: number | string;
    admin_approved_by_name: string;
    admin_approved_by_designation: string;
    admin_approval_remark: string;

    // Tender & Committee
    tender_published_name: string;
    tender_published_date: string;
    newspaper_level: string;
    no_of_participants: number | string;
    tender_committee_no: string;
    tender_committee_date: string;
    value_approved_by_committee: number | string;
    headed_by: string;

    // Supplier Details
    selected_supplier: string;
    supplier_class: string;
    reason_for_selection: string;
    pan_no: string;
    tin_no: string;

    // Agreement & PO
    agreement_no: string;
    agreement_date: string;
    agreement_value: number | string;
    purchase_order_no: string;
    purchase_order_date: string;
    demand_raised_by: string;
    demand_approved_by: string;
    demand_received_by: string;

    // Supply Progress
    date_of_supply_po: string;
    actual_date_of_supply: string;
    extended_date_of_supply: string;
    extended_reason: string;
    penal_provision_agreement: string;
    emd_amount: number | string;
    emd_date: string;
    emd_bank: string;
    emd_fdr_no: string;

    // Previous Payment
    bill_no: string;
    bill_date: string;
    bill_entries: BillEntry[];
    comment_on_previous_payment: string;

    // Verification Checklist
    verification_items: VerificationItem[];

    // Bill Details / Deductions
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

    // Books & Documents
    book_stock_register: boolean;
    book_cheque_register: boolean;
    book_cash_book: boolean;
    book_work_file: boolean;
    book_grant_register: boolean;
    book_repair_maintenance: boolean;

    doc_invoice: boolean;
    doc_warranty_card: boolean;

    // Footer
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
    "1.1 Whether physical verification of inventories are proper.",
    "1.2 Whether comparative statements prepared and approved by appropriate authority.",
    "1.3 Whether copy of agreements/PO/tender for purchases more than Rs.1 lakh was inspected by the Auditor",
    "1.4 Whether earnest Money/Security Deposit is 3% or more of the estimated purchase value",
    "1.5 Whether Industries registered as Small-Scale Industrial Units were given priority as per rules",
    "1.5.1 If yes then whether they are given exemption from depositing EMD",
    "1.6 Whether important plant & machinery purchased from supplier registered with DGS&D",
    "1.7 Whether payment is likely to be made within 20 days of invoice/goods received",
    "1.8 Whether incase of late payment without reason, interest at prevailing bank rate to be paid alongwith payment",
    "1.9 Prepare Calculation in Prescribed excel sheet",
];

// ========== STEP LABELS ==========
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

// ========== SECTION HEADER COMPONENT ==========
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
            name_of_ulb: Yup.string().required("Required"),
            month: Yup.string().required("Required"),
            financial_year: Yup.string().required("Required"),
        }),
        onSubmit: async (values) => {
            try {
                console.log("Form values:", values);
                dispatch(showSnackbar({ type: "success", message: "Purchase Bill Checklist saved successfully" }));
            } catch {
                dispatch(showSnackbar({ type: "error", message: "Failed to save checklist" }));
            }
        },
    });

    const handleNext = () => setActiveStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    const handleBack = () => setActiveStep((prev) => Math.max(prev - 1, 0));

    // Render Logic for steps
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

    const renderBasicInfo = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Basic Details" />
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Name of ULB *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Name" {...formik.getFieldProps("name_of_ulb")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Month *</FormLabel>
                <TextField fullWidth size="small" placeholder="eg. January"  {...formik.getFieldProps("month")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Financial Year *</FormLabel>
                <TextField fullWidth size="small" placeholder="20252-26"  {...formik.getFieldProps("financial_year")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Note Sheet No.</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Note sheet no"  {...formik.getFieldProps("note_sheet_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Note Sheet Date</FormLabel>
                <TextField type="date" fullWidth size="small" {...formik.getFieldProps("note_sheet_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Prepared By</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter name"  {...formik.getFieldProps("prepared_by")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Zone / Dept.</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter zone or department" {...formik.getFieldProps("zone_dept")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Work File no.</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter work file no" {...formik.getFieldProps("work_file_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Mode of Purchase</FormLabel>
                <Autocomplete options={Options.modeOfPurchaseOptions} value={formik.values.mode_of_purchase} onChange={(_, v) => formik.setFieldValue("mode_of_purchase", v)} renderInput={(params) => <TextField {...params} size="small" sx={MasterTextFieldStyles} />} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Name of Work</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter name of work" {...formik.getFieldProps("name_of_work")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Name of Inventories</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter name of inventories" {...formik.getFieldProps("name_of_inventories")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Estimated Amount (Rs.)</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter estimated amount" {...formik.getFieldProps("estimated_amount")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Source of Fund</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter source of fund" {...formik.getFieldProps("source_of_fund")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Remark</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter remark" {...formik.getFieldProps("remark_work")} sx={MasterTextFieldStyles} />
            </Grid>
        </Grid>
    );

    const renderApprovalsAndTender = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Admin Approval" />
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>No.</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Number" {...formik.getFieldProps("admin_approval_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Date</FormLabel>
                <TextField type="date" fullWidth size="small" {...formik.getFieldProps("admin_approval_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Value (Rs.)</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Approval Value" {...formik.getFieldProps("admin_approval_rs")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Approved By (Name)</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter name" {...formik.getFieldProps("admin_approved_by_name")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Designation</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Designation" {...formik.getFieldProps("admin_approved_by_designation")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 9 }}>
                <FormLabel sx={labelStyles}>Remark</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter remark"  {...formik.getFieldProps("admin_approval_remark")} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="Tender Details" />
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Tender Published In</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter tender published in" {...formik.getFieldProps("tender_published_name")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Dated</FormLabel>
                <TextField type="date" fullWidth size="small"  {...formik.getFieldProps("tender_published_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Newspaper Level</FormLabel>
                <Autocomplete options={Options.newspaperLevelOptions} value={formik.values.newspaper_level} onChange={(_, v) => formik.setFieldValue("newspaper_level", v)} renderInput={(params) => <TextField {...params} size="small" sx={MasterTextFieldStyles} />} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>No. of participants</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter number of participants"  {...formik.getFieldProps("no_of_participants")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Tender Committee No.</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter committee no." {...formik.getFieldProps("tender_committee_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Committee Date</FormLabel>
                <TextField type="date" fullWidth size="small" {...formik.getFieldProps("tender_committee_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Value approved by Committee</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter value" {...formik.getFieldProps("value_approved_by_committee")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Headed by</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter name"  {...formik.getFieldProps("headed_by")} sx={MasterTextFieldStyles} />
            </Grid>
        </Grid>
    );

    const renderSupplierAgreement = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Supplier Details" />
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Selected Supplier</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Name"  {...formik.getFieldProps("selected_supplier")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Class</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Class" {...formik.getFieldProps("supplier_class")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Reason for selection</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Reason" {...formik.getFieldProps("reason_for_selection")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>PAN NO.</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Pan no" {...formik.getFieldProps("pan_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>TIN NO.</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter TIN no" {...formik.getFieldProps("tin_no")} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="Agreement & Purchase Order" />
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Agreement No.</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Agreement No" {...formik.getFieldProps("agreement_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Date</FormLabel>
                <TextField type="date" fullWidth size="small" {...formik.getFieldProps("agreement_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Agreement Value</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Value" {...formik.getFieldProps("agreement_value")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Purchase order No.</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Purchase Order No" {...formik.getFieldProps("purchase_order_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>PO Date</FormLabel>
                <TextField type="date" fullWidth size="small" {...formik.getFieldProps("purchase_order_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Demand Raised By</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Name" {...formik.getFieldProps("demand_raised_by")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Approved By</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Name" {...formik.getFieldProps("demand_approved_by")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Received By</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Name" {...formik.getFieldProps("demand_received_by")} sx={MasterTextFieldStyles} />
            </Grid>
        </Grid>
    );

    const renderSupplyEMD = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Supply Details" />
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Date of Supply (as per PO)</FormLabel>
                <TextField type="date" fullWidth size="small" {...formik.getFieldProps("date_of_supply_po")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Actual date of Supply</FormLabel>
                <TextField type="date" fullWidth size="small" {...formik.getFieldProps("actual_date_of_supply")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Extended Date of Supply</FormLabel>
                <TextField type="date" fullWidth size="small" {...formik.getFieldProps("extended_date_of_supply")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Reason for Extension</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Reason"  {...formik.getFieldProps("extended_reason")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Penal Provision as per agreement</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Penal Provision" {...formik.getFieldProps("penal_provision_agreement")} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="EMD Details" />
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Amount</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...formik.getFieldProps("emd_amount")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Date</FormLabel>
                <TextField type="date" fullWidth size="small" placeholder="Select Date"  {...formik.getFieldProps("emd_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Bank</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Bank" {...formik.getFieldProps("emd_bank")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>FDR No.</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter FDR No." {...formik.getFieldProps("emd_fdr_no")} sx={MasterTextFieldStyles} />
            </Grid>
        </Grid>
    );

    const renderPreviousPayments = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Current Bill Info" />
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Bill No.</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Bill No." {...formik.getFieldProps("bill_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Bill Date</FormLabel>
                <TextField type="date" fullWidth size="small" placeholder="Select Date" {...formik.getFieldProps("bill_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="Details of previous payment" />
            <Grid size={{ xs: 12 }}>
                <TableContainer component={Paper} variant="outlined">
                    <Table size="small">
                        <TableHead sx={{ backgroundColor: "#f8fafc" }}>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 600 }}>Bill No.</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Note sheet No.</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Bill Amount</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Gross Payment</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Deduction</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Net Payment</TableCell>
                                <TableCell width={50}></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <FieldArray
                                name="bill_entries"
                                render={(arrayHelpers) => (
                                    <>
                                        {formik.values.bill_entries.map((_, index) => (
                                            <TableRow key={index}>
                                                <TableCell><TextField fullWidth size="small" {...formik.getFieldProps(`bill_entries.${index}.bill_no`)} sx={MasterTextFieldStyles} /></TableCell>
                                                <TableCell><TextField fullWidth size="small" {...formik.getFieldProps(`bill_entries.${index}.note_sheet_no`)} sx={MasterTextFieldStyles} /></TableCell>
                                                <TableCell><TextField type="number" fullWidth size="small" {...formik.getFieldProps(`bill_entries.${index}.bill_amount`)} sx={MasterTextFieldStyles} /></TableCell>
                                                <TableCell><TextField type="number" fullWidth size="small" {...formik.getFieldProps(`bill_entries.${index}.gross_payment`)} sx={MasterTextFieldStyles} /></TableCell>
                                                <TableCell><TextField type="number" fullWidth size="small" {...formik.getFieldProps(`bill_entries.${index}.deduction`)} sx={MasterTextFieldStyles} /></TableCell>
                                                <TableCell><TextField type="number" fullWidth size="small" {...formik.getFieldProps(`bill_entries.${index}.net_payment`)} sx={MasterTextFieldStyles} /></TableCell>
                                                <TableCell>
                                                    <IconButton color="error" onClick={() => arrayHelpers.remove(index)} disabled={formik.values.bill_entries.length === 1}>
                                                        <RemoveCircleOutline fontSize="small" />
                                                    </IconButton>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                        <TableRow>
                                            <TableCell colSpan={7}>
                                                <Button startIcon={<Add />} size="small" onClick={() => arrayHelpers.push({ bill_no: "", note_sheet_no: "", bill_amount: "", gross_payment: "", deduction: "", net_payment: "" })}>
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
            </Grid>
            <Grid size={{ xs: 12 }}>
                <FormLabel sx={labelStyles}>Comment on previous payment, if any</FormLabel>
                <TextField fullWidth size="small" multiline rows={2} {...formik.getFieldProps("comment_on_previous_payment")} sx={MasterTextFieldStyles} />
            </Grid>
        </Grid>
    );

    const renderVerification = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Verification Checklist" />
            <Grid size={{ xs: 12 }}>
                <TableContainer component={Paper} variant="outlined">
                    <Table size="small">
                        <TableHead sx={{ backgroundColor: "#f8fafc" }}>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 600 }}>S.No</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Particular</TableCell>
                                <TableCell sx={{ fontWeight: 600 }} width={200}>Response</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Remark</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {VERIFICATION_ITEMS_LIST.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell>{index + 1}</TableCell>
                                    <TableCell>{item}</TableCell>
                                    <TableCell>
                                        <TextField fullWidth size="small" {...formik.getFieldProps(`verification_items.${index}.response`)} sx={MasterTextFieldStyles} />
                                    </TableCell>
                                    <TableCell>
                                        <TextField fullWidth size="small" {...formik.getFieldProps(`verification_items.${index}.remark`)} sx={MasterTextFieldStyles} />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Grid>
        </Grid>
    );

    const renderBillDeductions = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Calculation of Net Amount" />
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Gross Amount (Incl. All Taxes)</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...formik.getFieldProps("gross_amount_incl_taxes")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>GST Amount (if applicable)</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter GST" {...formik.getFieldProps("gst_amount_initial")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Gross Amount (Excl. GST)</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Gross Amount"  {...formik.getFieldProps("gross_amount_excl_gst")} sx={MasterTextFieldStyles} />
            </Grid>
            
            <SectionHeader title="Deductions (Less)" />
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Security Deposit</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Amount"  {...formik.getFieldProps("deduction_security_deposit")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Performance Deposit</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...formik.getFieldProps("deduction_performance_deposit")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>IT (TDS)</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...formik.getFieldProps("deduction_it_tds")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>GST (TDS)</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...formik.getFieldProps("deduction_gst_tds")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Penalty / LD</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...formik.getFieldProps("deduction_penalty_ld")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Advance Adjusted</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...formik.getFieldProps("deduction_advance_adjusted")} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="Adjustments & Final" />
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Under/over payment in last bill (+/-)</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...formik.getFieldProps("adj_under_over_payment")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Diff. in Agreement vs Invoice</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...formik.getFieldProps("difference_agreement_invoice")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Net Amount Eligible (Excl. GST)</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...formik.getFieldProps("net_amount_eligible_before_gst")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Add GST Amount</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...formik.getFieldProps("add_gst_amount")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Final Net Amount Eligible</FormLabel>
                <TextField type="number" fullWidth size="small" placeholder="Enter Amount" {...formik.getFieldProps("net_amount_eligible_final")} sx={MasterTextFieldStyles} />
            </Grid>
        </Grid>
    );

    const renderBooksDocs = () => (
        <Grid container spacing={2}>
            <SectionHeader title="C. Books of Accounts to be updated" />
            {[
                { label: "Stock register", key: "book_stock_register" },
                { label: "Cheque issue register", key: "book_cheque_register" },
                { label: "Cash Book", key: "book_cash_book" },
                { label: "Work File", key: "book_work_file" },
                { label: "Grant Register (if applicable)", key: "book_grant_register" },
                { label: "Repair & Maintenance Register", key: "book_repair_maintenance" },
            ].map((book) => (
                <Grid size={{ xs: 12, md: 4 }}key={book.key}>
                    <FormControlLabel
                        control={<Checkbox checked={formik.values[book.key as keyof PaymentChecklistFormValues] as boolean} onChange={(e) => formik.setFieldValue(book.key, e.target.checked)} />}
                        label={book.label}
                    />
                </Grid>
            ))}

            <SectionHeader title="D. Documents to be collected from supplier" />
            <Grid size={{ xs: 12, md: 6 }}>
                <FormControlLabel control={<Checkbox checked={formik.values.doc_invoice} onChange={(e) => formik.setFieldValue("doc_invoice", e.target.checked)} />} label="Invoice" />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormControlLabel control={<Checkbox checked={formik.values.doc_warranty_card} onChange={(e) => formik.setFieldValue("doc_warranty_card", e.target.checked)} />} label="Warranty Card (if applicable)" />
            </Grid>
        </Grid>
    );

    const renderFinalStatus = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Submission Details" />
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Date of Bill received and from</FormLabel>
                <Box display="flex" gap={1}>
                   <TextField type="date" fullWidth size="small" {...formik.getFieldProps("date_of_bill_received")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
                   <TextField placeholder="From" fullWidth size="small" {...formik.getFieldProps("date_of_bill_received_from")} sx={MasterTextFieldStyles} />
                </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Date of bill forwarded and to</FormLabel>
                <Box display="flex" gap={1}>
                   <TextField type="date" fullWidth size="small" {...formik.getFieldProps("date_of_bill_forwarded")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
                   <TextField placeholder="To" fullWidth size="small" {...formik.getFieldProps("date_of_bill_forwarded_to")} sx={MasterTextFieldStyles} />
                </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Result</FormLabel>
                <Autocomplete options={Options.resultOptions} value={formik.values.result} onChange={(_, v) => formik.setFieldValue("result", v)} renderInput={(params) => <TextField {...params} size="small" sx={MasterTextFieldStyles} />} />
            </Grid>
            <Grid size={{ xs: 12, md: 8 }}>
                <FormLabel sx={labelStyles}>Reason</FormLabel>
                <TextField fullWidth size="small" {...formik.getFieldProps("reason")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormControlLabel control={<Checkbox checked={formik.values.auditor_sign} onChange={(e) => formik.setFieldValue("auditor_sign", e.target.checked)} />} label="Auditor's Sign" />
            </Grid>
            <Grid size={{ xs: 12, md: 12 }}>
                <FormLabel sx={labelStyles}>Major Clause in note sheet</FormLabel>
                <TextField fullWidth size="small" multiline rows={2} {...formik.getFieldProps("major_clause_note_sheet")} sx={MasterTextFieldStyles} />
            </Grid>
        </Grid>
    );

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

export default ProcurementChecklist;
