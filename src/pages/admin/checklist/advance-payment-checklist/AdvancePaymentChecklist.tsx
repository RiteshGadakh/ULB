import { useFormik, FieldArray, FormikProvider } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";

import {
    TextField, Button, CircularProgress, Grid, FormLabel, Autocomplete,
    FormControlLabel, Checkbox, Box, Typography, Divider, IconButton,
    Card, Table, TableBody, TableRow, TableCell, TableHead, TableContainer,
    Paper, Stepper, Step, StepLabel, StepButton, MenuItem, Select, FormControl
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
export interface OutstandingAdvance {
    date: string;
    purpose: string;
    total_advance: number | string;
    repayment: number | string;
    os_amount: number | string;
}

export interface ChecklistItem {
    particulars: string;
    response: string;
    remark: string;
}

export interface AdvanceChecklistFormValues {
    // Header Details
    ulb_name: string;
    month_fy: string;
    approved_by: string;
    note_sheet_no: string;
    zone_dept: string;
    department: string;
    advance_request: number | string;
    employee_name: string;
    pan_no: string;
    advance_requested: number | string;
    advance_sanctioned: number | string;
    designation: string;
    sanction_date: string;
    account_no: string;
    advance_subsequently_disallowed: string;
    ledger_ac_no: string;
    advance_disallowed: string;
    mode_of_payment: string;
    payment_date: string;
    recovery_installments: number | string;
    installment_amount: number | string;
    no_of_instalments: number | string;
    total_os_advance: number | string;

    // Tables
    outstanding_advances: OutstandingAdvance[];
    official_use_checklist: ChecklistItem[];
    gpf_cpf_checklist: ChecklistItem[];
    general_fund_checklist: ChecklistItem[];

    // Footer
    bill_received_date_from: string;
    result: string;
    reason: string;
    bill_forwarded_date_to: string;
    auditor_sign: string;
    major_clause: string;
    bill_forwarded_to: string;
    bill_forwarded_date: string;
    bill_received_date: string;
    bill_received_from: string;
    bill_received_details: string;
}

const STEPS = [
    "Employee & Advance Details",
    "Outstanding History",
    "Official Use Checklist",
    "Personal Use Checklist",
    "Final Verification",
];

const Options = {
    departmentOptions: ["Engineering", "Administration", "Finance", "Health", "Sanitation"],
};

const AdvanceChecklistForm = () => {
    const dispatch = useDispatch();
    const [activeStep, setActiveStep] = useState(0);

    const initialValues: AdvanceChecklistFormValues = {
        ulb_name: "",
        month_fy: "",
        approved_by: "",
        note_sheet_no: "",
        department: "",
        zone_dept: "",
        employee_name: "",
        pan_no: "",
        advance_requested: "",
        advance_request: "",
        advance_sanctioned: "",
        designation: "",
        sanction_date: "",
        account_no: "",
        ledger_ac_no: "",
        advance_disallowed: "No",
        mode_of_payment: "",
        payment_date: "",
        recovery_installments: "",
        installment_amount: "",
        no_of_instalments: "",
        advance_subsequently_disallowed: "No",
        outstanding_advances: [{ date: "", purpose: "", total_advance: "", repayment: "", os_amount: "" }],
        official_use_checklist: [
            { particulars: "Whether application received from employee", response: "", remark: "" },
            { particulars: "Whether expenses is for official work", response: "", remark: "" },
            { particulars: "Whether notesheet signed by Department Head", response: "", remark: "" },
            { particulars: "Whether notesheet signed by sanctioning authority", response: "", remark: "" },
            { particulars: "Whether notesheet signed by DC(F)/ Account Officer", response: "", remark: "" },
        ],
        gpf_cpf_checklist: [
            { particulars: "Whether application received from employee", response: "", remark: "" },
            { particulars: "Whether advance given only for purposes under Rules", response: "", remark: "" },
            { particulars: "Whether all conditions of act complied with", response: "", remark: "" },
            { particulars: "Whether notesheet signed by Department Head", response: "", remark: "" },
            { particulars: "Whether balance checked in Ledger of applicant", response: "", remark: "" },
            { particulars: "Whether notesheet signed by Sanctioning authority", response: "", remark: "" },
            { particulars: "Whether amount sanctioned does not exceed lower of 3 months pay or 50% of credited balance in GPF/CPF A/c", response: "", remark: "" },
            { particulars: "Whether notesheet signed by DC(F)/ Account Officer", response: "", remark: "" },
        ],
        general_fund_checklist: [
            { particulars: "Whether application received from employee", response: "", remark: "" },
            { particulars: "Whether notesheet signed by Department Head", response: "", remark: "" },
            { particulars: "Whether notesheet signed by Sanctioning authority", response: "", remark: "" },
            { particulars: "Whether notesheet signed by Accounts Officer", response: "", remark: "" },
        ],
        bill_received_date_from: "",
        result: "",
        reason: "",
        bill_forwarded_date_to: "",
        auditor_sign: "",
        major_clause: "",
        bill_forwarded_to: "",
        bill_forwarded_date: "",
        bill_received_date: "",
        bill_received_from: "",
        bill_received_details: "",
        total_os_advance: "",
    };

    const validationSchema = Yup.object().shape({
        employee_name: Yup.string().required("Employee Name is required"),
        advance_requested: Yup.number().required("Amount is required"),
        // Add more validations as needed
    });

    const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit: async (values) => {
            try {
                console.log("Submitting:", values);
                dispatch(showSnackbar({ message: "Checklist submitted successfully!", type: "success" }));
            } catch (error) {
                dispatch(showSnackbar({ message: "Submission failed", type: "error" }));
            }
        },
    });

    const handleNext = () => setActiveStep((prev) => prev + 1);
    const handleBack = () => setActiveStep((prev) => prev - 1);

    const renderStepContent = (step: number) => {
        switch (step) {
            case 0:
                return (
                    <Grid container spacing={3}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Name of ULB</FormLabel>
                            <TextField fullWidth name="ulb_name" placeholder="Enter ULB Name" value={formik.values.ulb_name} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 3 }}>
                            <FormLabel sx={labelStyles}>Month- Financial Year</FormLabel>
                            <TextField fullWidth name="month_fy" placeholder="Enter Month and Financial Year" value={formik.values.month_fy} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 3 }}>
                            <FormLabel sx={labelStyles}>Approved By</FormLabel>
                            <TextField fullWidth name="approved_by" placeholder="Enter Approved By" value={formik.values.approved_by} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
                        </Grid>

                        <Grid size={{ xs: 12, md: 3 }}>
                            <FormLabel sx={labelStyles}>Note Sheet No</FormLabel>
                            <TextField fullWidth name="note_sheet_no" placeholder="Enter Sheet no" value={formik.values.note_sheet_no} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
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


                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>Name of Employee</FormLabel>
                            <TextField fullWidth name="employee_name" placeholder="Enter Employee Name" value={formik.values.employee_name} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>Advance Requested</FormLabel>
                            <TextField fullWidth type="number" name="advance_requested" placeholder="Enter Advance Requested" value={formik.values.advance_requested} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>PAN No.</FormLabel>
                            <TextField fullWidth name="pan_no" placeholder="Enter PAN No." value={formik.values.pan_no} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>Advance Sanctioned</FormLabel>
                            <TextField fullWidth type="number" name="advance_sanctioned" placeholder="Enter Advance Sanctioned" value={formik.values.advance_sanctioned} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>Designation</FormLabel>
                            <TextField fullWidth name="designation" placeholder="Enter Designation" value={formik.values.designation} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>Date of Sanction</FormLabel>
                            <TextField fullWidth type="date" name="sanction_date" InputLabelProps={{ shrink: true }} placeholder="Enter Date of Sanction" value={formik.values.sanction_date} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>Account No.</FormLabel>
                            <TextField fullWidth name="account_no" placeholder="Enter Account No." value={formik.values.account_no} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>Advance subsequently disallowed</FormLabel>
                            <TextField
                                select
                                fullWidth
                                name="advance_subsequently_disallowed"
                                value={formik.values.advance_subsequently_disallowed}
                                onChange={formik.handleChange}
                                sx={MasterTextFieldStyles}
                                SelectProps={{
                                    native: true,
                                }}
                            >
                                <option value="">Select Option</option>
                                <option value="yes">Yes</option>
                                <option value="no">No</option>
                            </TextField>
                        </Grid>

                        {/* 1. Mode of Payment (Dropdown) */}
                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>Mode of Payment</FormLabel>
                            <TextField
                                select
                                fullWidth
                                name="mode_of_payment"
                                value={formik.values.mode_of_payment}
                                onChange={formik.handleChange}
                                sx={MasterTextFieldStyles}
                                SelectProps={{ native: true }}
                            >
                                <option value="">Select Mode</option>
                                <option value="cash">Cash</option>
                                <option value="bank_transfer">Bank Transfer</option>
                                <option value="cheque">Cheque</option>
                            </TextField>
                        </Grid>

                        {/* 2. Date of Payment */}
                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>Date of Payment</FormLabel>
                            <TextField
                                fullWidth
                                type="date"
                                name="payment_date"
                                value={formik.values.payment_date}
                                onChange={formik.handleChange}
                                sx={MasterTextFieldStyles}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>

                        {/* 3. No. of Instalments for Recovery */}
                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>No. of Instalments for Recovery</FormLabel>
                            <TextField
                                fullWidth
                                type="number"
                                name="no_of_instalments"
                                placeholder="Enter number"
                                value={formik.values.no_of_instalments}
                                onChange={formik.handleChange}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        {/* 4. Amount of Instalment */}
                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>Amount of Instalment</FormLabel>
                            <TextField
                                fullWidth
                                type="number"
                                name="installment_amount"
                                placeholder="Enter amount"
                                value={formik.values.installment_amount}
                                onChange={formik.handleChange}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>Total o/s advance against employee as on date</FormLabel>
                            <TextField
                                fullWidth
                                type="number"
                                name="total_os_advance"
                                placeholder="Enter total"
                                value={formik.values.total_os_advance}
                                onChange={formik.handleChange}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>

                    </Grid>
                );
            case 1:
                return (
                    <FieldArray name="outstanding_advances">
                        {({ push, remove }) => (
                            <TableContainer component={Paper} sx={{ boxShadow: "none", border: "1px solid #e2e8f0" }}>
                                <Table size="small">
                                    <TableHead sx={{ backgroundColor: "#f8fafc" }}>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                                            <TableCell sx={{ fontWeight: 600 }}>Purpose</TableCell>
                                            <TableCell sx={{ fontWeight: 600 }}>Total Advance</TableCell>
                                            <TableCell sx={{ fontWeight: 600 }}>Repayment</TableCell>
                                            <TableCell sx={{ fontWeight: 600 }}>O/s as on date</TableCell>
                                            <TableCell align="center">Action</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {formik.values.outstanding_advances.map((_, index) => (
                                            <TableRow key={index}>
                                                <TableCell><TextField fullWidth type="date" name={`outstanding_advances.${index}.date`} onChange={formik.handleChange} size="small" /></TableCell>
                                                <TableCell><TextField fullWidth name={`outstanding_advances.${index}.purpose`} onChange={formik.handleChange} size="small" /></TableCell>
                                                <TableCell><TextField fullWidth type="number" name={`outstanding_advances.${index}.total_advance`} onChange={formik.handleChange} size="small" /></TableCell>
                                                <TableCell><TextField fullWidth type="number" name={`outstanding_advances.${index}.repayment`} onChange={formik.handleChange} size="small" /></TableCell>
                                                <TableCell><TextField fullWidth type="number" name={`outstanding_advances.${index}.os_amount`} onChange={formik.handleChange} size="small" /></TableCell>
                                                <TableCell align="center">
                                                    <IconButton color="error" onClick={() => remove(index)} disabled={formik.values.outstanding_advances.length === 1}><RemoveCircleOutline /></IconButton>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <Button startIcon={<Add />} onClick={() => push({ date: "", purpose: "", total_advance: "", repayment: "", os_amount: "" })} sx={{ m: 1 }}>Add Row</Button>
                            </TableContainer>
                        )}
                    </FieldArray>
                );
            case 2:
                return renderChecklistTable("official_use_checklist", "Advance for Official Use");
            case 3:
                return (
                    <Box>
                        {renderChecklistTable("gpf_cpf_checklist", "Advance against GPF/CPF")}
                        <Divider sx={{ my: 4 }} />
                        {renderChecklistTable("general_fund_checklist", "Advance against General Fund")}
                    </Box>
                );
            case 4:
                return (
                    <Grid container spacing={3}>

                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>Date of Bill Received</FormLabel>
                            <TextField
                                fullWidth
                                type="date"
                                name="bill_received_date"
                                value={formik.values.bill_received_date}
                                onChange={formik.handleChange}
                                sx={MasterTextFieldStyles}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Result (Pass/Return/Reject)</FormLabel>
                            <TextField select fullWidth name="result" value={formik.values.result} onChange={formik.handleChange} sx={MasterTextFieldStyles}>
                                <MenuItem value="Pass">Pass</MenuItem>
                                <MenuItem value="Return">Return</MenuItem>
                                <MenuItem value="Reject">Reject</MenuItem>
                            </TextField>
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormLabel sx={labelStyles}>Reason</FormLabel>
                            <TextField fullWidth multiline rows={2} placeholder="Enter Reason" value={formik.values.reason} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>Date of Bill Forwarded</FormLabel>
                            <TextField
                                fullWidth
                                type="date"
                                name="bill_forwarded_date"
                                value={formik.values.bill_forwarded_date}
                                onChange={formik.handleChange}
                                sx={MasterTextFieldStyles}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>Auditor's Sign</FormLabel>
                            <TextField
                                fullWidth
                                name="auditor_sign"
                                placeholder="Enter Auditor Name/ID"
                                value={formik.values.auditor_sign}
                                onChange={formik.handleChange}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>


                        <Grid size={{ xs: 12, md: 4 }}>
                            <FormLabel sx={labelStyles}>Major Clause in note sheet</FormLabel>
                            <TextField
                                fullWidth
                                multiline
                                rows={1}
                                name="major_clause"
                                placeholder="Enter major clause details"
                                value={formik.values.major_clause}
                                onChange={formik.handleChange}
                                sx={MasterTextFieldStyles}
                            />
                        </Grid>
                    </Grid>
                );
            default:
                return null;
        }
    };

    const renderChecklistTable = (fieldName: string, title: string) => (
        <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ mb: 2, color: "#1e293b", fontWeight: 700 }}>{title}</Typography>
            <TableContainer component={Paper} sx={{ border: "1px solid #e2e8f0" }}>
                <Table size="small">
                    <TableHead sx={{ backgroundColor: "#f1f5f9" }}>
                        <TableRow>
                            <TableCell width="5%">S.No</TableCell>
                            <TableCell width="55%">Particulars</TableCell>
                            <TableCell width="15%">Response</TableCell>
                            <TableCell width="25%">Remark</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {(formik.values[fieldName as keyof AdvanceChecklistFormValues] as ChecklistItem[]).map((item, index) => (
                            <TableRow key={index}>
                                <TableCell>{index + 1}</TableCell>
                                <TableCell>{item.particulars}</TableCell>
                                <TableCell>
                                    <TextField select fullWidth size="small" name={`${fieldName}.${index}.response`} onChange={formik.handleChange}>
                                        <MenuItem value="Yes">Yes</MenuItem>
                                        <MenuItem value="No">No</MenuItem>
                                        <MenuItem value="N/A">N/A</MenuItem>
                                    </TextField>
                                </TableCell>
                                <TableCell>
                                    <TextField fullWidth size="small" name={`${fieldName}.${index}.remark`} onChange={formik.handleChange} />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );

    return (
        <FormikProvider value={formik}>
            <PageContent>
                <PageHead
                    primary="Checklist for Advance Employee"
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

export default AdvanceChecklistForm;
