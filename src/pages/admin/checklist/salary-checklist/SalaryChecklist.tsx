import { useFormik, FieldArray, FormikProvider } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";
import {
    TextField, Button, CircularProgress, Grid, FormLabel, Autocomplete,
    FormControlLabel, Checkbox, Box, Typography, Divider, IconButton,
    Card, Table, TableBody, TableRow, TableCell, TableHead, TableContainer,
    Paper, Stepper, Step, StepLabel, StepButton, MenuItem
} from "@mui/material";
import {
    Add, RemoveCircleOutline, Save, ArrowBack, ArrowForward,
    CheckCircleOutline, DescriptionOutlined, AccountBalanceWalletOutlined
} from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";
import PageContent from "@components/common/page/PageContent";
import PageHead from "@components/common/page/PageHead";

// ========== CONSTANTS & OPTIONS ==========
const STEPS = ["Basic Info", "Disciplinary & Voucher", "Verification", "Salary Details", "Books & Tracking"];

const VERIFICATION_QUESTIONS = [
    "Whether attendance register maintained",
    "Whether Attendance Certificate is attached",
    "Whether Salary Register maintained",
    "Whether proper deduction has made",
    "Whether Basic pay as per grade",
    "Whether Grade Pay has checked",
    "Whether all calculations has checked minutely",
    "Salary approved by commissioner/CMO",
    "Same amount approved by pension Department",
    "Same amount approved by Accounts Department"
];

const SALARY_STRUCTURE = [
    { label: "Basic pay as per grade", field: "basic_pay" },
    { label: "Dearness Allowances", field: "da" },
    { label: "Travelling Allowances", field: "ta" },
    { label: "Conveyance Allowances", field: "conveyance" },
    { label: "City Compensatory Allowances", field: "cca" },
    { label: "House Rent Allowances", field: "hra" },
    { label: "Medical Allowances", field: "medical" },
    { label: "MCYA", field: "mcya" },
    { label: "Washing Allowances", field: "washing" },
    { label: "Other Allowances", field: "other_allowances" },
    { label: "Gross Pay", field: "gross_pay", bold: true, color: "#f8fafc" },
    { label: "Deduction: GPF", field: "deduct_gpf" },
    { label: "Deduction: CPF", field: "deduct_cpf" },
    { label: "Deduction: ESI", field: "deduct_esi" },
    { label: "Deduction: TDS", field: "deduct_tds" },
    { label: "Expenses paid on behalf of Employees", field: "deduct_expenses" },
    { label: "Loan/Advance Adjusted", field: "deduct_loan" },
    { label: "Net Payable", field: "net_payable", bold: true, color: "#f0fdf4" },
    { label: "Penalty", field: "penalty" },
    { label: "Net Amount eligible for payment", field: "net_eligible", bold: true, color: "#dbeafe" }
];

const SectionHeader = ({ title }: { title: string }) => (
    <Grid size={{ xs: 12 }}>
        <Box sx={{ mb: 1, mt: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e293b", fontSize: "1.05rem" }}>{title}</Typography>
            <Divider sx={{ mt: 0.5, borderColor: "#e2e8f0" }} />
        </Box>
    </Grid>
);

const SalaryChecklist = () => {
    const dispatch = useDispatch();
    const [activeStep, setActiveStep] = useState(0);

    const formik = useFormik({
        initialValues: {
            name_of_ulb: "", month: "", financial_year: "", note_sheet_no: "", note_sheet_date: "", prepared_by: "",
            zone_dept: "", work_file_no: "", voucher_no: "", voucher_date: "", processing_dept: "", no_of_employees: "",
            salary_sheet_prepared_by: "", paybill_prepared_by: "", paybill_approved_by: "", payment_approved_rs: "",
            rtgs_chq_no: "", bank_name: "", is_service_contract_followed: "", is_disciplinary_action: "",
            disciplinary_details: [{ cause: "", amount: "", approved_by: "", recovery: "", pending: "" }],
            verification_items: VERIFICATION_QUESTIONS.map(() => ({ response: "", remark: "" })),
            salary_details: SALARY_STRUCTURE.reduce((acc: any, curr) => {
                acc[`${curr.field}_rate`] = "";
                acc[`${curr.field}_amount`] = "";
                acc[`${curr.field}_remark`] = "";
                return acc;
            }, {}),
            book_cheque_register: false, book_cash_book: false, book_budget_control: false,
            book_advance_register: false, book_statutory_liability: false, book_excel_compiled: false,
            bill_received_date: "", received_from: "", bill_forwarded_date: "", forwarded_to: "",
            result: "", auditor_sign: false, major_clause: "", reason_final: ""
        },
        onSubmit: (values) => {
            console.log("Salary Checklist Data:", values);
            dispatch(showSnackbar({ type: "success", message: "Salary Checklist Saved" }));
        }
    });

    const renderStepContent = (step: number) => {
        switch (step) {
            case 0: return (
                <Grid container spacing={2}>
                    <SectionHeader title="ULB & Basic Details" />
                    <Grid size={{ xs: 12, md: 4 }}><FormLabel sx={labelStyles}>Name of ULB</FormLabel><TextField fullWidth placeholder="Enter ULB" {...formik.getFieldProps("name_of_ulb")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 2 }}><FormLabel sx={labelStyles}>Month</FormLabel><TextField fullWidth placeholder="Month" {...formik.getFieldProps("month")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 2 }}><FormLabel sx={labelStyles}>Financial Year</FormLabel><TextField fullWidth placeholder="2024-25" {...formik.getFieldProps("financial_year")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 4 }}><FormLabel sx={labelStyles}>Note Sheet No & Date</FormLabel>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <TextField placeholder="No." size="small" {...formik.getFieldProps("note_sheet_no")} sx={MasterTextFieldStyles} />
                            <TextField type="date" size="small" {...formik.getFieldProps("note_sheet_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
                        </Box>
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}><FormLabel sx={labelStyles}>Prepared By</FormLabel><TextField fullWidth placeholder="Name" {...formik.getFieldProps("prepared_by")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 4 }}><FormLabel sx={labelStyles}>Zone / Dept</FormLabel><TextField fullWidth placeholder="Dept" {...formik.getFieldProps("zone_dept")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 4 }}><FormLabel sx={labelStyles}>Work File No</FormLabel><TextField fullWidth placeholder="File No" {...formik.getFieldProps("work_file_no")} sx={MasterTextFieldStyles} /></Grid>
                </Grid>
            );
            case 1: return (
                <Grid container spacing={2}>
                    <SectionHeader title="Voucher & Approval Details" />
                    <Grid size={{ xs: 12, md: 3 }}><FormLabel sx={labelStyles}>Voucher No/Date</FormLabel>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <TextField placeholder="No" size="small" {...formik.getFieldProps("voucher_no")} sx={MasterTextFieldStyles} />
                            <TextField type="date" size="small" {...formik.getFieldProps("voucher_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
                        </Box>
                    </Grid>
                    <Grid size={{ xs: 12, md: 3 }}><FormLabel sx={labelStyles}>No of Employees</FormLabel><TextField fullWidth type="number" {...formik.getFieldProps("no_of_employees")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 3 }}><FormLabel sx={labelStyles}>Payment Approved (Rs.)</FormLabel><TextField fullWidth type="number" {...formik.getFieldProps("payment_approved_rs")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 3 }}><FormLabel sx={labelStyles}>Bank Name</FormLabel><TextField fullWidth {...formik.getFieldProps("bank_name")} sx={MasterTextFieldStyles} /></Grid>
                    
                    <SectionHeader title="Disciplinary Action Tracking" />
                    <Grid size={12}>
                        <FormLabel sx={labelStyles}>Any Disciplinary Action taken? (Yes/No)</FormLabel>
                        <TextField select fullWidth size="small" {...formik.getFieldProps("is_disciplinary_action")} sx={MasterTextFieldStyles}>
                            <MenuItem value="Yes">Yes</MenuItem><MenuItem value="No">No</MenuItem>
                        </TextField>
                    </Grid>
                    <FieldArray name="disciplinary_details">
                        {({ push, remove }) => (
                            <Grid size={12}>
                                <TableContainer component={Paper} variant="outlined">
                                    <Table size="small">
                                        <TableHead><TableRow sx={{ bgcolor: "#f1f5f9" }}><TableCell>Cause</TableCell><TableCell>Amount</TableCell><TableCell>Approved By</TableCell><TableCell>Recovery</TableCell><TableCell>Pending</TableCell><TableCell>Action</TableCell></TableRow></TableHead>
                                        <TableBody>
                                            {formik.values.disciplinary_details.map((_, i) => (
                                                <TableRow key={i}>
                                                    <TableCell><TextField size="small" {...formik.getFieldProps(`disciplinary_details[${i}].cause`)} sx={MasterTextFieldStyles} /></TableCell>
                                                    <TableCell><TextField size="small" type="number" {...formik.getFieldProps(`disciplinary_details[${i}].amount`)} sx={MasterTextFieldStyles} /></TableCell>
                                                    <TableCell><TextField size="small" {...formik.getFieldProps(`disciplinary_details[${i}].approved_by`)} sx={MasterTextFieldStyles} /></TableCell>
                                                    <TableCell><TextField size="small" {...formik.getFieldProps(`disciplinary_details[${i}].recovery`)} sx={MasterTextFieldStyles} /></TableCell>
                                                    <TableCell><TextField size="small" {...formik.getFieldProps(`disciplinary_details[${i}].pending`)} sx={MasterTextFieldStyles} /></TableCell>
                                                    <TableCell><IconButton color="error" onClick={() => remove(i)} disabled={formik.values.disciplinary_details.length === 1}><RemoveCircleOutline /></IconButton></TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                    <Button startIcon={<Add />} onClick={() => push({ cause: "", amount: "", approved_by: "", recovery: "", pending: "" })}>Add Row</Button>
                                </TableContainer>
                            </Grid>
                        )}
                    </FieldArray>
                </Grid>
            );
            case 2: return (
                <Grid container spacing={2}>
                    <SectionHeader title="Verification Checklist" />
                    <Grid size={12}>
                        <TableContainer component={Paper} variant="outlined">
                            <Table size="small">
                                <TableHead><TableRow sx={{ bgcolor: "#f1f5f9" }}><TableCell>Sr.</TableCell><TableCell>Particular</TableCell><TableCell>Response</TableCell><TableCell>Remark</TableCell></TableRow></TableHead>
                                <TableBody>
                                    {VERIFICATION_QUESTIONS.map((q, i) => (
                                        <TableRow key={i}>
                                            <TableCell>{i + 1}</TableCell>
                                            <TableCell sx={{ fontSize: "13px" }}>{q}</TableCell>
                                            <TableCell>
                                                <TextField select fullWidth size="small" {...formik.getFieldProps(`verification_items[${i}].response`)} sx={MasterTextFieldStyles}>
                                                    <MenuItem value="Yes">Yes</MenuItem><MenuItem value="No">No</MenuItem><MenuItem value="NA">NA</MenuItem>
                                                </TextField>
                                            </TableCell>
                                            <TableCell><TextField fullWidth size="small" {...formik.getFieldProps(`verification_items[${i}].remark`)} sx={MasterTextFieldStyles} /></TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Grid>
                </Grid>
            );
            case 3: return (
                <Grid container spacing={1}>
                    <SectionHeader title="Salary Calculations (Allowances & Deductions)" />
                    <Grid container spacing={1} sx={{ mb: 1, px: 1, display: { xs: 'none', md: 'flex' } }}>
                        <Grid size={{ md: 6 }}><Typography variant="caption" sx={{ fontWeight: 700 }}>Head</Typography></Grid>
                        <Grid size={{ md: 2 }}><Typography variant="caption" sx={{ fontWeight: 700 }}>Rate</Typography></Grid>
                        <Grid size={{ md: 2 }}><Typography variant="caption" sx={{ fontWeight: 700 }}>Amount</Typography></Grid>
                        <Grid size={{ md: 2 }}><Typography variant="caption" sx={{ fontWeight: 700 }}>Remark</Typography></Grid>
                    </Grid>
                    {SALARY_STRUCTURE.map((row) => (
                        <Grid container spacing={1} key={row.field} sx={{ alignItems: "center", bgcolor: row.color || "transparent", p: 0.5, borderRadius: 1 }}>
                            <Grid size={{ xs: 12, md: 6 }}><Typography sx={{ fontWeight: row.bold ? 700 : 400, fontSize: "0.85rem" }}>{row.label}</Typography></Grid>
                            <Grid size={{ xs: 4, md: 2 }}><TextField type="number" size="small" {...formik.getFieldProps(`salary_details.${row.field}_rate`)} sx={MasterTextFieldStyles} /></Grid>
                            <Grid size={{ xs: 4, md: 2 }}><TextField type="number" size="small" {...formik.getFieldProps(`salary_details.${row.field}_amount`)} sx={MasterTextFieldStyles} /></Grid>
                            <Grid size={{ xs: 4, md: 2 }}><TextField size="small" {...formik.getFieldProps(`salary_details.${row.field}_remark`)} sx={MasterTextFieldStyles} /></Grid>
                        </Grid>
                    ))}
                </Grid>
            );
            case 4: return (
                <Grid container spacing={2}>
                    <SectionHeader title="Books of Accounts & Tracking" />
                    <Grid size={12}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                            <FormControlLabel control={<Checkbox checked={formik.values.book_cheque_register} onChange={(e) => formik.setFieldValue("book_cheque_register", e.target.checked)} />} label="Cheque/RTGS issue register" />
                            <FormControlLabel control={<Checkbox checked={formik.values.book_cash_book} onChange={(e) => formik.setFieldValue("book_cash_book", e.target.checked)} />} label="Cash Book" />
                            <FormControlLabel control={<Checkbox checked={formik.values.book_budget_control} onChange={(e) => formik.setFieldValue("book_budget_control", e.target.checked)} />} label="Budget Control Register" />
                            <FormControlLabel control={<Checkbox checked={formik.values.book_advance_register} onChange={(e) => formik.setFieldValue("book_advance_register", e.target.checked)} />} label="Advance/ Loan Register" />
                            <FormControlLabel control={<Checkbox checked={formik.values.book_statutory_liability} onChange={(e) => formik.setFieldValue("book_statutory_liability", e.target.checked)} />} label="PF/ TDS and other statutory liability register" />
                            <FormControlLabel control={<Checkbox checked={formik.values.book_excel_compiled} onChange={(e) => formik.setFieldValue("book_excel_compiled", e.target.checked)} />} label="Excel Sheet of Employee List with all allowances & deductions" />
                        </Box>
                    </Grid>
                    <Grid size={{ xs: 12, md: 3 }}><FormLabel sx={labelStyles}>Bill Received Date</FormLabel><TextField type="date" fullWidth size="small" {...formik.getFieldProps("bill_received_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 3 }}><FormLabel sx={labelStyles}>Received From</FormLabel><TextField fullWidth size="small" {...formik.getFieldProps("received_from")} sx={MasterTextFieldStyles} /></Grid>
                    <Grid size={{ xs: 12, md: 3 }}><FormLabel sx={labelStyles}>Result</FormLabel>
                        <TextField select fullWidth size="small" {...formik.getFieldProps("result")} sx={MasterTextFieldStyles}>
                            <MenuItem value="Pass">Pass</MenuItem><MenuItem value="Return">Return</MenuItem><MenuItem value="Reject">Reject</MenuItem>
                        </TextField>
                    </Grid>
                    <Grid size={{ xs: 12, md: 3 }}><FormControlLabel sx={{ mt: 3 }} control={<Checkbox checked={formik.values.auditor_sign} onChange={(e) => formik.setFieldValue("auditor_sign", e.target.checked)} />} label="Auditor's Sign" /></Grid>
                    <Grid size={12}><FormLabel sx={labelStyles}>Major Clause / Reasons</FormLabel><TextField fullWidth multiline rows={2} {...formik.getFieldProps("reason_final")} sx={MasterTextFieldStyles} /></Grid>
                </Grid>
            );
            default: return null;
        }
    };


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
                            onClick={() => setActiveStep(p => p - 1)} 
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
                                onClick={() => setActiveStep(p => p + 1)}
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

export default SalaryChecklist;