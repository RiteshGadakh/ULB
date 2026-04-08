import { useFormik, FieldArray, FormikProvider } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";

import {
    TextField,
    Button,
    CircularProgress,
    Grid,
    FormLabel,
    Autocomplete,
    FormControlLabel,
    Checkbox,
    Box,
    Typography,
    Divider,
    IconButton,
    Card,
    Table,
    TableBody,
    TableRow,
    TableCell,
    TableHead,
    TableContainer,
    Paper,
    Stepper,
    Step,
    StepLabel,
    StepButton,
} from "@mui/material";
import {
    Add,
    RemoveCircleOutline,
    Save,
    ArrowBack,
    ArrowForward,
    CheckCircleOutline,
    DescriptionOutlined,
} from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";
import PageContent from "@components/common/page/PageContent";
import PageHead from "@components/common/page/PageHead";

// ========== INTERFACES ==========
export interface PaymentDeduction {
    head: string;
    rate: number | string;
    amount: number | string;
    remark: string;
}

export interface VerificationItem {
    response: string;
    remark: string;
}

export interface BillEntry {
    bill_type: string;
    note_sheet_no: string;
    bill_amount: number | string;
    gross_payment: number | string;
    deduction: number | string;
    net_payment: number | string;
}

export interface PreviousComment {
    comment_of_previous_payment_id: number | string;
    response: string;
    remark: string;
}

export interface PaymentChecklistFormValues {
    // Basic Details
    name_of_ulb: string;
    month: string;
    financial_year: string;
    note_sheet_no: string;
    note_sheet_date: string;
    prepared_by: string;
    department: string;
    work_file_no: string;

    // Work Details
    name_of_work: string;
    estimated_amount: number | string;
    estimated_amount_prepared_by: string;

    // Technical Approval
    technical_approval_no: string;
    technical_approval_date: string;
    technical_approval_rs: number | string;
    technical_approval_name: string;
    technical_approval_designation: string;
    technical_approval_remark: string;

    // Admin Approval
    admin_approval_no: string;
    admin_approval_date: string;
    admin_approval_rs: number | string;
    admin_approval_name: string;
    admin_approval_designation: string;
    admin_approval_remark: string;

    // Tender Details
    tender_published_name: string;
    tender_published_date: string;
    newspaper_level: string;
    no_of_participants: number | string;

    // Contractor Details
    contractor_name: string;
    contractor_class: string;
    pan_no: string;
    tin_no: string;
    reason_for_selection: string;

    // Tender Committee Approval
    committee_approval_no: string;
    committee_approval_date: string;
    committee_approval_rs: number | string;
    headed_by: string;
    emd_no: string;
    emd_date: string;
    emd_rs: number | string;

    // Agreement
    agreement_no: string;
    agreement_date: string;
    agreement_rs: number | string;
    percentage_above: number | string;
    percentage_below: number | string;

    // Work Order
    work_order_no: string;
    work_order_date: string;
    work_order_rs: number | string;

    // Performance Guarantee
    performance_guarantee_amt: number | string;
    performance_guarantee_date: string;
    bank_name: string;
    fdr_no: string;

    // Work Progress
    date_of_commencement_wo: string;
    layout: string;
    completion_schedule: string;
    completion_actual: string;
    extended_date: string;
    extended_reason: string;
    penal_provision_agreement: string;

    // Measurement Book
    mb_no: string;
    mb_page: number | string;

    // Budget
    budget_availability_no: string;
    budget_availability_date: string;
    budget_availability_rs: number | string;
    scheme_name: string;
    remaining_balance_in_scheme: number | string;

    // Bill Details
    bill_no: string;
    bill_type: string;
    previous_payment_details: string;
    bill_entries: BillEntry[];

    // Comment on Previous Payment
    comment_on_previous_payment: string;

    // Verification Checklist
    verification_items: VerificationItem[];

    // Deduction
    gross_amount_incl_taxes: number | string;
    gst_amount: number | string;
    gross_amount_excl_gst: number | string;
    deduction_security_deposit_rate: number | string;
    deduction_security_deposit_amount: number | string;
    deduction_performance_deposit_rate: number | string;
    deduction_performance_deposit_amount: number | string;
    deduction_royalty_rate: number | string;
    deduction_royalty_amount: number | string;
    deduction_income_tax_rate: number | string;
    deduction_income_tax_amount: number | string;
    deduction_gst_tds_rate: number | string;
    deduction_gst_tds_amount: number | string;
    deduction_labor_welfare_rate: number | string;
    deduction_labor_welfare_amount: number | string;
    deduction_penalty_rate: number | string;
    deduction_penalty_amount: number | string;
    deduction_recovery_advance_rate: number | string;
    deduction_recovery_advance_amount: number | string;
    deduction_recovery_material_rate: number | string;
    deduction_recovery_material_amount: number | string;
    deduction_under_over_payment_rate: number | string;
    deduction_under_over_payment_amount: number | string;
    difference_agreement_invoice: number | string;
    net_amount_payable: number | string;
    add_gst_amount: number | string;
    net_amount_eligible: number | string;

    // Books of Accounts
    books_mb_rectified: boolean;
    books_memo_mode: boolean;
    books_cheque_register: boolean;
    books_cash_book: boolean;
    books_grant_register: boolean;
    books_work_file: boolean;
    books_budget_control: boolean;

    // Documents from Contractor
    docs_quality_test: boolean;
    docs_work_completion: boolean;
    docs_mining_clearance: boolean;
    docs_photographs: boolean;

    // Bill Tracking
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
    departmentOptions: ["Engineering", "Administration", "Finance", "Health", "Sanitation"],
    newspaperLevelOptions: ["District", "State", "National"],
    billTypeOptions: ["First Bill", "Running Bill", "Final Bill", "Advance Bill"],
    resultOptions: ["Pass", "Return", "Reject"],
    contractorClassOptions: ["Class A", "Class B", "Class C", "Class D"],
};

// ========== VERIFICATION CHECKLIST ITEMS ==========
const VERIFICATION_ITEMS = [
    "Whether measurement book & bill signed by the Sub-engineer of ULB",
    "Whether measurement book & bill signed by the Assistant-eng of ULB",
    "Whether measurement book & bill signed by the Executive-eng of ULB",
    "Whether measurement book signed by the Contractor",
    "Please check detailed calculation of MB with Sanctioned Estimate, If mistakes found",
    "Whether revised claim is less than actual amount, then proceed with revised value",
    "If revised claim is more than actual amount, return it to concerned engineer",
    "Prepare Calculation in Prescribed Calculation Sheet",
    "Whether Above/Below quoted in bid is added and deducted from bill amount",
    "Compare gross amount as approved in Voucher from excel sheet",
    "Gross amount approved by Sub Engineer",
    "Same amount approved by Assistant Engineer",
    "Same amount approved by Executive Engineer",
    "Same Amount forwarded by Commissioner/CMO",
    "Received by DC(f) and forwarded to Accounts officer",
];

// ========== STEP LABELS ==========
const STEPS = [
    "Basic & Work Details",
    "Approvals",
    "Tender & Contractor",
    "Agreement & Work Order",
    "Progress & Budget",
    "Billing & Payments",
    "Verification Checklist",
    "Deductions",
    "Books & Documents",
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
const PaymentChecklistForm = () => {
    const dispatch = useDispatch();
    const [activeStep, setActiveStep] = useState(0);

    const formik = useFormik<PaymentChecklistFormValues>({
        enableReinitialize: true,
        initialValues: {
            name_of_ulb: "",
            month: "",
            financial_year: "",
            note_sheet_no: "",
            note_sheet_date: "",
            prepared_by: "",
            department: "",
            work_file_no: "",
            name_of_work: "",
            estimated_amount: "",
            estimated_amount_prepared_by: "",
            technical_approval_no: "",
            technical_approval_date: "",
            technical_approval_rs: "",
            technical_approval_name: "",
            technical_approval_designation: "",
            technical_approval_remark: "",
            admin_approval_no: "",
            admin_approval_date: "",
            admin_approval_rs: "",
            admin_approval_name: "",
            admin_approval_designation: "",
            admin_approval_remark: "",
            tender_published_name: "",
            tender_published_date: "",
            newspaper_level: "",
            no_of_participants: "",
            contractor_name: "",
            contractor_class: "",
            pan_no: "",
            tin_no: "",
            reason_for_selection: "",
            committee_approval_no: "",
            committee_approval_date: "",
            committee_approval_rs: "",
            headed_by: "",
            emd_no: "",
            emd_date: "",
            emd_rs: "",
            agreement_no: "",
            agreement_date: "",
            agreement_rs: "",
            percentage_above: "",
            percentage_below: "",
            work_order_no: "",
            work_order_date: "",
            work_order_rs: "",
            performance_guarantee_amt: "",
            performance_guarantee_date: "",
            bank_name: "",
            fdr_no: "",
            date_of_commencement_wo: "",
            layout: "",
            completion_schedule: "",
            completion_actual: "",
            extended_date: "",
            extended_reason: "",
            penal_provision_agreement: "",
            mb_no: "",
            mb_page: "",
            budget_availability_no: "",
            budget_availability_date: "",
            budget_availability_rs: "",
            scheme_name: "",
            remaining_balance_in_scheme: "",
            bill_no: "",
            bill_type: "",
            previous_payment_details: "",
            bill_entries: [
                { bill_type: "", note_sheet_no: "", bill_amount: "", gross_payment: "", deduction: "", net_payment: "" },
            ],
            comment_on_previous_payment: "",
            verification_items: VERIFICATION_ITEMS.map(() => ({ response: "", remark: "" })),
            gross_amount_incl_taxes: "",
            gst_amount: "",
            gross_amount_excl_gst: "",
            deduction_security_deposit_rate: 5,
            deduction_security_deposit_amount: "",
            deduction_performance_deposit_rate: "",
            deduction_performance_deposit_amount: "",
            deduction_royalty_rate: "",
            deduction_royalty_amount: "",
            deduction_income_tax_rate: "",
            deduction_income_tax_amount: "",
            deduction_gst_tds_rate: "",
            deduction_gst_tds_amount: "",
            deduction_labor_welfare_rate: "",
            deduction_labor_welfare_amount: "",
            deduction_penalty_rate: "",
            deduction_penalty_amount: "",
            deduction_recovery_advance_rate: "",
            deduction_recovery_advance_amount: "",
            deduction_recovery_material_rate: "",
            deduction_recovery_material_amount: "",
            deduction_under_over_payment_rate: "",
            deduction_under_over_payment_amount: "",
            difference_agreement_invoice: "",
            net_amount_payable: "",
            add_gst_amount: "",
            net_amount_eligible: "",
            books_mb_rectified: false,
            books_memo_mode: false,
            books_cheque_register: false,
            books_cash_book: false,
            books_grant_register: false,
            books_work_file: false,
            books_budget_control: false,
            docs_quality_test: false,
            docs_work_completion: false,
            docs_mining_clearance: false,
            docs_photographs: false,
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
            department: Yup.string().required("Required"),
            name_of_work: Yup.string().required("Required"),
            estimated_amount: Yup.number().typeError("Must be a number").required("Required"),
        }),
        onSubmit: async (values) => {
            try {
                console.log("Form values:", values);
                dispatch(showSnackbar({ type: "success", message: "Checklist saved successfully" }));
            } catch {
                dispatch(showSnackbar({ type: "error", message: "Failed to save checklist" }));
            }
        },
    });

    const handleNext = () => setActiveStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    const handleBack = () => setActiveStep((prev) => Math.max(prev - 1, 0));

    // ========== RENDER STEP CONTENT ==========
    const renderStepContent = (step: number) => {
        switch (step) {
            case 0:
                return renderBasicAndWorkDetails();
            case 1:
                return renderApprovals();
            case 2:
                return renderTenderAndContractor();
            case 3:
                return renderAgreementAndWorkOrder();
            case 4:
                return renderProgressAndBudget();
            case 5:
                return renderBillingAndPayments();
            case 6:
                return renderVerificationChecklist();
            case 7:
                return renderDeductions();
            case 8:
                return renderBooksAndDocuments();
            default:
                return null;
        }
    };

    // ========== STEP 0: BASIC & WORK DETAILS ==========
    const renderBasicAndWorkDetails = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Basic Details" />

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Name of ULB *</FormLabel>
                <TextField
                    placeholder="Enter ULB Name"
                    fullWidth size="small"
                    {...formik.getFieldProps("name_of_ulb")}
                    error={formik.touched.name_of_ulb && Boolean(formik.errors.name_of_ulb)}
                    helperText={formik.touched.name_of_ulb && formik.errors.name_of_ulb}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Month *</FormLabel>
                <TextField
                    placeholder="e.g., January"
                    fullWidth size="small"
                    {...formik.getFieldProps("month")}
                    error={formik.touched.month && Boolean(formik.errors.month)}
                    helperText={formik.touched.month && formik.errors.month}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Financial Year *</FormLabel>
                <TextField
                    placeholder="2025-26"
                    fullWidth size="small"
                    {...formik.getFieldProps("financial_year")}
                    error={formik.touched.financial_year && Boolean(formik.errors.financial_year)}
                    helperText={formik.touched.financial_year && formik.errors.financial_year}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2.5 }}>
                <FormLabel sx={labelStyles}>Note Sheet No.</FormLabel>
                <TextField
                    placeholder="Enter Note Sheet No"
                    fullWidth size="small"
                    {...formik.getFieldProps("note_sheet_no")}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2.5 }}>
                <FormLabel sx={labelStyles}>Note Sheet Date</FormLabel>
                <TextField
                    type="date" fullWidth size="small"
                    {...formik.getFieldProps("note_sheet_date")}
                    sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Prepared By</FormLabel>
                <TextField
                    placeholder="Enter Name"
                    fullWidth size="small"
                    {...formik.getFieldProps("prepared_by")}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Zone / Department *</FormLabel>
                <Autocomplete
                    options={Options.departmentOptions}
                    value={formik.values.department || ""}
                    onChange={(_, val) => formik.setFieldValue("department", val || "")}
                    renderInput={(params) => (
                        <TextField
                            {...params} placeholder="Select Department" size="small"
                            error={formik.touched.department && Boolean(formik.errors.department)}
                            helperText={formik.touched.department && formik.errors.department}
                            sx={MasterTextFieldStyles}
                        />
                    )}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Work File No.</FormLabel>
                <TextField
                    placeholder="Enter File No"
                    fullWidth size="small"
                    {...formik.getFieldProps("work_file_no")}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <SectionHeader title="Work Details" />

            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Name of Work *</FormLabel>
                <TextField
                    placeholder="Enter Work Name"
                    fullWidth size="small"
                    {...formik.getFieldProps("name_of_work")}
                    error={formik.touched.name_of_work && Boolean(formik.errors.name_of_work)}
                    helperText={formik.touched.name_of_work && formik.errors.name_of_work}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Estimated Amount (Rs.) *</FormLabel>
                <TextField
                    placeholder="Enter Amount"
                    fullWidth size="small" type="number"
                    {...formik.getFieldProps("estimated_amount")}
                    error={formik.touched.estimated_amount && Boolean(formik.errors.estimated_amount)}
                    helperText={formik.touched.estimated_amount && formik.errors.estimated_amount}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Prepared By</FormLabel>
                <TextField
                    placeholder="Enter Name"
                    fullWidth size="small"
                    {...formik.getFieldProps("estimated_amount_prepared_by")}
                    sx={MasterTextFieldStyles}
                />
            </Grid>
        </Grid>
    );

    // ========== STEP 1: APPROVALS ==========
    const renderApprovals = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Technical Approval" />

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Approval No.</FormLabel>
                <TextField placeholder="Enter No." fullWidth size="small"
                    {...formik.getFieldProps("technical_approval_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2.5 }}>
                <FormLabel sx={labelStyles}>Date</FormLabel>
                <TextField type="date" fullWidth size="small"
                    {...formik.getFieldProps("technical_approval_date")} sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid size={{ xs: 12, md: 2.5 }}>
                <FormLabel sx={labelStyles}>Value (Rs.)</FormLabel>
                <TextField placeholder="Enter Amount" fullWidth size="small" type="number"
                    {...formik.getFieldProps("technical_approval_rs")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Approved By (Name)</FormLabel>
                <TextField placeholder="Name" fullWidth size="small"
                    {...formik.getFieldProps("technical_approval_name")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Designation</FormLabel>
                <TextField placeholder="Designation" fullWidth size="small"
                    {...formik.getFieldProps("technical_approval_designation")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12 }}>
                <FormLabel sx={labelStyles}>Remark</FormLabel>
                <TextField placeholder="Enter Remark" fullWidth size="small" multiline rows={2}
                    {...formik.getFieldProps("technical_approval_remark")} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="Admin Approval" />

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Approval No.</FormLabel>
                <TextField placeholder="Enter No." fullWidth size="small"
                    {...formik.getFieldProps("admin_approval_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2.5 }}>
                <FormLabel sx={labelStyles}>Date</FormLabel>
                <TextField type="date" fullWidth size="small"
                    {...formik.getFieldProps("admin_approval_date")} sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid size={{ xs: 12, md: 2.5 }}>
                <FormLabel sx={labelStyles}>Value (Rs.)</FormLabel>
                <TextField placeholder="Enter Amount" fullWidth size="small" type="number"
                    {...formik.getFieldProps("admin_approval_rs")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Approved By (Name)</FormLabel>
                <TextField placeholder="Name" fullWidth size="small"
                    {...formik.getFieldProps("admin_approval_name")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Designation</FormLabel>
                <TextField placeholder="Designation" fullWidth size="small"
                    {...formik.getFieldProps("admin_approval_designation")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12 }}>
                <FormLabel sx={labelStyles}>Remark</FormLabel>
                <TextField placeholder="Enter Remark" fullWidth size="small" multiline rows={2}
                    {...formik.getFieldProps("admin_approval_remark")} sx={MasterTextFieldStyles} />
            </Grid>
        </Grid>
    );

    // ========== STEP 2: TENDER & CONTRACTOR ==========
    const renderTenderAndContractor = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Tender Published In" />

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Newspaper Name</FormLabel>
                <TextField placeholder="Enter Name" fullWidth size="small"
                    {...formik.getFieldProps("tender_published_name")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Date</FormLabel>
                <TextField type="date" fullWidth size="small"
                    {...formik.getFieldProps("tender_published_date")} sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Newspaper Level</FormLabel>
                <Autocomplete
                    options={Options.newspaperLevelOptions}
                    value={formik.values.newspaper_level || ""}
                    onChange={(_, val) => formik.setFieldValue("newspaper_level", val || "")}
                    renderInput={(params) => (
                        <TextField {...params} placeholder="Select Level" size="small" sx={MasterTextFieldStyles} />
                    )}
                />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>No. of Participants</FormLabel>
                <TextField placeholder="Count" fullWidth size="small" type="number"
                    {...formik.getFieldProps("no_of_participants")} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="Selected Contractor" />

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Contractor Name</FormLabel>
                <TextField placeholder="Enter Name" fullWidth size="small"
                    {...formik.getFieldProps("contractor_name")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Class</FormLabel>
                <Autocomplete
                    options={Options.contractorClassOptions}
                    value={formik.values.contractor_class || ""}
                    onChange={(_, val) => formik.setFieldValue("contractor_class", val || "")}
                    renderInput={(params) => (
                        <TextField {...params} placeholder="Select" size="small" sx={MasterTextFieldStyles} />
                    )}
                />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>PAN No.</FormLabel>
                <TextField placeholder="ABCDE1234F" fullWidth size="small"
                    {...formik.getFieldProps("pan_no")} sx={MasterTextFieldStyles}
                    inputProps={{ style: { textTransform: "uppercase" } }} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>TIN No.</FormLabel>
                <TextField placeholder="Enter TIN" fullWidth size="small"
                    {...formik.getFieldProps("tin_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12 }}>
                <FormLabel sx={labelStyles}>Reason for Selection</FormLabel>
                <TextField placeholder="Enter Reason" fullWidth size="small" multiline rows={2}
                    {...formik.getFieldProps("reason_for_selection")} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="Tender Committee Approval" />

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Approval No.</FormLabel>
                <TextField placeholder="Enter No." fullWidth size="small"
                    {...formik.getFieldProps("committee_approval_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 2.5 }}>
                <FormLabel sx={labelStyles}>Date</FormLabel>
                <TextField type="date" fullWidth size="small"
                    {...formik.getFieldProps("committee_approval_date")} sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid size={{ xs: 12, md: 2.5 }}>
                <FormLabel sx={labelStyles}>Value (Rs.)</FormLabel>
                <TextField placeholder="Amount" fullWidth size="small" type="number"
                    {...formik.getFieldProps("committee_approval_rs")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Headed By</FormLabel>
                <TextField placeholder="Enter Name" fullWidth size="small"
                    {...formik.getFieldProps("headed_by")} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="EMD Details" />

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>EMD No.</FormLabel>
                <TextField placeholder="Enter No." fullWidth size="small"
                    {...formik.getFieldProps("emd_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Date</FormLabel>
                <TextField type="date" fullWidth size="small"
                    {...formik.getFieldProps("emd_date")} sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Amount (Rs.)</FormLabel>
                <TextField placeholder="Amount" fullWidth size="small" type="number"
                    {...formik.getFieldProps("emd_rs")} sx={MasterTextFieldStyles} />
            </Grid>
        </Grid>
    );

    // ========== STEP 3: AGREEMENT & WORK ORDER ==========
    const renderAgreementAndWorkOrder = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Agreement" />

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Agreement No.</FormLabel>
                <TextField placeholder="Enter No." fullWidth size="small"
                    {...formik.getFieldProps("agreement_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Date</FormLabel>
                <TextField type="date" fullWidth size="small"
                    {...formik.getFieldProps("agreement_date")} sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Value (Rs.)</FormLabel>
                <TextField placeholder="Amount" fullWidth size="small" type="number"
                    {...formik.getFieldProps("agreement_rs")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Percentage Above from SOR</FormLabel>
                <TextField placeholder="%" fullWidth size="small" type="number"
                    {...formik.getFieldProps("percentage_above")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Percentage Below from SOR</FormLabel>
                <TextField placeholder="%" fullWidth size="small" type="number"
                    {...formik.getFieldProps("percentage_below")} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="Work Order" />

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Work Order No.</FormLabel>
                <TextField placeholder="Enter No." fullWidth size="small"
                    {...formik.getFieldProps("work_order_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Date</FormLabel>
                <TextField type="date" fullWidth size="small"
                    {...formik.getFieldProps("work_order_date")} sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Value (Rs.)</FormLabel>
                <TextField placeholder="Amount" fullWidth size="small" type="number"
                    {...formik.getFieldProps("work_order_rs")} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="Performance Guarantee" />

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Amount (Rs.)</FormLabel>
                <TextField placeholder="Amount" fullWidth size="small" type="number"
                    {...formik.getFieldProps("performance_guarantee_amt")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Date</FormLabel>
                <TextField type="date" fullWidth size="small"
                    {...formik.getFieldProps("performance_guarantee_date")} sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Bank Name</FormLabel>
                <TextField placeholder="Enter Bank" fullWidth size="small"
                    {...formik.getFieldProps("bank_name")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>FDR No.</FormLabel>
                <TextField placeholder="Enter FDR No" fullWidth size="small"
                    {...formik.getFieldProps("fdr_no")} sx={MasterTextFieldStyles} />
            </Grid>
        </Grid>
    );

    // ========== STEP 4: PROGRESS & BUDGET ==========
    const renderProgressAndBudget = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Work Progress & Completion" />

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Date of Commencement (As per WO)</FormLabel>
                <TextField type="date" fullWidth size="small"
                    {...formik.getFieldProps("date_of_commencement_wo")} sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Layout</FormLabel>
                <TextField placeholder="Enter Layout" fullWidth size="small"
                    {...formik.getFieldProps("layout")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Completion Schedule</FormLabel>
                <TextField type="date" fullWidth size="small"
                    {...formik.getFieldProps("completion_schedule")} sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Completion Actual</FormLabel>
                <TextField type="date" fullWidth size="small"
                    {...formik.getFieldProps("completion_actual")} sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Extended Date of Completion</FormLabel>
                <TextField type="date" fullWidth size="small"
                    {...formik.getFieldProps("extended_date")} sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Reason for Extension</FormLabel>
                <TextField placeholder="Enter Reason" fullWidth size="small"
                    {...formik.getFieldProps("extended_reason")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Penal Provision as per Agreement</FormLabel>
                <TextField placeholder="Enter Provision" fullWidth size="small"
                    {...formik.getFieldProps("penal_provision_agreement")} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="Measurement Book" />

            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>MB No.</FormLabel>
                <TextField placeholder="Enter MB No" fullWidth size="small"
                    {...formik.getFieldProps("mb_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Page No.</FormLabel>
                <TextField placeholder="Enter Page No" fullWidth size="small" type="number"
                    {...formik.getFieldProps("mb_page")} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="Budget Availability" />

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Letter No.</FormLabel>
                <TextField placeholder="Enter No." fullWidth size="small"
                    {...formik.getFieldProps("budget_availability_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Date</FormLabel>
                <TextField type="date" fullWidth size="small"
                    {...formik.getFieldProps("budget_availability_date")} sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Amount (Rs.)</FormLabel>
                <TextField placeholder="Amount" fullWidth size="small" type="number"
                    {...formik.getFieldProps("budget_availability_rs")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Name of Scheme</FormLabel>
                <TextField placeholder="Enter Scheme" fullWidth size="small"
                    {...formik.getFieldProps("scheme_name")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Remaining Balance in Scheme (Rs.)</FormLabel>
                <TextField placeholder="Amount" fullWidth size="small" type="number"
                    {...formik.getFieldProps("remaining_balance_in_scheme")} sx={MasterTextFieldStyles} />
            </Grid>
        </Grid>
    );

    // ========== STEP 5: BILLING & PAYMENTS ==========
    const renderBillingAndPayments = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Bill Details" />

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Bill No. & Type</FormLabel>
                <TextField placeholder="Enter Bill No" fullWidth size="small"
                    {...formik.getFieldProps("bill_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Bill Type</FormLabel>
                <Autocomplete
                    options={Options.billTypeOptions}
                    value={formik.values.bill_type || ""}
                    onChange={(_, val) => formik.setFieldValue("bill_type", val || "")}
                    renderInput={(params) => (
                        <TextField {...params} placeholder="Select Type" size="small" sx={MasterTextFieldStyles} />
                    )}
                />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Details of Previous Payment</FormLabel>
                <TextField placeholder="Enter Details" fullWidth size="small"
                    {...formik.getFieldProps("previous_payment_details")} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="Bill Entries (Bill Type / Note Sheet No / Bill Amount / Gross Payment / Deduction / Net Payment)" />

            <FieldArray name="bill_entries">
                {({ push, remove }) => (
                    <>
                        {formik.values.bill_entries.map((entry, index) => (
                            <React.Fragment key={index}>
                                <Grid size={{ xs: 12, md: 2 }}>
                                    <FormLabel sx={labelStyles}>Bill Type</FormLabel>
                                    <Autocomplete
                                        options={Options.billTypeOptions}
                                        value={entry.bill_type || ""}
                                        onChange={(_, val) => formik.setFieldValue(`bill_entries[${index}].bill_type`, val || "")}
                                        renderInput={(params) => (
                                            <TextField {...params} placeholder="Type" size="small" sx={MasterTextFieldStyles} />
                                        )}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 2 }}>
                                    <FormLabel sx={labelStyles}>Note Sheet No</FormLabel>
                                    <TextField placeholder="No." fullWidth size="small"
                                        value={entry.note_sheet_no}
                                        onChange={(e) => formik.setFieldValue(`bill_entries[${index}].note_sheet_no`, e.target.value)}
                                        sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 2 }}>
                                    <FormLabel sx={labelStyles}>Bill Amount</FormLabel>
                                    <TextField placeholder="0" fullWidth size="small" type="number"
                                        value={entry.bill_amount}
                                        onChange={(e) => formik.setFieldValue(`bill_entries[${index}].bill_amount`, e.target.value)}
                                        sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 2 }}>
                                    <FormLabel sx={labelStyles}>Gross Payment</FormLabel>
                                    <TextField placeholder="0" fullWidth size="small" type="number"
                                        value={entry.gross_payment}
                                        onChange={(e) => formik.setFieldValue(`bill_entries[${index}].gross_payment`, e.target.value)}
                                        sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 1.5 }}>
                                    <FormLabel sx={labelStyles}>Deduction</FormLabel>
                                    <TextField placeholder="0" fullWidth size="small" type="number"
                                        value={entry.deduction}
                                        onChange={(e) => formik.setFieldValue(`bill_entries[${index}].deduction`, e.target.value)}
                                        sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 1.5 }}>
                                    <FormLabel sx={labelStyles}>Net Payment</FormLabel>
                                    <TextField placeholder="0" fullWidth size="small" type="number"
                                        value={entry.net_payment}
                                        onChange={(e) => formik.setFieldValue(`bill_entries[${index}].net_payment`, e.target.value)}
                                        sx={MasterTextFieldStyles} />
                                </Grid>
                                <Grid size={{ xs: 12, md: 1 }} sx={{ display: "flex", gap: 0.5, alignItems: "flex-end", pb: 1 }}>
                                    <IconButton color="error" onClick={() => remove(index)}
                                        disabled={formik.values.bill_entries.length === 1}>
                                        <RemoveCircleOutline />
                                    </IconButton>
                                    {index === formik.values.bill_entries.length - 1 && (
                                        <IconButton color="primary"
                                            onClick={() => push({ bill_type: "", note_sheet_no: "", bill_amount: "", gross_payment: "", deduction: "", net_payment: "" })}>
                                            <Add />
                                        </IconButton>
                                    )}
                                </Grid>
                                {index < formik.values.bill_entries.length - 1 && (
                                    <Grid size={{ xs: 12 }}><Divider sx={{ my: 1 }} /></Grid>
                                )}
                            </React.Fragment>
                        ))}
                    </>
                )}
            </FieldArray>

            <SectionHeader title="Comment on Previous Payment" />

            <Grid size={{ xs: 12 }}>
                <TextField placeholder="Enter comments on previous payment, if any" fullWidth size="small" multiline rows={3}
                    {...formik.getFieldProps("comment_on_previous_payment")} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="Bill Tracking" />

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Date of Bill Received</FormLabel>
                <TextField type="date" fullWidth size="small"
                    {...formik.getFieldProps("date_of_bill_received")} sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Received From</FormLabel>
                <TextField placeholder="Source" fullWidth size="small"
                    {...formik.getFieldProps("date_of_bill_received_from")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Date of Bill Forwarded</FormLabel>
                <TextField type="date" fullWidth size="small"
                    {...formik.getFieldProps("date_of_bill_forwarded")} sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Forwarded To</FormLabel>
                <TextField placeholder="Destination" fullWidth size="small"
                    {...formik.getFieldProps("date_of_bill_forwarded_to")} sx={MasterTextFieldStyles} />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Result</FormLabel>
                <Autocomplete
                    options={Options.resultOptions}
                    value={formik.values.result || ""}
                    onChange={(_, val) => formik.setFieldValue("result", val || "")}
                    renderInput={(params) => (
                        <TextField {...params} placeholder="Pass / Return / Reject" size="small" sx={MasterTextFieldStyles} />
                    )}
                />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Reason</FormLabel>
                <TextField placeholder="Enter Reason" fullWidth size="small"
                    {...formik.getFieldProps("reason")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Major Clause in Note Sheet</FormLabel>
                <TextField placeholder="Enter Clause" fullWidth size="small"
                    {...formik.getFieldProps("major_clause_note_sheet")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormControlLabel
                    control={
                        <Checkbox checked={formik.values.auditor_sign}
                            onChange={(e) => formik.setFieldValue("auditor_sign", e.target.checked)} />
                    }
                    label="Auditor's Sign"
                />
            </Grid>
        </Grid>
    );

    // ========== STEP 6: VERIFICATION CHECKLIST ==========
    const renderVerificationChecklist = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Verification Checklist (Refer Note Sheet)" />

            <Grid size={{ xs: 12 }}>
                <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: "12px" }}>
                    <Table size="small">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: "#f1f5f9" }}>
                                <TableCell sx={{ fontWeight: 700, width: "60px" }}>S.No</TableCell>
                                <TableCell sx={{ fontWeight: 700 }}>Particular</TableCell>
                                <TableCell sx={{ fontWeight: 700, width: "200px" }}>Response</TableCell>
                                <TableCell sx={{ fontWeight: 700, width: "200px" }}>Remark</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {VERIFICATION_ITEMS.map((item, index) => {
                                const sNo = index < 4 ? (index < 3 ? `1.${index + 1}` : "2") :
                                    index === 4 ? "3" : index === 5 ? "3.1" : index === 6 ? "3.2" :
                                        `${index - 3}`;
                                return (
                                    <TableRow key={index} hover>
                                        <TableCell sx={{ fontSize: "13px" }}>{sNo}</TableCell>
                                        <TableCell sx={{ fontSize: "13px" }}>{item}</TableCell>
                                        <TableCell>
                                            <TextField
                                                placeholder="Yes / No / NA"
                                                fullWidth size="small"
                                                value={formik.values.verification_items[index]?.response || ""}
                                                onChange={(e) => formik.setFieldValue(`verification_items[${index}].response`, e.target.value)}
                                                sx={MasterTextFieldStyles}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <TextField
                                                placeholder="Remark"
                                                fullWidth size="small"
                                                value={formik.values.verification_items[index]?.remark || ""}
                                                onChange={(e) => formik.setFieldValue(`verification_items[${index}].remark`, e.target.value)}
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

    // ========== STEP 7: DEDUCTIONS ==========
    const renderDeductions = () => {
        const deductionRows = [
            { label: "Security Deposit", rateField: "deduction_security_deposit_rate", amountField: "deduction_security_deposit_amount", prefix: "Less:" },
            { label: "Performance Deposit", rateField: "deduction_performance_deposit_rate", amountField: "deduction_performance_deposit_amount", prefix: "Less:" },
            { label: "Royalty / Mining Cess", rateField: "deduction_royalty_rate", amountField: "deduction_royalty_amount", prefix: "Less:" },
            { label: "Income Tax (TDS)", rateField: "deduction_income_tax_rate", amountField: "deduction_income_tax_amount", prefix: "Less:" },
            { label: "GST (TDS)", rateField: "deduction_gst_tds_rate", amountField: "deduction_gst_tds_amount", prefix: "Less:" },
            { label: "Labor Welfare Fund", rateField: "deduction_labor_welfare_rate", amountField: "deduction_labor_welfare_amount", prefix: "Less:" },
            { label: "Penalty / LD", rateField: "deduction_penalty_rate", amountField: "deduction_penalty_amount", prefix: "Less:" },
            { label: "Recovery of Advance", rateField: "deduction_recovery_advance_rate", amountField: "deduction_recovery_advance_amount", prefix: "Less:" },
            { label: "Recovery of Material", rateField: "deduction_recovery_material_rate", amountField: "deduction_recovery_material_amount", prefix: "Less:" },
            { label: "Under/Over Payment in Last Bill", rateField: "deduction_under_over_payment_rate", amountField: "deduction_under_over_payment_amount", prefix: "Less/Add:" },
        ];

        return (
            <Grid container spacing={2}>
                <SectionHeader title="Deduction Details" />

                <Grid size={{ xs: 12 }}>
                    <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: "12px" }}>
                        <Table size="small">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: "#f1f5f9" }}>
                                    <TableCell sx={{ fontWeight: 700 }}>Head</TableCell>
                                    <TableCell sx={{ fontWeight: 700, width: "150px" }}>Rate (%)</TableCell>
                                    <TableCell sx={{ fontWeight: 700, width: "180px" }}>Amount (Rs.)</TableCell>
                                    <TableCell sx={{ fontWeight: 700, width: "200px" }}>Remark</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {/* Gross Amount */}
                                <TableRow sx={{ backgroundColor: "#f8fafc" }}>
                                    <TableCell sx={{ fontWeight: 600 }}>Gross Amount (Including All Taxes, Duties etc)</TableCell>
                                    <TableCell>-</TableCell>
                                    <TableCell>
                                        <TextField placeholder="0" fullWidth size="small" type="number"
                                            value={formik.values.gross_amount_incl_taxes}
                                            onChange={(e) => formik.setFieldValue("gross_amount_incl_taxes", e.target.value)}
                                            sx={MasterTextFieldStyles} />
                                    </TableCell>
                                    <TableCell>-</TableCell>
                                </TableRow>
                                {/* GST Amount */}
                                <TableRow>
                                    <TableCell>GST Amount (if applicable)</TableCell>
                                    <TableCell>-</TableCell>
                                    <TableCell>
                                        <TextField placeholder="0" fullWidth size="small" type="number"
                                            value={formik.values.gst_amount}
                                            onChange={(e) => formik.setFieldValue("gst_amount", e.target.value)}
                                            sx={MasterTextFieldStyles} />
                                    </TableCell>
                                    <TableCell>-</TableCell>
                                </TableRow>
                                {/* Gross excl GST */}
                                <TableRow sx={{ backgroundColor: "#f8fafc" }}>
                                    <TableCell sx={{ fontWeight: 600 }}>Gross Amount as approved by Auditor/Accounts Officer exclusive of GST</TableCell>
                                    <TableCell>-</TableCell>
                                    <TableCell>
                                        <TextField placeholder="0" fullWidth size="small" type="number"
                                            value={formik.values.gross_amount_excl_gst}
                                            onChange={(e) => formik.setFieldValue("gross_amount_excl_gst", e.target.value)}
                                            sx={MasterTextFieldStyles} />
                                    </TableCell>
                                    <TableCell>-</TableCell>
                                </TableRow>

                                {/* Deduction Rows */}
                                {deductionRows.map((row, index) => (
                                    <TableRow key={row.rateField} hover>
                                        <TableCell>
                                            <Typography variant="body2" sx={{ color: "#475569" }}>
                                                {row.prefix} {row.label}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <TextField placeholder="%" fullWidth size="small" type="number"
                                                value={(formik.values as any)[row.rateField]}
                                                onChange={(e) => formik.setFieldValue(row.rateField, e.target.value)}
                                                sx={MasterTextFieldStyles} />
                                        </TableCell>
                                        <TableCell>
                                            <TextField placeholder="0" fullWidth size="small" type="number"
                                                value={(formik.values as any)[row.amountField]}
                                                onChange={(e) => formik.setFieldValue(row.amountField, e.target.value)}
                                                sx={MasterTextFieldStyles} />
                                        </TableCell>
                                        <TableCell>-</TableCell>
                                    </TableRow>
                                ))}

                                {/* Difference */}
                                <TableRow>
                                    <TableCell>Difference in Amount as per agreement and total invoice till date</TableCell>
                                    <TableCell>-</TableCell>
                                    <TableCell>
                                        <TextField placeholder="0" fullWidth size="small" type="number"
                                            value={formik.values.difference_agreement_invoice}
                                            onChange={(e) => formik.setFieldValue("difference_agreement_invoice", e.target.value)}
                                            sx={MasterTextFieldStyles} />
                                    </TableCell>
                                    <TableCell>-</TableCell>
                                </TableRow>

                                {/* Net Amount Payable */}
                                <TableRow sx={{ backgroundColor: "#ecfdf5" }}>
                                    <TableCell sx={{ fontWeight: 700 }}>Net Amount Payable for Payment</TableCell>
                                    <TableCell>-</TableCell>
                                    <TableCell>
                                        <TextField placeholder="0" fullWidth size="small" type="number"
                                            value={formik.values.net_amount_payable}
                                            onChange={(e) => formik.setFieldValue("net_amount_payable", e.target.value)}
                                            sx={MasterTextFieldStyles} />
                                    </TableCell>
                                    <TableCell>-</TableCell>
                                </TableRow>

                                {/* Add GST */}
                                <TableRow>
                                    <TableCell>Add: GST Amount (if applicable)</TableCell>
                                    <TableCell>-</TableCell>
                                    <TableCell>
                                        <TextField placeholder="0" fullWidth size="small" type="number"
                                            value={formik.values.add_gst_amount}
                                            onChange={(e) => formik.setFieldValue("add_gst_amount", e.target.value)}
                                            sx={MasterTextFieldStyles} />
                                    </TableCell>
                                    <TableCell>-</TableCell>
                                </TableRow>

                                {/* Net Amount Eligible */}
                                <TableRow sx={{ backgroundColor: "#dbeafe" }}>
                                    <TableCell sx={{ fontWeight: 700, fontSize: "14px" }}>Net Amount Eligible for Payment</TableCell>
                                    <TableCell>-</TableCell>
                                    <TableCell>
                                        <TextField placeholder="0" fullWidth size="small" type="number"
                                            value={formik.values.net_amount_eligible}
                                            onChange={(e) => formik.setFieldValue("net_amount_eligible", e.target.value)}
                                            sx={{ ...MasterTextFieldStyles, "& .MuiOutlinedInput-root": { ...MasterTextFieldStyles["& .MuiOutlinedInput-root"], fontWeight: 700 } }} />
                                    </TableCell>
                                    <TableCell>-</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Grid>
            </Grid>
        );
    };

    // ========== STEP 8: BOOKS & DOCUMENTS ==========
    const renderBooksAndDocuments = () => (
        <Grid container spacing={2}>
            <SectionHeader title="C. Books of Accounts to be Updated" />

            <Grid size={{ xs: 12 }}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: "12px" }}>
                    <Grid container spacing={1}>
                        {[
                            { field: "books_mb_rectified", label: "1. Measurement Book - Sign and Stamp on rectified places" },
                            { field: "books_memo_mode", label: "2. Memo and Mode of Payment in measurement book" },
                            { field: "books_cheque_register", label: "3. Cheque issue register" },
                            { field: "books_cash_book", label: "4. Cash Book" },
                            { field: "books_grant_register", label: "5. Grant Register" },
                            { field: "books_work_file", label: "6. Work File" },
                            { field: "books_budget_control", label: "7. Budget Control Register" },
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

            <SectionHeader title="D. Documents to be Collected from Contractor in Final Bill" />

            <Grid size={{ xs: 12 }}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: "12px" }}>
                    <Grid container spacing={1}>
                        {[
                            { field: "docs_quality_test", label: "1. Quality Test Report as per Agreement" },
                            { field: "docs_work_completion", label: "2. Work Completion Certificate" },
                            { field: "docs_mining_clearance", label: "3. Clearance Certificate from Mining Department" },
                            { field: "docs_photographs", label: "4. Photographs of Building, Roads, Drains etc." },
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

    return (
        <FormikProvider value={formik}>
            <PageContent>
                <PageHead
                    primary="Checklist for Payment of Contractor"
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

export default PaymentChecklistForm;
