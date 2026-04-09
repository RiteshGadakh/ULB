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
export interface InvoiceEntry {
    bill_no_date: string;
    selected_vendor: string;
    gross_bill_amount: number | string;
    taxes_other_adjustments: number | string;
    net_bill_amount: number | string;
    remarks: string;
}

export interface VerificationItem {
    response: string;
    remark: string;
}

export interface RepairChecklistFormValues {
    // Basic Details
    name_of_ulb: string;
    month: string;
    financial_year: string;
    note_sheet_no: string;
    note_sheet_date: string;
    prepared_by: string;
    zone_dept: string;
    work_file_no: string;
    demand_raised_by: string;
    details_of_repair_work: string;

    // Technical Approval
    technical_approval_no: string;
    technical_approval_date: string;
    technical_approval_value: number | string;
    technical_approval_remarks: string;

    // Admin Approval
    admin_approval_no: string;
    admin_approval_date: string;
    admin_approval_value: number | string;
    admin_approval_remarks: string;

    // Estimate & Source of Fund
    estimate_prepared_by_name: string;
    estimate_amount: number | string;
    source_of_fund: string;
    balance_as_per_budget: number | string;

    // Motor Vehicle Details (conditional)
    is_motor_vehicle: boolean;
    log_book_maintained: string;
    log_book_no: string;
    vehicle_no: string;
    log_book_maintained_by: string;
    details_of_previous_repair: string;
    motor_vehicle_remarks: string;

    // Invoice Details
    invoice_entries: InvoiceEntry[];
    comment_on_previous_payment: string;

    // Verification Checklist (S.No. items)
    verification_items: VerificationItem[];

    // Books of Accounts
    books_cheque_register: boolean;
    books_cash_book: boolean;
    books_work_file: boolean;
    books_grant_register: boolean;

    // Documents from Supplier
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
    departmentOptions: ["Engineering", "Administration", "Finance", "Health", "Sanitation", "Motor Vehicle"],
    resultOptions: ["Pass", "Return", "Reject"],
    logBookOptions: ["Yes", "No", "N/A"],
};

// ========== VERIFICATION CHECKLIST ITEMS (from Excel) ==========
const VERIFICATION_ITEMS = [
    { sno: "1.1", label: "Whether Log Book is properly maintained & Signed (If Applicable)" },
    { sno: "1.2", label: "Whether repair & Maint. work is approved by competent Authority" },
    { sno: "1.3", label: "Whether payment is likely to be made within 20 days of invoice raised" },
    { sno: "1.4", label: "In case of late payment without appropriate reason, interest at prevailing bank rate to be paid along with payment" },
    { sno: "1.5", label: "Prepare Calculation in Prescribed excel sheet" },
];

// ========== STEPS ==========
const STEPS = [
    "Basic Details",
    "Approvals & Estimate",
    "Motor Vehicle",
    "Invoice Details",
    "Verification Checklist",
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
const RepairChecklist = () => {
    const dispatch = useDispatch();
    const [activeStep, setActiveStep] = useState(0);

    const formik = useFormik<RepairChecklistFormValues>({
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
            demand_raised_by: "",
            details_of_repair_work: "",

            technical_approval_no: "",
            technical_approval_date: "",
            technical_approval_value: "",
            technical_approval_remarks: "",

            admin_approval_no: "",
            admin_approval_date: "",
            admin_approval_value: "",
            admin_approval_remarks: "",

            estimate_prepared_by_name: "",
            estimate_amount: "",
            source_of_fund: "",
            balance_as_per_budget: "",

            is_motor_vehicle: false,
            log_book_maintained: "",
            log_book_no: "",
            vehicle_no: "",
            log_book_maintained_by: "",
            details_of_previous_repair: "",
            motor_vehicle_remarks: "",

            invoice_entries: [
                { bill_no_date: "", selected_vendor: "", gross_bill_amount: "", taxes_other_adjustments: "", net_bill_amount: "", remarks: "" },
            ],
            comment_on_previous_payment: "",

            verification_items: VERIFICATION_ITEMS.map(() => ({ response: "", remark: "" })),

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
            demand_raised_by: Yup.string().required("Demand Raised By is required"),
            details_of_repair_work: Yup.string().required("Details of Repair Work is required"),

            technical_approval_no: Yup.string().required("Technical Approval No. is required"),
            technical_approval_date: Yup.string().required("Technical Approval Date is required"),
            technical_approval_value: Yup.number().typeError("Must be a number").required("Technical Approval Value is required"),
            technical_approval_remarks: Yup.string().required("Technical Approval Remarks is required"),

            admin_approval_no: Yup.string().required("Admin Approval No. is required"),
            admin_approval_date: Yup.string().required("Admin Approval Date is required"),
            admin_approval_value: Yup.number().typeError("Must be a number").required("Admin Approval Value is required"),
            admin_approval_remarks: Yup.string().required("Admin Approval Remarks is required"),

            estimate_prepared_by_name: Yup.string().required("Estimate Prepared By Name is required"),
            estimate_amount: Yup.number().typeError("Must be a number").required("Estimate Amount is required"),
            source_of_fund: Yup.string().required("Source of Fund is required"),
            balance_as_per_budget: Yup.number().typeError("Must be a number").required("Balance as per Budget is required"),

            log_book_maintained: Yup.string().when("is_motor_vehicle", {
                is: true,
                then: (schema) => schema.required("Log Book Maintained status is required"),
                otherwise: (schema) => schema.notRequired(),
            }),
            log_book_no: Yup.string().when("is_motor_vehicle", {
                is: true,
                then: (schema) => schema.required("Log Book No. is required"),
                otherwise: (schema) => schema.notRequired(),
            }),
            vehicle_no: Yup.string().when("is_motor_vehicle", {
                is: true,
                then: (schema) => schema.required("Vehicle No. is required"),
                otherwise: (schema) => schema.notRequired(),
            }),
            log_book_maintained_by: Yup.string().when("is_motor_vehicle", {
                is: true,
                then: (schema) => schema.required("Log Book Maintained By is required"),
                otherwise: (schema) => schema.notRequired(),
            }),
            details_of_previous_repair: Yup.string().when("is_motor_vehicle", {
                is: true,
                then: (schema) => schema.required("Details of Previous Repair is required"),
                otherwise: (schema) => schema.notRequired(),
            }),

            invoice_entries: Yup.array().of(
                Yup.object({
                    bill_no_date: Yup.string().required("Bill No. & Date is required"),
                    selected_vendor: Yup.string().required("Vendor is required"),
                    gross_bill_amount: Yup.number().typeError("Must be a number").required("Gross Bill Amount is required"),
                    taxes_other_adjustments: Yup.number().typeError("Must be a number").required("Taxes/Adjustments is required"),
                    net_bill_amount: Yup.number().typeError("Must be a number").required("Net Bill Amount is required"),
                })
            ).min(1, "At least one invoice entry is required"),

            comment_on_previous_payment: Yup.string().required("Comment on previous payment is required"),

            verification_items: Yup.array().of(
                Yup.object({
                    response: Yup.string().required("Response is required"),
                })
            ),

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
                dispatch(showSnackbar({ type: "success", message: "Repair & Maintenance Checklist saved successfully" }));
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
            case 1: return renderApprovalsAndEstimate();
            case 2: return renderMotorVehicle();
            case 3: return renderInvoiceDetails();
            case 4: return renderVerificationChecklist();
            case 5: return renderBooksAndDocuments();
            case 6: return renderBillTracking();
            default: return null;
        }
    };

    // ========== STEP 0: BASIC DETAILS ==========
    const renderBasicDetails = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Checklist for Repair & Maintenance — Basic Details" />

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
                    placeholder="Enter Note Sheet No." fullWidth size="small"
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

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Demand Raised By *</FormLabel>
                <TextField
                    placeholder="Enter Name / Dept." fullWidth size="small"
                    {...formik.getFieldProps("demand_raised_by")}
                    error={formik.touched.demand_raised_by && Boolean(formik.errors.demand_raised_by)}
                    helperText={formik.touched.demand_raised_by && formik.errors.demand_raised_by}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12 }}>
                <FormLabel sx={labelStyles}>Details of Repair Work *</FormLabel>
                <TextField
                    placeholder="Describe the repair / maintenance work in detail"
                    fullWidth size="small" multiline rows={3}
                    {...formik.getFieldProps("details_of_repair_work")}
                    error={formik.touched.details_of_repair_work && Boolean(formik.errors.details_of_repair_work)}
                    helperText={formik.touched.details_of_repair_work && formik.errors.details_of_repair_work}
                    sx={MasterTextFieldStyles}
                />
            </Grid>
        </Grid>
    );

    // ========== STEP 1: APPROVALS & ESTIMATE ==========
    const renderApprovalsAndEstimate = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Technical Approval" />

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Approval No. *</FormLabel>
                <TextField
                    placeholder="Enter No." fullWidth size="small"
                    {...formik.getFieldProps("technical_approval_no")}
                    error={formik.touched.technical_approval_no && Boolean(formik.errors.technical_approval_no)}
                    helperText={formik.touched.technical_approval_no && formik.errors.technical_approval_no}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Date *</FormLabel>
                <TextField
                    type="date" fullWidth size="small"
                    {...formik.getFieldProps("technical_approval_date")}
                    error={formik.touched.technical_approval_date && Boolean(formik.errors.technical_approval_date)}
                    helperText={formik.touched.technical_approval_date && formik.errors.technical_approval_date}
                    sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Value (Rs.) *</FormLabel>
                <TextField
                    placeholder="Enter Value" fullWidth size="small" type="number"
                    {...formik.getFieldProps("technical_approval_value")}
                    error={formik.touched.technical_approval_value && Boolean(formik.errors.technical_approval_value)}
                    helperText={formik.touched.technical_approval_value && formik.errors.technical_approval_value}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Remarks *</FormLabel>
                <TextField
                    placeholder="Enter Remarks" fullWidth size="small"
                    {...formik.getFieldProps("technical_approval_remarks")}
                    error={formik.touched.technical_approval_remarks && Boolean(formik.errors.technical_approval_remarks)}
                    helperText={formik.touched.technical_approval_remarks && formik.errors.technical_approval_remarks}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <SectionHeader title="Admin Approval" />

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Approval No. *</FormLabel>
                <TextField
                    placeholder="Enter No." fullWidth size="small"
                    {...formik.getFieldProps("admin_approval_no")}
                    error={formik.touched.admin_approval_no && Boolean(formik.errors.admin_approval_no)}
                    helperText={formik.touched.admin_approval_no && formik.errors.admin_approval_no}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Date *</FormLabel>
                <TextField
                    type="date" fullWidth size="small"
                    {...formik.getFieldProps("admin_approval_date")}
                    error={formik.touched.admin_approval_date && Boolean(formik.errors.admin_approval_date)}
                    helperText={formik.touched.admin_approval_date && formik.errors.admin_approval_date}
                    sx={MasterTextFieldStyles}
                    InputLabelProps={{ shrink: true }}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Value (Rs.) *</FormLabel>
                <TextField
                    placeholder="Enter Value" fullWidth size="small" type="number"
                    {...formik.getFieldProps("admin_approval_value")}
                    error={formik.touched.admin_approval_value && Boolean(formik.errors.admin_approval_value)}
                    helperText={formik.touched.admin_approval_value && formik.errors.admin_approval_value}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Remarks *</FormLabel>
                <TextField
                    placeholder="Enter Remarks" fullWidth size="small"
                    {...formik.getFieldProps("admin_approval_remarks")}
                    error={formik.touched.admin_approval_remarks && Boolean(formik.errors.admin_approval_remarks)}
                    helperText={formik.touched.admin_approval_remarks && formik.errors.admin_approval_remarks}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <SectionHeader title="Estimate & Source of Fund" />

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Estimate Prepared By (Name) *</FormLabel>
                <TextField
                    placeholder="Enter Name" fullWidth size="small"
                    {...formik.getFieldProps("estimate_prepared_by_name")}
                    error={formik.touched.estimate_prepared_by_name && Boolean(formik.errors.estimate_prepared_by_name)}
                    helperText={formik.touched.estimate_prepared_by_name && formik.errors.estimate_prepared_by_name}
                    sx={MasterTextFieldStyles}
                />
            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
                <FormLabel sx={labelStyles}>Estimate Amount (Rs.) *</FormLabel>
                <TextField
                    placeholder="Enter Amount" fullWidth size="small" type="number"
                    {...formik.getFieldProps("estimate_amount")}
                    error={formik.touched.estimate_amount && Boolean(formik.errors.estimate_amount)}
                    helperText={formik.touched.estimate_amount && formik.errors.estimate_amount}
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

            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Balance as per Budget (Rs.) *</FormLabel>
                <TextField
                    placeholder="Enter Balance" fullWidth size="small" type="number"
                    {...formik.getFieldProps("balance_as_per_budget")}
                    error={formik.touched.balance_as_per_budget && Boolean(formik.errors.balance_as_per_budget)}
                    helperText={formik.touched.balance_as_per_budget && formik.errors.balance_as_per_budget}
                    sx={MasterTextFieldStyles}
                />
            </Grid>
        </Grid>
    );

    // ========== STEP 2: MOTOR VEHICLE ==========
    const renderMotorVehicle = () => (
        <Grid container spacing={2}>
            <SectionHeader title="In Case of Repairing of Motor Vehicle" />

            <Grid size={{ xs: 12 }}>
                <FormControlLabel
                    control={
                        <Checkbox
                            checked={formik.values.is_motor_vehicle}
                            onChange={(e) => formik.setFieldValue("is_motor_vehicle", e.target.checked)}
                            sx={{ "&.Mui-checked": { color: "#4F46E5" } }}
                        />
                    }
                    label={
                        <Typography variant="body2" sx={{ color: "#334155", fontWeight: 600 }}>
                            This is a Motor Vehicle Repair Case
                        </Typography>
                    }
                />
            </Grid>

            {formik.values.is_motor_vehicle && (
                <>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <FormLabel sx={labelStyles}>Whether Log Book Maintained *</FormLabel>
                        <Autocomplete
                            options={Options.logBookOptions}
                            value={formik.values.log_book_maintained || ""}
                            onChange={(_, val) => formik.setFieldValue("log_book_maintained", val || "")}
                            renderInput={(params) => (
                                <TextField
                                    {...params} placeholder="Select" size="small"
                                    error={formik.touched.log_book_maintained && Boolean(formik.errors.log_book_maintained)}
                                    helperText={formik.touched.log_book_maintained && formik.errors.log_book_maintained}
                                    sx={MasterTextFieldStyles}
                                />
                            )}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 4 }}>
                        <FormLabel sx={labelStyles}>Log Book No. *</FormLabel>
                        <TextField
                            placeholder="Enter Log Book No." fullWidth size="small"
                            {...formik.getFieldProps("log_book_no")}
                            error={formik.touched.log_book_no && Boolean(formik.errors.log_book_no)}
                            helperText={formik.touched.log_book_no && formik.errors.log_book_no}
                            sx={MasterTextFieldStyles}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 4 }}>
                        <FormLabel sx={labelStyles}>Vehicle No. *</FormLabel>
                        <TextField
                            placeholder="e.g., MH15AB1234" fullWidth size="small"
                            {...formik.getFieldProps("vehicle_no")}
                            error={formik.touched.vehicle_no && Boolean(formik.errors.vehicle_no)}
                            helperText={formik.touched.vehicle_no && formik.errors.vehicle_no}
                            sx={MasterTextFieldStyles}
                            inputProps={{ style: { textTransform: "uppercase" } }}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 4 }}>
                        <FormLabel sx={labelStyles}>Log Book Maintained By *</FormLabel>
                        <TextField
                            placeholder="Enter Name" fullWidth size="small"
                            {...formik.getFieldProps("log_book_maintained_by")}
                            error={formik.touched.log_book_maintained_by && Boolean(formik.errors.log_book_maintained_by)}
                            helperText={formik.touched.log_book_maintained_by && formik.errors.log_book_maintained_by}
                            sx={MasterTextFieldStyles}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 5 }}>
                        <FormLabel sx={labelStyles}>Details of Previous Repair of Same Nature *</FormLabel>
                        <TextField
                            placeholder="Describe previous repair details" fullWidth size="small" multiline rows={2}
                            {...formik.getFieldProps("details_of_previous_repair")}
                            error={formik.touched.details_of_previous_repair && Boolean(formik.errors.details_of_previous_repair)}
                            helperText={formik.touched.details_of_previous_repair && formik.errors.details_of_previous_repair}
                            sx={MasterTextFieldStyles}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 3 }}>
                        <FormLabel sx={labelStyles}>Remarks</FormLabel>
                        <TextField
                            placeholder="Enter Remarks" fullWidth size="small" multiline rows={2}
                            {...formik.getFieldProps("motor_vehicle_remarks")}
                            sx={MasterTextFieldStyles}
                        />
                    </Grid>
                </>
            )}

            {!formik.values.is_motor_vehicle && (
                <Grid size={{ xs: 12 }}>
                    <Paper variant="outlined" sx={{ p: 3, borderRadius: "12px", textAlign: "center", backgroundColor: "#f8fafc" }}>
                        <Typography variant="body2" sx={{ color: "#94a3b8" }}>
                            Enable the checkbox above if this repair involves a Motor Vehicle to fill additional details.
                        </Typography>
                    </Paper>
                </Grid>
            )}
        </Grid>
    );

    // ========== STEP 3: INVOICE DETAILS ==========
    const renderInvoiceDetails = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Invoice Details" />

            <Grid size={{ xs: 12 }}>
                <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: "12px" }}>
                    <Table size="small">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: "#f1f5f9" }}>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>Bill No. & Date *</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>Selected Vendor *</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>Gross Bill Amount (Rs.) *</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>Taxes & Other Adjustments *</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>Net Bill Amount (Rs.) *</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>Remarks</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.78rem", color: "#475569" }}>Action</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {formik.values.invoice_entries.map((entry, index) => (
                                <TableRow key={index}>
                                    <TableCell>
                                        <TextField
                                            placeholder="Bill No. / Date" size="small" fullWidth
                                            {...formik.getFieldProps(`invoice_entries[${index}].bill_no_date`)}
                                            error={
                                                formik.touched.invoice_entries?.[index]?.bill_no_date &&
                                                Boolean((formik.errors.invoice_entries?.[index] as any)?.bill_no_date)
                                            }
                                            helperText={
                                                formik.touched.invoice_entries?.[index]?.bill_no_date &&
                                                (formik.errors.invoice_entries?.[index] as any)?.bill_no_date
                                            }
                                            sx={MasterTextFieldStyles}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <TextField
                                            placeholder="Vendor Name" size="small" fullWidth
                                            {...formik.getFieldProps(`invoice_entries[${index}].selected_vendor`)}
                                            error={
                                                formik.touched.invoice_entries?.[index]?.selected_vendor &&
                                                Boolean((formik.errors.invoice_entries?.[index] as any)?.selected_vendor)
                                            }
                                            helperText={
                                                formik.touched.invoice_entries?.[index]?.selected_vendor &&
                                                (formik.errors.invoice_entries?.[index] as any)?.selected_vendor
                                            }
                                            sx={MasterTextFieldStyles}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <TextField
                                            placeholder="0.00" size="small" fullWidth type="number"
                                            {...formik.getFieldProps(`invoice_entries[${index}].gross_bill_amount`)}
                                            error={
                                                formik.touched.invoice_entries?.[index]?.gross_bill_amount &&
                                                Boolean((formik.errors.invoice_entries?.[index] as any)?.gross_bill_amount)
                                            }
                                            helperText={
                                                formik.touched.invoice_entries?.[index]?.gross_bill_amount &&
                                                (formik.errors.invoice_entries?.[index] as any)?.gross_bill_amount
                                            }
                                            sx={MasterTextFieldStyles}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <TextField
                                            placeholder="0.00" size="small" fullWidth type="number"
                                            {...formik.getFieldProps(`invoice_entries[${index}].taxes_other_adjustments`)}
                                            error={
                                                formik.touched.invoice_entries?.[index]?.taxes_other_adjustments &&
                                                Boolean((formik.errors.invoice_entries?.[index] as any)?.taxes_other_adjustments)
                                            }
                                            helperText={
                                                formik.touched.invoice_entries?.[index]?.taxes_other_adjustments &&
                                                (formik.errors.invoice_entries?.[index] as any)?.taxes_other_adjustments
                                            }
                                            sx={MasterTextFieldStyles}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <TextField
                                            placeholder="0.00" size="small" fullWidth type="number"
                                            {...formik.getFieldProps(`invoice_entries[${index}].net_bill_amount`)}
                                            error={
                                                formik.touched.invoice_entries?.[index]?.net_bill_amount &&
                                                Boolean((formik.errors.invoice_entries?.[index] as any)?.net_bill_amount)
                                            }
                                            helperText={
                                                formik.touched.invoice_entries?.[index]?.net_bill_amount &&
                                                (formik.errors.invoice_entries?.[index] as any)?.net_bill_amount
                                            }
                                            sx={MasterTextFieldStyles}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <TextField
                                            placeholder="Remarks" size="small" fullWidth
                                            {...formik.getFieldProps(`invoice_entries[${index}].remarks`)}
                                            sx={MasterTextFieldStyles}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        {formik.values.invoice_entries.length > 1 && (
                                            <IconButton
                                                size="small"
                                                onClick={() => {
                                                    const updated = formik.values.invoice_entries.filter((_, i) => i !== index);
                                                    formik.setFieldValue("invoice_entries", updated);
                                                }}
                                                sx={{ color: "#ef4444" }}
                                            >
                                                <RemoveCircleOutline fontSize="small" />
                                            </IconButton>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}

                            {/* Total Row */}
                            <TableRow sx={{ backgroundColor: "#f8fafc" }}>
                                <TableCell colSpan={2} sx={{ fontWeight: 700, fontSize: "0.82rem" }}>Total</TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.82rem" }}>
                                    ₹{formik.values.invoice_entries.reduce((sum, e) => sum + (Number(e.gross_bill_amount) || 0), 0).toLocaleString("en-IN")}
                                </TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.82rem" }}>
                                    ₹{formik.values.invoice_entries.reduce((sum, e) => sum + (Number(e.taxes_other_adjustments) || 0), 0).toLocaleString("en-IN")}
                                </TableCell>
                                <TableCell sx={{ fontWeight: 700, fontSize: "0.82rem" }}>
                                    ₹{formik.values.invoice_entries.reduce((sum, e) => sum + (Number(e.net_bill_amount) || 0), 0).toLocaleString("en-IN")}
                                </TableCell>
                                <TableCell colSpan={2} />
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>

                <Button
                    variant="outlined"
                    startIcon={<Add />}
                    onClick={() =>
                        formik.setFieldValue("invoice_entries", [
                            ...formik.values.invoice_entries,
                            { bill_no_date: "", selected_vendor: "", gross_bill_amount: "", taxes_other_adjustments: "", net_bill_amount: "", remarks: "" },
                        ])
                    }
                    sx={{ mt: 1.5, borderRadius: "8px", textTransform: "none", borderColor: "#4F46E5", color: "#4F46E5" }}
                >
                    Add Invoice Row
                </Button>
            </Grid>

            <Grid size={{ xs: 12 }}>
                <FormLabel sx={labelStyles}>Comment on Previous Payment (if any) *</FormLabel>
                <TextField
                    placeholder="Enter comments on previous payment" fullWidth size="small" multiline rows={3}
                    {...formik.getFieldProps("comment_on_previous_payment")}
                    error={formik.touched.comment_on_previous_payment && Boolean(formik.errors.comment_on_previous_payment)}
                    helperText={formik.touched.comment_on_previous_payment && formik.errors.comment_on_previous_payment}
                    sx={MasterTextFieldStyles}
                />
            </Grid>
        </Grid>
    );

    // ========== STEP 4: VERIFICATION CHECKLIST ==========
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
                                            options={["Yes", "No", "N/A"]}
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
                            { field: "books_work_file", label: "3. Work File" },
                            { field: "books_grant_register", label: "4. Grant Register (if applicable)" },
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
                    primary="Checklist for Repair & Maintenance (Office & Motor Vehicles)"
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

export default RepairChecklist;