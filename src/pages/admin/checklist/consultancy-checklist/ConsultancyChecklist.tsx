import { useFormik, FieldArray, FormikProvider } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";

import { TextField, Button, CircularProgress, Grid, FormLabel, Autocomplete, FormControlLabel, Checkbox, Box, Typography, Divider, IconButton, Card, Table, TableBody, TableRow, TableCell, TableHead, TableContainer, Paper, Stepper, Step, StepLabel, StepButton, } from "@mui/material";
import { Add, RemoveCircleOutline, Save, ArrowBack, ArrowForward, CheckCircleOutline, DescriptionOutlined, } from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";
import PageContent from "@components/common/page/PageContent";
import PageHead from "@components/common/page/PageHead";

// ========== INTERFACES ==========
export interface VerificationItem {
    response: string;
    remark: string;
}

export interface BillEntry {
    bill_no: string;
    note_sheet_no: string;
    bill_amount: number | string;
    gross_payment: number | string;
    deduction: number | string;
    net_payment: number | string;
}

export interface ConsultancyChecklistValues {
    // Basic Details
    name_of_ulb: string;
    month: string;
    financial_year: string;
    note_sheet_no: string;
    note_sheet_date: string;
    prepared_by: string;
    department: string;
    work_file_no: string;
    mode_of_selection: string;

    // Service Details
    name_of_service: string;
    details_of_service: string;
    estimated_amount: number | string;
    source_of_fund: string;
    remark_basic: string;

    // Approvals
    admin_approval_no: string;
    admin_approval_date: string;
    admin_approval_rs: number | string;
    admin_approved_by_name: string;
    admin_approved_by_desig: string;
    admin_remark: string;

    // Tender Details
    tender_published_in: string;
    tender_dated: string;
    no_of_participants: number | string;
    tender_remark: string;
    committee_approval_no: string;
    committee_approved_value: number | string;
    committee_approval_date: string;
    committee_value: number | string;
    committee_headed_by: string;

    // Consultant Details
    consultant_name: string;
    reason_for_selection: string;
    pan_no: string;
    tin_st_no: string;

    // Agreement & Billing
    agreement_no: string;
    agreement_date: string;
    agreement_value: number | string;
    work_order_no: string;
    work_order_date: string;
    bill_no: string;
    bill_amount: number | string;
    penal_provision: string;
    previous_bill_details: string;
    bill_entries: BillEntry[];
    comments_on_previous_payment: string;

    // Verification
    verification_items: VerificationItem[];

    // Deductions
    gross_amount_incl_taxes: number | string;
    gst_amount_applicable: number | string;
    gross_amount_excl_gst: number | string;
    deduction_security_deposit: number | string;
    deduction_service_tax: number | string;
    deduction_income_tax: number | string;
    deduction_penalty_ld: number | string;
    deduction_advance_adjusted: number | string;
    deduction_under_over_payment: number | string;
    difference_agreement_invoice: number | string;
    net_amount_payable: number | string;
    add_gst_amount: number | string;
    net_amount_eligible: number | string;

    // Books & Docs
    book_cheque_register: boolean;
    book_cash_book: boolean;
    doc_invoice: boolean;
    doc_attendance_sheet: boolean;
    doc_deliverables: boolean;

    // Final Tracking
    date_of_bill_received: string;
    received_from: string;
    date_of_bill_forwarded: string;
    forwarded_to: string;
    result: string;
    auditor_sign: boolean;
    major_clause: string;
    reason_final: string;
}

// ========== OPTIONS & CONSTANTS ==========
const STEPS = ["Basic & Service", "Approvals & Tender", "Agreement & Billing", "Verification", "Deductions", "Books & Tracking"];

const VERIFICATION_QUESTIONS = [
    "Whether Bill approved by appropriate authority?",
    "Whether deliverables submitted by consultant are as per agreement, please mention details of authority, reviewed the deliverables",
    "If payment are attendance based, whether proper attendance register maintained and approved by concerned authority",
    "Whether earnest Money/Security Deposit is ---% or more of the estimated Consideration value",
];

const OPTIONS = {
    modeOfSelection: ["Quotation", "Tender", "Discretionary Power"],
    resultOptions: ["Pass", "Return", "Reject"],
    departments: ["Engineering", "Finance", "Administration", "Health", "Sanitation"],
};

const SectionHeader = ({ title }: { title: string }) => (
    <Grid size={{ xs: 12 }}>
        <Box sx={{ mb: 1, mt: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e293b", fontSize: "1.05rem" }}>{title}</Typography>
            <Divider sx={{ mt: 0.5, borderColor: "#e2e8f0" }} />
        </Box>
    </Grid>
);

// ========== MAIN COMPONENT ==========
const ConsultancyChecklist = () => {
    const dispatch = useDispatch();
    const [activeStep, setActiveStep] = useState(0);

    const formik = useFormik<ConsultancyChecklistValues>({
        initialValues: {
            name_of_ulb: "", month: "", financial_year: "", note_sheet_no: "", note_sheet_date: "", prepared_by: "", department: "", work_file_no: "", mode_of_selection: "",
            name_of_service: "", details_of_service: "", estimated_amount: "", source_of_fund: "", remark_basic: "",
            admin_approval_no: "", admin_approval_date: "", admin_approval_rs: "", admin_approved_by_name: "",
            committee_approved_value: "", admin_approved_by_desig: "", admin_remark: "",
            tender_published_in: "", tender_dated: "", no_of_participants: "", tender_remark: "", committee_approval_no: "", committee_approval_date: "", committee_value: "", committee_headed_by: "",
            consultant_name: "", reason_for_selection: "", pan_no: "", tin_st_no: "",
            agreement_no: "", agreement_date: "", agreement_value: "", work_order_no: "", work_order_date: "", bill_no: "", bill_amount: "", penal_provision: "", previous_bill_details: "",
            bill_entries: [{ bill_no: "", note_sheet_no: "", bill_amount: "", gross_payment: "", deduction: "", net_payment: "" }],
            comments_on_previous_payment: "",
            verification_items: VERIFICATION_QUESTIONS.map(() => ({ response: "", remark: "" })),
            gross_amount_incl_taxes: "", gst_amount_applicable: "", gross_amount_excl_gst: "", deduction_security_deposit: "", deduction_service_tax: "", deduction_income_tax: "", deduction_penalty_ld: "", deduction_advance_adjusted: "", deduction_under_over_payment: "", difference_agreement_invoice: "", net_amount_payable: "", add_gst_amount: "", net_amount_eligible: "",
            book_cheque_register: false, book_cash_book: false, doc_invoice: false, doc_attendance_sheet: false, doc_deliverables: false,
            date_of_bill_received: "", received_from: "", date_of_bill_forwarded: "", forwarded_to: "", result: "", auditor_sign: false, major_clause: "", reason_final: ""
        },
        validationSchema: Yup.object({
            name_of_ulb: Yup.string().required("Required"),
            name_of_service: Yup.string().required("Required"),
            estimated_amount: Yup.number().typeError("Must be a number").required("Required"),
        }),
        onSubmit: (values) => {
            console.log("Submitted Data:", values);
            dispatch(showSnackbar({ type: "success", message: "Consultancy Checklist Saved Successfully" }));
        }
    });

    const handleNext = () => setActiveStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    const handleBack = () => setActiveStep((prev) => Math.max(prev - 1, 0));

    // ========== RENDERING LOGIC ==========
    const renderStepContent = (step: number) => {
        switch (step) {
            case 0: return (
                <Grid container spacing={2}>
                    <SectionHeader title="Basic & Service Details" />
                    <Grid size={{ xs: 12, md: 4 }}><FormLabel sx={labelStyles}>Name of ULB *</FormLabel><TextField placeholder="Enter ULB Name" fullWidth size="small" {...formik.getFieldProps("name_of_ulb")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 4 }}><FormLabel sx={labelStyles}>Month</FormLabel><TextField placeholder="e.g. October" fullWidth size="small" {...formik.getFieldProps("month")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 4 }}><FormLabel sx={labelStyles}>Financial Year</FormLabel><TextField placeholder="e.g. 2023-24" fullWidth size="small" {...formik.getFieldProps("financial_year")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 3 }}><FormLabel sx={labelStyles}>Note Sheet No.</FormLabel><TextField placeholder="Enter No." fullWidth size="small" {...formik.getFieldProps("note_sheet_no")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 3 }}><FormLabel sx={labelStyles}>Note Sheet Date</FormLabel><TextField type="date" fullWidth size="small" {...formik.getFieldProps("note_sheet_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} /></Grid>

                    <Grid size={{ xs: 12, md: 3 }}>
                        <FormLabel sx={labelStyles}>Prepared By</FormLabel>
                        <TextField
                            placeholder="Enter Name"
                            fullWidth size="small"
                            {...formik.getFieldProps("prepared_by")}
                            sx={MasterTextFieldStyles}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, md: 3 }}><FormLabel sx={labelStyles}>Zone / Dept.</FormLabel><Autocomplete options={OPTIONS.departments} value={formik.values.department} onChange={(_, v) => formik.setFieldValue("department", v)} renderInput={(p) => <TextField {...p} placeholder="Select Department" size="small" sx={MasterTextFieldStyles} />} /></Grid>
                    <Grid size={{ xs: 12, md: 3 }}><FormLabel sx={labelStyles}>Mode of Selection</FormLabel><Autocomplete options={OPTIONS.modeOfSelection} value={formik.values.mode_of_selection} onChange={(_, v) => formik.setFieldValue("mode_of_selection", v)} renderInput={(p) => <TextField {...p} placeholder="Quotation/Tender..." size="small" sx={MasterTextFieldStyles} />} /></Grid>
                    <Grid size={{ xs: 12, md: 6 }}><FormLabel sx={labelStyles}>Name of Service *</FormLabel><TextField placeholder="Enter Service Name" fullWidth size="small" {...formik.getFieldProps("name_of_service")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 6 }}><FormLabel sx={labelStyles}>Details of Service</FormLabel><TextField placeholder="Describe the scope of consultancy" fullWidth size="small" {...formik.getFieldProps("details_of_service")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 4 }}><FormLabel sx={labelStyles}>Estimated Amount</FormLabel><TextField placeholder="0.00" type="number" fullWidth size="small" {...formik.getFieldProps("estimated_amount")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 4 }}><FormLabel sx={labelStyles}>Source of Fund</FormLabel><TextField placeholder="e.g. State Grant / ULB Fund" fullWidth size="small" {...formik.getFieldProps("source_of_fund")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 4 }}><FormLabel sx={labelStyles}>Remark</FormLabel><TextField placeholder="Any additional notes" fullWidth size="small" {...formik.getFieldProps("remark_basic")} sx={MasterTextFieldStyles} /></Grid>
                </Grid>
            );
            case 1: return (
                <Grid container spacing={2}>
                    <SectionHeader title="Admin Approval" />
                    <Grid size={{ xs: 12, md: 3 }}><FormLabel sx={labelStyles}>Approval No.</FormLabel><TextField placeholder="Enter No." fullWidth size="small" {...formik.getFieldProps("admin_approval_no")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 3 }}><FormLabel sx={labelStyles}>Date</FormLabel><TextField type="date" fullWidth size="small" {...formik.getFieldProps("admin_approval_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 3 }}><FormLabel sx={labelStyles}>Value (Rs.)</FormLabel><TextField placeholder="0.00" type="number" fullWidth size="small" {...formik.getFieldProps("admin_approval_rs")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 3 }}><FormLabel sx={labelStyles}>Approved By (Name)</FormLabel><TextField placeholder="Enter Name" fullWidth size="small" {...formik.getFieldProps("admin_approved_by_name")} sx={MasterTextFieldStyles} /></Grid>

                    <Grid size={{ xs: 12, md: 3 }}><FormLabel sx={labelStyles}>Approved By (Designation)</FormLabel><TextField placeholder="Enter Designation" fullWidth size="small" {...formik.getFieldProps("admin_approved_by_desig")} sx={MasterTextFieldStyles} /></Grid>

                    <Grid size={{ xs: 12, md: 4 }}><FormLabel sx={labelStyles}>Remark</FormLabel><TextField placeholder="Remark" fullWidth size="small" {...formik.getFieldProps("admin_remark")} sx={MasterTextFieldStyles} /></Grid>

                    <SectionHeader title="Tender & Consultant" />

                    {/* 1. Tender Committee Approval No. */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <FormLabel sx={labelStyles}>Tender Committee Approval No.</FormLabel>
                        <TextField
                            fullWidth
                            name="committee_approval_no"
                            placeholder="Enter approval number"
                            value={formik.values.committee_approval_no}
                            onChange={formik.handleChange}
                            sx={MasterTextFieldStyles}
                        />
                    </Grid>

                    {/* 2. Tender Committee Approval Date */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <FormLabel sx={labelStyles}>Tender Committee Approval Date</FormLabel>
                        <TextField
                            fullWidth
                            type="date"
                            name="committee_approval_date"
                            value={formik.values.committee_approval_date}
                            onChange={formik.handleChange}
                            sx={MasterTextFieldStyles}
                            InputLabelProps={{ shrink: true }}
                        />
                    </Grid>

                    {/* 3. Value Approved by Tender Committee */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <FormLabel sx={labelStyles}>Value Approved by Tender Committee</FormLabel>
                        <TextField
                            fullWidth
                            type="number"
                            name="committee_approved_value"
                            placeholder="Enter approved value"
                            value={formik.values.committee_approved_value}
                            onChange={formik.handleChange}
                            sx={MasterTextFieldStyles}
                        />
                    </Grid>

                    {/* 4. Headed By */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <FormLabel sx={labelStyles}>Headed By</FormLabel>
                        <TextField
                            fullWidth
                            name="committee_headed_by"
                            placeholder="Enter name of chairperson"
                            value={formik.values.committee_headed_by}
                            onChange={formik.handleChange}
                            sx={MasterTextFieldStyles}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}><FormLabel sx={labelStyles}>Consultant Name</FormLabel><TextField placeholder="Enter Selected Agency Name" fullWidth size="small" {...formik.getFieldProps("consultant_name")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={12}><FormLabel sx={labelStyles}>Reason for Selection</FormLabel><TextField placeholder="Why was this consultant chosen?" fullWidth size="small" multiline rows={2} {...formik.getFieldProps("reason_for_selection")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 3 }}><FormLabel sx={labelStyles}>PAN NO.</FormLabel><TextField placeholder="ABCDE1234F" fullWidth size="small" {...formik.getFieldProps("pan_no")} sx={MasterTextFieldStyles} inputProps={{ style: { textTransform: "uppercase" } }} /></Grid>
                    <Grid size={{ xs: 12, md: 3 }}><FormLabel sx={labelStyles}>TIN / ST No.</FormLabel><TextField placeholder="Enter Tax Registration No." fullWidth size="small" {...formik.getFieldProps("tin_st_no")} sx={MasterTextFieldStyles} /></Grid>
                </Grid>
            );
            case 2: return (
                <Grid container spacing={2}>
                    <SectionHeader title="Agreement & Billing" />
                    <Grid size={{ xs: 12, md: 4 }}><FormLabel sx={labelStyles}>Agreement No.</FormLabel><TextField placeholder="Enter No." fullWidth size="small" {...formik.getFieldProps("agreement_no")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 4 }}><FormLabel sx={labelStyles}>Agreement Date</FormLabel><TextField type="date" fullWidth size="small" {...formik.getFieldProps("agreement_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 4 }}><FormLabel sx={labelStyles}>Agreement Value</FormLabel><TextField placeholder="0.00" type="number" fullWidth size="small" {...formik.getFieldProps("agreement_value")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 4 }}><FormLabel sx={labelStyles}>Current Bill No.</FormLabel><TextField placeholder="Enter Bill No" fullWidth size="small" {...formik.getFieldProps("bill_no")} sx={MasterTextFieldStyles} /></Grid>

                    {/* 1. Work Order No. */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <FormLabel sx={labelStyles}>Work Order No.</FormLabel>
                        <TextField
                            fullWidth
                            name="work_order_no"
                            placeholder="Enter Work Order No."
                            value={formik.values.work_order_no}
                            onChange={formik.handleChange}
                            sx={MasterTextFieldStyles}
                        />
                    </Grid>

                    {/* 2. Work Order Date */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <FormLabel sx={labelStyles}>Work Order Date</FormLabel>
                        <TextField
                            fullWidth
                            type="date"
                            name="work_order_date"
                            value={formik.values.work_order_date}
                            onChange={formik.handleChange}
                            sx={MasterTextFieldStyles}
                            InputLabelProps={{ shrink: true }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}><FormLabel sx={labelStyles}>Bill Amount</FormLabel><TextField placeholder="0.00" type="number" fullWidth size="small" {...formik.getFieldProps("bill_amount")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 4 }}><FormLabel sx={labelStyles}>Penal Provision</FormLabel><TextField placeholder="As per agreement clause..." fullWidth size="small" {...formik.getFieldProps("penal_provision")} sx={MasterTextFieldStyles} /></Grid>

                    <SectionHeader title="Details of previous bill and payment" />
                    <FieldArray name="bill_entries">
                        {({ push, remove }) => (
                            <Grid size={12}>
                                <TableContainer component={Paper} variant="outlined">
                                    <Table size="small">
                                        <TableHead><TableRow sx={{ bgcolor: "#f1f5f9" }}><TableCell>Bill No.</TableCell><TableCell>Note Sheet No.</TableCell><TableCell>Bill Amount</TableCell><TableCell>Gross</TableCell><TableCell>Deduction</TableCell><TableCell>Net</TableCell><TableCell>Action</TableCell></TableRow></TableHead>
                                        <TableBody>
                                            {formik.values.bill_entries.map((_, i) => (
                                                <TableRow key={i}>
                                                    <TableCell><TextField placeholder="No." size="small" {...formik.getFieldProps(`bill_entries[${i}].bill_no`)} sx={MasterTextFieldStyles} /></TableCell>
                                                    <TableCell><TextField placeholder="Sheet No." size="small" {...formik.getFieldProps(`bill_entries[${i}].note_sheet_no`)} sx={MasterTextFieldStyles} /></TableCell>
                                                    <TableCell><TextField placeholder="0" size="small" type="number" {...formik.getFieldProps(`bill_entries[${i}].bill_amount`)} sx={MasterTextFieldStyles} /></TableCell>
                                                    <TableCell><TextField placeholder="0" size="small" type="number" {...formik.getFieldProps(`bill_entries[${i}].gross_payment`)} sx={MasterTextFieldStyles} /></TableCell>
                                                    <TableCell><TextField placeholder="0" size="small" type="number" {...formik.getFieldProps(`bill_entries[${i}].deduction`)} sx={MasterTextFieldStyles} /></TableCell>
                                                    <TableCell><TextField placeholder="0" size="small" type="number" {...formik.getFieldProps(`bill_entries[${i}].net_payment`)} sx={MasterTextFieldStyles} /></TableCell>
                                                    <TableCell><IconButton color="error" onClick={() => remove(i)} disabled={formik.values.bill_entries.length === 1}><RemoveCircleOutline /></IconButton></TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                    <Button startIcon={<Add />} onClick={() => push({ bill_no: "", note_sheet_no: "", bill_amount: "", gross_payment: "", deduction: "", net_payment: "" })}>Add Row</Button>
                                </TableContainer>
                            </Grid>
                        )}
                    </FieldArray>
                </Grid>
            );
            case 3: return (
                <Grid container spacing={2}>
                    <SectionHeader title="Comments on Previous Payment (if any)" />
                    <Grid size={12}>
                        <TableContainer component={Paper} variant="outlined">
                            <Table size="small">
                                <TableHead>
                                    <TableRow sx={{ bgcolor: "#f1f5f9" }}>
                                        <TableCell sx={{ fontWeight: 600, width: "60px" }}>Sr. No.</TableCell>
                                        <TableCell sx={{ fontWeight: 600 }}>Particular</TableCell>
                                        <TableCell sx={{ fontWeight: 600, width: "150px" }}>Response</TableCell>
                                        <TableCell sx={{ fontWeight: 600 }}>Remark</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {VERIFICATION_QUESTIONS.map((q, i) => (
                                        <TableRow key={i}>
                                            {/* Serial Number Column */}
                                            <TableCell sx={{ fontSize: "13px" }}>{i + 1}</TableCell>

                                            {/* Question Column */}
                                            <TableCell sx={{ fontSize: "13px" }}>{q}</TableCell>

                                            {/* Response Dropdown Column */}
                                            <TableCell>
                                                <TextField
                                                    select
                                                    fullWidth
                                                    size="small"
                                                    name={`verification_items[${i}].response`}
                                                    value={formik.values.verification_items[i].response}
                                                    onChange={formik.handleChange}
                                                    sx={MasterTextFieldStyles}
                                                    SelectProps={{
                                                        native: true,
                                                    }}
                                                >
                                                    <option value="">Select</option>
                                                    <option value="Yes">Yes</option>
                                                    <option value="No">No</option>
                                                    <option value="NA">NA</option>
                                                </TextField>
                                            </TableCell>

                                            {/* Remark Column */}
                                            <TableCell>
                                                <TextField
                                                    fullWidth
                                                    placeholder="Remark"
                                                    size="small"
                                                    name={`verification_items[${i}].remark`}
                                                    value={formik.values.verification_items[i].remark}
                                                    onChange={formik.handleChange}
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
            case 4: return (
                <Grid container spacing={2}>
                    <SectionHeader title="Bill Calculations & Deductions" />
                    {/* Header Row for clarity */}
                    {/* <Grid container spacing={1} sx={{ mb: 1, px: 1, my:20 display: { xs: 'none', md: 'flex' } }}>
    <Grid size={{ md: 6 }}><Typography variant="caption" sx={{ fontWeight: 700 }}>Head</Typography></Grid>
    <Grid size={{ md: 2 }}><Typography variant="caption" sx={{ fontWeight: 700 }}>Rate</Typography></Grid>
    <Grid size={{ md: 2 }}><Typography variant="caption" sx={{ fontWeight: 700 }}>Amount</Typography></Grid>
    <Grid size={{ md: 2 }}><Typography variant="caption" sx={{ fontWeight: 700 }}>Remark</Typography></Grid>
</Grid> */}

                    {[
                        { label: "Gross Amount (Including All Taxes, Duties etc)", bold: true, field: "gross_amount_incl_taxes" },
                        { label: "GST Amount (if applicable)", bold: true, field: "gst_amount_applicable" },
                        { label: "Gross Amount exclusive of GST", bold: true, field: "gross_amount_excl_gst" },
                        { label: "Less: Security Deposit", bold: true, field: "deduction_security_deposit" },
                        { label: "Less: Service tax", bold: true, field: "deduction_service_tax" },
                        { label: "Less: Income Tax", bold: true, field: "deduction_income_tax" },
                        { label: "Less: Penalty/ LD", bold: true, field: "deduction_penalty_ld" },
                        { label: "Less: Advance adjusted", bold: true, field: "deduction_advance_adjusted" },
                        { label: "Add/Less: under/ over payment in last bill", bold: true, field: "under_over_payment" },
                        { label: "Difference in Amount as per agreement and total invoice till date", bold: true, field: "agreement_invoice_diff" },
                        { label: "Net Amount Payable for payment", field: "net_payable", bold: true, color: "#f8fafc" },
                        { label: "Add: GST Amount (if applicable)", bold: true, field: "add_gst_amount" },

                    ].map((row) => (
                        <Grid container spacing={1} key={row.field} sx={{ alignItems: "center", bgcolor: row.color || "transparent", p: 1, borderRadius: 1, borderBottom: "1px solid #f1f5f9" }}>
                            {/* Head Label */}
                            <Grid size={{ xs: 12, md: 6 }}>
                                <Typography sx={{ fontWeight: row.bold ? 700 : 400, fontSize: "0.9rem" }}>{row.label}</Typography>
                            </Grid>

                            {/* Rate Field */}
                            <Grid size={{ xs: 4, md: 2 }}>
                                <TextField placeholder="Rate" size="small" type="number" {...formik.getFieldProps(`${row.field}_rate`)} sx={MasterTextFieldStyles} />
                            </Grid>

                            {/* Amount Field */}
                            <Grid size={{ xs: 4, md: 2 }}>
                                <TextField placeholder="0.00" size="small" type="number" {...formik.getFieldProps(row.field)} sx={MasterTextFieldStyles} />
                            </Grid>

                            {/* Remark Field */}
                            <Grid size={{ xs: 4, md: 2 }}>
                                <TextField placeholder="Remark" size="small" {...formik.getFieldProps(`${row.field}_remark`)} sx={MasterTextFieldStyles} />
                            </Grid>
                        </Grid>
                    ))}
                </Grid>
            );
            case 5: return (
                <Grid container spacing={2}>
                    <SectionHeader title="Net Amount eligible for payment" />

                    {/* C. Books of Accounts to be updated */}
                    <Grid size={12}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>C. Books of Accounts to be updated</Typography>
                        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', mb: 2 }}>
                            <FormControlLabel
                                control={<Checkbox checked={formik.values.book_cheque_register} onChange={(e) => formik.setFieldValue("book_cheque_register", e.target.checked)} />}
                                label="Cheque issue register"
                            />
                            <FormControlLabel
                                control={<Checkbox checked={formik.values.book_cash_book} onChange={(e) => formik.setFieldValue("book_cash_book", e.target.checked)} />}
                                label="Cash Book"
                            />
                        </Box>
                    </Grid>

                    {/* D. Documents to be collected from supplier */}
                    <Grid size={12}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>D. Documents to be collected from supplier</Typography>
                        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', mb: 2 }}>
                            <FormControlLabel
                                control={<Checkbox checked={formik.values.doc_invoice} onChange={(e) => formik.setFieldValue("doc_invoice", e.target.checked)} />}
                                label="Invoice"
                            />
                            <FormControlLabel
                                control={<Checkbox checked={formik.values.doc_attendance_sheet} onChange={(e) => formik.setFieldValue("doc_attendance_sheet", e.target.checked)} />}
                                label="Attendance sheet, if payment is attendance based"
                            />
                            <FormControlLabel
                                control={<Checkbox checked={formik.values.doc_deliverables} onChange={(e) => formik.setFieldValue("doc_deliverables", e.target.checked)} />}
                                label="Ageed Deliverables within due date, other wise penalty will be applicable as per applicable  norms"
                            />
                        </Box>
                    </Grid>

                    <Divider sx={{ width: '100%', my: 2 }} />

                    {/* Final Tracking Fields */}
                    <Grid container spacing={2}>
                        {/* Received Section */}
                        <Grid size={{ xs: 12, md: 3 }}>
                            <FormLabel sx={labelStyles}>Date of Bill received</FormLabel>
                            <TextField type="date" fullWidth size="small" {...formik.getFieldProps("bill_received_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 3 }}>
                            <FormLabel sx={labelStyles}>Received From</FormLabel>
                            <TextField placeholder="Enter source" fullWidth size="small" {...formik.getFieldProps("received_from")} sx={MasterTextFieldStyles} />
                        </Grid>

                        {/* Forwarded Section */}
                        <Grid size={{ xs: 12, md: 3 }}>
                            <FormLabel sx={labelStyles}>Date of bill forwarded</FormLabel>
                            <TextField type="date" fullWidth size="small" {...formik.getFieldProps("bill_forwarded_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 3 }}>
                            <FormLabel sx={labelStyles}>Forwarded To</FormLabel>
                            <TextField placeholder="Enter destination" fullWidth size="small" {...formik.getFieldProps("forwarded_to")} sx={MasterTextFieldStyles} />
                        </Grid>

                        {/* Result & Auditor */}
                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>Result</FormLabel>
                            <Autocomplete
                                options={OPTIONS.resultOptions}
                                value={formik.values.result}
                                onChange={(_, v) => formik.setFieldValue("result", v)}
                                renderInput={(p) => <TextField {...p} placeholder="Pass/Return/Reject" size="small" sx={MasterTextFieldStyles} />}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormControlLabel sx={{ mt: 3 }} control={<Checkbox checked={formik.values.auditor_sign} onChange={(e) => formik.setFieldValue("auditor_sign", e.target.checked)} />} label="Auditor's Sign" />
                        </Grid>

                        {/* Clauses and Reasons */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Major Clause in note sheet</FormLabel>
                            <TextField placeholder="Enter major clause" fullWidth size="small" multiline rows={2} {...formik.getFieldProps("major_clause")} sx={MasterTextFieldStyles} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Reason</FormLabel>
                            <TextField placeholder="Enter reason for result" fullWidth size="small" multiline rows={2} {...formik.getFieldProps("reason_final")} sx={MasterTextFieldStyles} />
                        </Grid>
                    </Grid>
                </Grid>
            );
            default: return null;
        }
    };

    return (
        <FormikProvider value={formik}>
            <PageContent>
                <PageHead
                    primary="Checklist for Payment of Consultancy Bill"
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
export default ConsultancyChecklist 
