// import { useFormik, FieldArray, FormikProvider } from "formik";
// import * as Yup from "yup";
// import React, { useState } from "react";

// import {
//     TextField, Button, CircularProgress, Grid, FormLabel, Autocomplete,
//     FormControlLabel, Checkbox, Box, Typography, Divider, IconButton,
//     Card, Table, TableBody, TableRow, TableCell, TableHead, TableContainer,
//     Paper, Stepper, Step, StepLabel, StepButton, MenuItem, Select, FormControl
// } from "@mui/material";
// import {
//     Add, RemoveCircleOutline, Save, ArrowBack, ArrowForward,
//     CheckCircleOutline, DescriptionOutlined,
// } from "@mui/icons-material";
// import { useDispatch } from "react-redux";
// import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
// import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";
// import PageContent from "@components/common/page/PageContent";
// import PageHead from "@components/common/page/PageHead";

// // ========== INTERFACES ==========
// export interface OutstandingAdvance {
//     date: string;
//     purpose: string;
//     total_advance: number | string;
//     repayment: number | string;
//     os_amount: number | string;
// }

// export interface ChecklistItem {
//     particulars: string;
//     response: string;
//     remark: string;
// }

// export interface AdvanceChecklistFormValues {
//     // Header Details
//     ulb_name: string;
//     month_fy: string;
//     approved_by: string;
//     note_sheet_no: string;
//     zone_dept: string;
//     department: string;
//     advance_request: number | string;
//     employee_name: string;
//     pan_no: string;
//     advance_requested: number | string;
//     advance_sanctioned: number | string;
//     designation: string;
//     sanction_date: string;
//     account_no: string;
//     advance_subsequently_disallowed: string;
//     ledger_ac_no: string;
//     advance_disallowed: string;
//     mode_of_payment: string;
//     payment_date: string;
//     recovery_installments: number | string;
//     installment_amount: number | string;
//     no_of_instalments: number | string;
//     total_os_advance: number | string;

//     // Tables
//     outstanding_advances: OutstandingAdvance[];
//     official_use_checklist: ChecklistItem[];
//     gpf_cpf_checklist: ChecklistItem[];
//     general_fund_checklist: ChecklistItem[];

//     // Footer
//     bill_received_date_from: string;
//     result: string;
//     reason: string;
//     bill_forwarded_date_to: string;
//     auditor_sign: string;
//     major_clause: string;
//     bill_forwarded_to: string;
//     bill_forwarded_date: string;
//     bill_received_date: string;
//     bill_received_from: string;
//     bill_received_details: string;
// }

// const STEPS = [
//     "Employee & Advance Details",
//     "Outstanding History",
//     "Official Use Checklist",
//     "Personal Use Checklist",
//     "Final Verification",
// ];

// const Options = {
//     departmentOptions: ["Engineering", "Administration", "Finance", "Health", "Sanitation"],
// };

// const AdvanceChecklistForm = () => {
//     const dispatch = useDispatch();
//     const [activeStep, setActiveStep] = useState(0);

//     const initialValues: AdvanceChecklistFormValues = {
//         ulb_name: "",
//         month_fy: "",
//         approved_by: "",
//         note_sheet_no: "",
//         department: "",
//         zone_dept: "",
//         employee_name: "",
//         pan_no: "",
//         advance_requested: "",
//         advance_request: "",
//         advance_sanctioned: "",
//         designation: "",
//         sanction_date: "",
//         account_no: "",
//         ledger_ac_no: "",
//         advance_disallowed: "No",
//         mode_of_payment: "",
//         payment_date: "",
//         recovery_installments: "",
//         installment_amount: "",
//         no_of_instalments: "",
//         advance_subsequently_disallowed: "No",
//         outstanding_advances: [{ date: "", purpose: "", total_advance: "", repayment: "", os_amount: "" }],
//         official_use_checklist: [
//             { particulars: "Whether application received from employee", response: "", remark: "" },
//             { particulars: "Whether expenses is for official work", response: "", remark: "" },
//             { particulars: "Whether notesheet signed by Department Head", response: "", remark: "" },
//             { particulars: "Whether notesheet signed by sanctioning authority", response: "", remark: "" },
//             { particulars: "Whether notesheet signed by DC(F)/ Account Officer", response: "", remark: "" },
//         ],
//         gpf_cpf_checklist: [
//             { particulars: "Whether application received from employee", response: "", remark: "" },
//             { particulars: "Whether advance given only for purposes under Rules", response: "", remark: "" },
//             { particulars: "Whether all conditions of act complied with", response: "", remark: "" },
//             { particulars: "Whether notesheet signed by Department Head", response: "", remark: "" },
//             { particulars: "Whether balance checked in Ledger of applicant", response: "", remark: "" },
//             { particulars: "Whether notesheet signed by Sanctioning authority", response: "", remark: "" },
//             { particulars: "Whether amount sanctioned does not exceed lower of 3 months pay or 50% of credited balance in GPF/CPF A/c", response: "", remark: "" },
//             { particulars: "Whether notesheet signed by DC(F)/ Account Officer", response: "", remark: "" },
//         ],
//         general_fund_checklist: [
//             { particulars: "Whether application received from employee", response: "", remark: "" },
//             { particulars: "Whether notesheet signed by Department Head", response: "", remark: "" },
//             { particulars: "Whether notesheet signed by Sanctioning authority", response: "", remark: "" },
//             { particulars: "Whether notesheet signed by Accounts Officer", response: "", remark: "" },
//         ],
//         bill_received_date_from: "",
//         result: "",
//         reason: "",
//         bill_forwarded_date_to: "",
//         auditor_sign: "",
//         major_clause: "",
//         bill_forwarded_to: "",
//         bill_forwarded_date: "",
//         bill_received_date: "",
//         bill_received_from: "",
//         bill_received_details: "",
//         total_os_advance: "",
//     };

//     const validationSchema = Yup.object().shape({
//         employee_name: Yup.string().required("Employee Name is required"),
//         advance_requested: Yup.number().required("Amount is required"),
//         // Add more validations as needed
//     });

//     const formik = useFormik({
//         initialValues,
//         validationSchema,
//         onSubmit: async (values) => {
//             try {
//                 console.log("Submitting:", values);
//                 dispatch(showSnackbar({ message: "Checklist submitted successfully!", type: "success" }));
//             } catch (error) {
//                 dispatch(showSnackbar({ message: "Submission failed", type: "error" }));
//             }
//         },
//     });

//     const handleNext = () => setActiveStep((prev) => prev + 1);
//     const handleBack = () => setActiveStep((prev) => prev - 1);

//     const renderStepContent = (step: number) => {
//         switch (step) {
//             case 0:
//                 return (
//                     <Grid container spacing={3}>
//                         <Grid size={{ xs: 12, md: 6 }}>
//                             <FormLabel sx={labelStyles}>Name of ULB</FormLabel>
//                             <TextField fullWidth name="ulb_name" placeholder="Enter ULB Name" value={formik.values.ulb_name} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 3 }}>
//                             <FormLabel sx={labelStyles}>Month- Financial Year</FormLabel>
//                             <TextField fullWidth name="month_fy" placeholder="Enter Month and Financial Year" value={formik.values.month_fy} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 3 }}>
//                             <FormLabel sx={labelStyles}>Approved By</FormLabel>
//                             <TextField fullWidth name="approved_by" placeholder="Enter Approved By" value={formik.values.approved_by} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
//                         </Grid>

//                         <Grid size={{ xs: 12, md: 3 }}>
//                             <FormLabel sx={labelStyles}>Note Sheet No</FormLabel>
//                             <TextField fullWidth name="note_sheet_no" placeholder="Enter Sheet no" value={formik.values.note_sheet_no} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 3 }}>
//                             <FormLabel sx={labelStyles}>Zone / Department *</FormLabel>
//                             <Autocomplete
//                                 options={Options.departmentOptions}
//                                 value={formik.values.department || ""}
//                                 onChange={(_, val) => formik.setFieldValue("department", val || "")}
//                                 renderInput={(params) => (
//                                     <TextField
//                                         {...params} placeholder="Select Department" size="small"
//                                         error={formik.touched.department && Boolean(formik.errors.department)}
//                                         helperText={formik.touched.department && formik.errors.department}
//                                         sx={MasterTextFieldStyles}
//                                     />
//                                 )}
//                             />
//                         </Grid>


//                         <Grid size={{ xs: 12, md: 4 }}>
//                             <FormLabel sx={labelStyles}>Name of Employee</FormLabel>
//                             <TextField fullWidth name="employee_name" placeholder="Enter Employee Name" value={formik.values.employee_name} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
//                         </Grid>

//                         <Grid size={{ xs: 12, md: 4 }}>
//                             <FormLabel sx={labelStyles}>Advance Requested</FormLabel>
//                             <TextField fullWidth type="number" name="advance_requested" placeholder="Enter Advance Requested" value={formik.values.advance_requested} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 4 }}>
//                             <FormLabel sx={labelStyles}>PAN No.</FormLabel>
//                             <TextField fullWidth name="pan_no" placeholder="Enter PAN No." value={formik.values.pan_no} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
//                         </Grid>

//                         <Grid size={{ xs: 12, md: 4 }}>
//                             <FormLabel sx={labelStyles}>Advance Sanctioned</FormLabel>
//                             <TextField fullWidth type="number" name="advance_sanctioned" placeholder="Enter Advance Sanctioned" value={formik.values.advance_sanctioned} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 4 }}>
//                             <FormLabel sx={labelStyles}>Designation</FormLabel>
//                             <TextField fullWidth name="designation" placeholder="Enter Designation" value={formik.values.designation} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 4 }}>
//                             <FormLabel sx={labelStyles}>Date of Sanction</FormLabel>
//                             <TextField fullWidth type="date" name="sanction_date" InputLabelProps={{ shrink: true }} placeholder="Enter Date of Sanction" value={formik.values.sanction_date} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
//                         </Grid>

//                         <Grid size={{ xs: 12, md: 4 }}>
//                             <FormLabel sx={labelStyles}>Account No.</FormLabel>
//                             <TextField fullWidth name="account_no" placeholder="Enter Account No." value={formik.values.account_no} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 4 }}>
//                             <FormLabel sx={labelStyles}>Advance subsequently disallowed</FormLabel>
//                             <TextField
//                                 select
//                                 fullWidth
//                                 name="advance_subsequently_disallowed"
//                                 value={formik.values.advance_subsequently_disallowed}
//                                 onChange={formik.handleChange}
//                                 sx={MasterTextFieldStyles}
//                                 SelectProps={{
//                                     native: true,
//                                 }}
//                             >
//                                 <option value="">Select Option</option>
//                                 <option value="yes">Yes</option>
//                                 <option value="no">No</option>
//                             </TextField>
//                         </Grid>

//                         {/* 1. Mode of Payment (Dropdown) */}
//                         <Grid size={{ xs: 12, md: 4 }}>
//                             <FormLabel sx={labelStyles}>Mode of Payment</FormLabel>
//                             <TextField
//                                 select
//                                 fullWidth
//                                 name="mode_of_payment"
//                                 value={formik.values.mode_of_payment}
//                                 onChange={formik.handleChange}
//                                 sx={MasterTextFieldStyles}
//                                 SelectProps={{ native: true }}
//                             >
//                                 <option value="">Select Mode</option>
//                                 <option value="cash">Cash</option>
//                                 <option value="bank_transfer">Bank Transfer</option>
//                                 <option value="cheque">Cheque</option>
//                             </TextField>
//                         </Grid>

//                         {/* 2. Date of Payment */}
//                         <Grid size={{ xs: 12, md: 4 }}>
//                             <FormLabel sx={labelStyles}>Date of Payment</FormLabel>
//                             <TextField
//                                 fullWidth
//                                 type="date"
//                                 name="payment_date"
//                                 value={formik.values.payment_date}
//                                 onChange={formik.handleChange}
//                                 sx={MasterTextFieldStyles}
//                                 InputLabelProps={{ shrink: true }}
//                             />
//                         </Grid>

//                         {/* 3. No. of Instalments for Recovery */}
//                         <Grid size={{ xs: 12, md: 4 }}>
//                             <FormLabel sx={labelStyles}>No. of Instalments for Recovery</FormLabel>
//                             <TextField
//                                 fullWidth
//                                 type="number"
//                                 name="no_of_instalments"
//                                 placeholder="Enter number"
//                                 value={formik.values.no_of_instalments}
//                                 onChange={formik.handleChange}
//                                 sx={MasterTextFieldStyles}
//                             />
//                         </Grid>

//                         {/* 4. Amount of Instalment */}
//                         <Grid size={{ xs: 12, md: 4 }}>
//                             <FormLabel sx={labelStyles}>Amount of Instalment</FormLabel>
//                             <TextField
//                                 fullWidth
//                                 type="number"
//                                 name="installment_amount"
//                                 placeholder="Enter amount"
//                                 value={formik.values.installment_amount}
//                                 onChange={formik.handleChange}
//                                 sx={MasterTextFieldStyles}
//                             />
//                         </Grid>

//                         <Grid size={{ xs: 12, md: 4 }}>
//                             <FormLabel sx={labelStyles}>Total o/s advance against employee as on date</FormLabel>
//                             <TextField
//                                 fullWidth
//                                 type="number"
//                                 name="total_os_advance"
//                                 placeholder="Enter total"
//                                 value={formik.values.total_os_advance}
//                                 onChange={formik.handleChange}
//                                 sx={MasterTextFieldStyles}
//                             />
//                         </Grid>

//                     </Grid>
//                 );
//             case 1:
//                 return (
//                     <FieldArray name="outstanding_advances">
//                         {({ push, remove }) => (
//                             <TableContainer component={Paper} sx={{ boxShadow: "none", border: "1px solid #e2e8f0" }}>
//                                 <Table size="small">
//                                     <TableHead sx={{ backgroundColor: "#f8fafc" }}>
//                                         <TableRow>
//                                             <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
//                                             <TableCell sx={{ fontWeight: 600 }}>Purpose</TableCell>
//                                             <TableCell sx={{ fontWeight: 600 }}>Total Advance</TableCell>
//                                             <TableCell sx={{ fontWeight: 600 }}>Repayment</TableCell>
//                                             <TableCell sx={{ fontWeight: 600 }}>O/s as on date</TableCell>
//                                             <TableCell align="center">Action</TableCell>
//                                         </TableRow>
//                                     </TableHead>
//                                     <TableBody>
//                                         {formik.values.outstanding_advances.map((_, index) => (
//                                             <TableRow key={index}>
//                                                 <TableCell><TextField fullWidth type="date" name={`outstanding_advances.${index}.date`} onChange={formik.handleChange} size="small" /></TableCell>
//                                                 <TableCell><TextField fullWidth name={`outstanding_advances.${index}.purpose`} onChange={formik.handleChange} size="small" /></TableCell>
//                                                 <TableCell><TextField fullWidth type="number" name={`outstanding_advances.${index}.total_advance`} onChange={formik.handleChange} size="small" /></TableCell>
//                                                 <TableCell><TextField fullWidth type="number" name={`outstanding_advances.${index}.repayment`} onChange={formik.handleChange} size="small" /></TableCell>
//                                                 <TableCell><TextField fullWidth type="number" name={`outstanding_advances.${index}.os_amount`} onChange={formik.handleChange} size="small" /></TableCell>
//                                                 <TableCell align="center">
//                                                     <IconButton color="error" onClick={() => remove(index)} disabled={formik.values.outstanding_advances.length === 1}><RemoveCircleOutline /></IconButton>
//                                                 </TableCell>
//                                             </TableRow>
//                                         ))}
//                                     </TableBody>
//                                 </Table>
//                                 <Button startIcon={<Add />} onClick={() => push({ date: "", purpose: "", total_advance: "", repayment: "", os_amount: "" })} sx={{ m: 1 }}>Add Row</Button>
//                             </TableContainer>
//                         )}
//                     </FieldArray>
//                 );
//             case 2:
//                 return renderChecklistTable("official_use_checklist", "Advance for Official Use");
//             case 3:
//                 return (
//                     <Box>
//                         {renderChecklistTable("gpf_cpf_checklist", "Advance against GPF/CPF")}
//                         <Divider sx={{ my: 4 }} />
//                         {renderChecklistTable("general_fund_checklist", "Advance against General Fund")}
//                     </Box>
//                 );
//             case 4:
//                 return (
//                     <Grid container spacing={3}>

//                         <Grid size={{ xs: 12, md: 4 }}>
//                             <FormLabel sx={labelStyles}>Date of Bill Received</FormLabel>
//                             <TextField
//                                 fullWidth
//                                 type="date"
//                                 name="bill_received_date"
//                                 value={formik.values.bill_received_date}
//                                 onChange={formik.handleChange}
//                                 sx={MasterTextFieldStyles}
//                                 InputLabelProps={{ shrink: true }}
//                             />
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 6 }}>
//                             <FormLabel sx={labelStyles}>Result (Pass/Return/Reject)</FormLabel>
//                             <TextField select fullWidth name="result" value={formik.values.result} onChange={formik.handleChange} sx={MasterTextFieldStyles}>
//                                 <MenuItem value="Pass">Pass</MenuItem>
//                                 <MenuItem value="Return">Return</MenuItem>
//                                 <MenuItem value="Reject">Reject</MenuItem>
//                             </TextField>
//                         </Grid>
//                         <Grid size={{ xs: 12, md: 6 }}>
//                             <FormLabel sx={labelStyles}>Reason</FormLabel>
//                             <TextField fullWidth multiline rows={2} placeholder="Enter Reason" value={formik.values.reason} onChange={formik.handleChange} sx={MasterTextFieldStyles} />
//                         </Grid>

//                         <Grid size={{ xs: 12, md: 4 }}>
//                             <FormLabel sx={labelStyles}>Date of Bill Forwarded</FormLabel>
//                             <TextField
//                                 fullWidth
//                                 type="date"
//                                 name="bill_forwarded_date"
//                                 value={formik.values.bill_forwarded_date}
//                                 onChange={formik.handleChange}
//                                 sx={MasterTextFieldStyles}
//                                 InputLabelProps={{ shrink: true }}
//                             />
//                         </Grid>

//                         <Grid size={{ xs: 12, md: 4 }}>
//                             <FormLabel sx={labelStyles}>Auditor's Sign</FormLabel>
//                             <TextField
//                                 fullWidth
//                                 name="auditor_sign"
//                                 placeholder="Enter Auditor Name/ID"
//                                 value={formik.values.auditor_sign}
//                                 onChange={formik.handleChange}
//                                 sx={MasterTextFieldStyles}
//                             />
//                         </Grid>


//                         <Grid size={{ xs: 12, md: 4 }}>
//                             <FormLabel sx={labelStyles}>Major Clause in note sheet</FormLabel>
//                             <TextField
//                                 fullWidth
//                                 multiline
//                                 rows={1}
//                                 name="major_clause"
//                                 placeholder="Enter major clause details"
//                                 value={formik.values.major_clause}
//                                 onChange={formik.handleChange}
//                                 sx={MasterTextFieldStyles}
//                             />
//                         </Grid>
//                     </Grid>
//                 );
//             default:
//                 return null;
//         }
//     };

//     const renderChecklistTable = (fieldName: string, title: string) => (
//         <Box sx={{ mb: 4 }}>
//             <Typography variant="h6" sx={{ mb: 2, color: "#1e293b", fontWeight: 700 }}>{title}</Typography>
//             <TableContainer component={Paper} sx={{ border: "1px solid #e2e8f0" }}>
//                 <Table size="small">
//                     <TableHead sx={{ backgroundColor: "#f1f5f9" }}>
//                         <TableRow>
//                             <TableCell width="5%">S.No</TableCell>
//                             <TableCell width="55%">Particulars</TableCell>
//                             <TableCell width="15%">Response</TableCell>
//                             <TableCell width="25%">Remark</TableCell>
//                         </TableRow>
//                     </TableHead>
//                     <TableBody>
//                         {(formik.values[fieldName as keyof AdvanceChecklistFormValues] as ChecklistItem[]).map((item, index) => (
//                             <TableRow key={index}>
//                                 <TableCell>{index + 1}</TableCell>
//                                 <TableCell>{item.particulars}</TableCell>
//                                 <TableCell>
//                                     <TextField select fullWidth size="small" name={`${fieldName}.${index}.response`} onChange={formik.handleChange}>
//                                         <MenuItem value="Yes">Yes</MenuItem>
//                                         <MenuItem value="No">No</MenuItem>
//                                         <MenuItem value="N/A">N/A</MenuItem>
//                                     </TextField>
//                                 </TableCell>
//                                 <TableCell>
//                                     <TextField fullWidth size="small" name={`${fieldName}.${index}.remark`} onChange={formik.handleChange} />
//                                 </TableCell>
//                             </TableRow>
//                         ))}
//                     </TableBody>
//                 </Table>
//             </TableContainer>
//         </Box>
//     );

//     return (
//         <FormikProvider value={formik}>
//             <PageContent>
//                 <PageHead
//                     primary="Checklist for Advance Employee"
//                     back={<DescriptionOutlined />}
//                     secondary={
//                         <Button
//                             variant="contained"
//                             startIcon={formik.isSubmitting ? <CircularProgress size={18} color="inherit" /> : <Save />}
//                             onClick={() => formik.handleSubmit()}
//                             disabled={formik.isSubmitting}
//                             sx={{
//                                 px: 3,
//                                 borderRadius: "10px",
//                                 textTransform: "none",
//                                 fontWeight: 600,
//                                 backgroundColor: "#4F46E5",
//                                 "&:hover": { backgroundColor: "#4338CA" },
//                             }}
//                         >
//                             {formik.isSubmitting ? "Saving..." : "Save Checklist"}
//                         </Button>
//                     }
//                 />

//                 <Card sx={{ mx: 2, mb: 2, p: 2, borderRadius: "16px", overflow: "visible" }}>
//                     {/* Stepper */}
//                     <Stepper
//                         activeStep={activeStep}
//                         alternativeLabel
//                         nonLinear
//                         sx={{
//                             mb: 3,
//                             "& .MuiStepLabel-label": { fontSize: "12px", fontWeight: 600 },
//                             "& .MuiStepIcon-root.Mui-active": { color: "#4F46E5" },
//                             "& .MuiStepIcon-root.Mui-completed": { color: "#10b981" },
//                         }}
//                     >
//                         {STEPS.map((label, index) => (
//                             <Step key={label}>
//                                 <StepButton onClick={() => setActiveStep(index)}>
//                                     <StepLabel>{label}</StepLabel>
//                                 </StepButton>
//                             </Step>
//                         ))}
//                     </Stepper>

//                     {/* Step Content */}
//                     <Box sx={{
//                         minHeight: "50vh",
//                         maxHeight: "calc(100vh - 280px)",
//                         overflowY: "auto",
//                         px: 1,
//                         pb: 2,
//                     }}>
//                         {renderStepContent(activeStep)}
//                     </Box>

//                     {/* Navigation Buttons */}
//                     <Box sx={{
//                         display: "flex",
//                         justifyContent: "space-between",
//                         pt: 2,
//                         borderTop: "1px solid #e2e8f0",
//                     }}>
//                         <Button
//                             variant="outlined"
//                             startIcon={<ArrowBack />}
//                             onClick={handleBack}
//                             disabled={activeStep === 0}
//                             sx={{ borderRadius: "10px", textTransform: "none" }}
//                         >
//                             Previous
//                         </Button>

//                         <Typography variant="body2" sx={{ color: "#94a3b8", alignSelf: "center" }}>
//                             Step {activeStep + 1} of {STEPS.length}
//                         </Typography>

//                         {activeStep < STEPS.length - 1 ? (
//                             <Button
//                                 variant="contained"
//                                 endIcon={<ArrowForward />}
//                                 onClick={handleNext}
//                                 sx={{
//                                     borderRadius: "10px",
//                                     textTransform: "none",
//                                     backgroundColor: "#4F46E5",
//                                     "&:hover": { backgroundColor: "#4338CA" },
//                                 }}
//                             >
//                                 Next
//                             </Button>
//                         ) : (
//                             <Button
//                                 variant="contained"
//                                 startIcon={formik.isSubmitting ? <CircularProgress size={18} color="inherit" /> : <CheckCircleOutline />}
//                                 onClick={() => formik.handleSubmit()}
//                                 disabled={formik.isSubmitting}
//                                 sx={{
//                                     borderRadius: "10px",
//                                     textTransform: "none",
//                                     fontWeight: 600,
//                                     backgroundColor: "#10b981",
//                                     "&:hover": { backgroundColor: "#059669" },
//                                 }}
//                             >
//                                 {formik.isSubmitting ? "Submitting..." : "Submit Checklist"}
//                             </Button>
//                         )}
//                     </Box>
//                 </Card>
//             </PageContent>
//         </FormikProvider>
//     );
// };

// export default AdvanceChecklistForm;

import { useFormik, FieldArray, FormikProvider } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";

import {
    TextField, Button, CircularProgress, Grid, FormLabel, Autocomplete,
    FormControlLabel, Checkbox, Box, Typography, Divider, IconButton,
    Card, Table, TableBody, TableRow, TableCell, TableHead, TableContainer,
    Paper, Stepper, Step, StepLabel, StepButton, MenuItem,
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

    outstanding_advances: OutstandingAdvance[];
    official_use_checklist: ChecklistItem[];
    gpf_cpf_checklist: ChecklistItem[];
    general_fund_checklist: ChecklistItem[];

    bill_received_date: string;
    bill_received_from: string;
    bill_forwarded_date: string;
    bill_forwarded_to: string;
    result: string;
    reason: string;
    auditor_sign: string;
    major_clause: string;

    // legacy fields kept for type compatibility
    bill_received_date_from: string;
    bill_forwarded_date_to: string;
    bill_received_details: string;
}

// ========== OPTIONS ==========
const Options = {
    departmentOptions: ["Engineering", "Administration", "Finance", "Health", "Sanitation"],
    resultOptions: ["Pass", "Return", "Reject"],
    yesNoOptions: ["Yes", "No", "N/A"],
    modeOptions: ["Cash", "Bank Transfer", "Cheque"],
    disallowedOptions: ["Yes", "No"],
};

// ========== STEPS ==========
const STEPS = [
    "Employee & Advance Details",
    "Outstanding History",
    "Official Use Checklist",
    "Personal Use Checklist",
    "Final Verification",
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

// ========== INITIAL CHECKLIST ROWS ==========
const OFFICIAL_USE_ITEMS: ChecklistItem[] = [
    { particulars: "Whether application received from employee", response: "", remark: "" },
    { particulars: "Whether expenses is for official work", response: "", remark: "" },
    { particulars: "Whether notesheet signed by Department Head", response: "", remark: "" },
    { particulars: "Whether notesheet signed by sanctioning authority", response: "", remark: "" },
    { particulars: "Whether notesheet signed by DC(F)/ Account Officer", response: "", remark: "" },
];

const GPF_CPF_ITEMS: ChecklistItem[] = [
    { particulars: "Whether application received from employee", response: "", remark: "" },
    { particulars: "Whether advance given only for purposes under Rules", response: "", remark: "" },
    { particulars: "Whether all conditions of act complied with", response: "", remark: "" },
    { particulars: "Whether notesheet signed by Department Head", response: "", remark: "" },
    { particulars: "Whether balance checked in Ledger of applicant", response: "", remark: "" },
    { particulars: "Whether notesheet signed by Sanctioning authority", response: "", remark: "" },
    { particulars: "Whether amount sanctioned does not exceed lower of 3 months pay or 50% of credited balance in GPF/CPF A/c", response: "", remark: "" },
    { particulars: "Whether notesheet signed by DC(F)/ Account Officer", response: "", remark: "" },
];

const GENERAL_FUND_ITEMS: ChecklistItem[] = [
    { particulars: "Whether application received from employee", response: "", remark: "" },
    { particulars: "Whether notesheet signed by Department Head", response: "", remark: "" },
    { particulars: "Whether notesheet signed by Sanctioning authority", response: "", remark: "" },
    { particulars: "Whether notesheet signed by Accounts Officer", response: "", remark: "" },
];

// ========== HELPERS ==========
const numRequired = (label: string) =>
    Yup.number().typeError(`${label} must be a number`).min(0, `${label} cannot be negative`).required(`${label} is required`);

const strRequired = (label: string) =>
    Yup.string().required(`${label} is required`);

const dateRequired = (label: string) =>
    Yup.string().required(`${label} is required`);

const checklistRowSchema = Yup.object({
    response: strRequired("Response"),
});

// ========== MAIN COMPONENT ==========
const AdvanceChecklistForm = () => {
    const dispatch = useDispatch();
    const [activeStep, setActiveStep] = useState(0);

    const formik = useFormik<AdvanceChecklistFormValues>({
        initialValues: {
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
            total_os_advance: "",
            outstanding_advances: [{ date: "", purpose: "", total_advance: "", repayment: "", os_amount: "" }],
            official_use_checklist: OFFICIAL_USE_ITEMS,
            gpf_cpf_checklist: GPF_CPF_ITEMS,
            general_fund_checklist: GENERAL_FUND_ITEMS,
            bill_received_date: "",
            bill_received_from: "",
            bill_forwarded_date: "",
            bill_forwarded_to: "",
            result: "",
            reason: "",
            auditor_sign: "",
            major_clause: "",
            bill_received_date_from: "",
            bill_forwarded_date_to: "",
            bill_received_details: "",
        },
        validationSchema: Yup.object({
            // ── Step 0 — Employee & Advance Details ──
            ulb_name:           strRequired("Name of ULB"),
            month_fy:           strRequired("Month - Financial Year"),
            approved_by:        strRequired("Approved By"),
            note_sheet_no:      strRequired("Note Sheet No."),
            department:         strRequired("Department"),
            employee_name:      strRequired("Employee Name"),
            pan_no:             Yup.string()
                                    .matches(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Invalid PAN format (e.g. ABCDE1234F)")
                                    .required("PAN No. is required"),
            advance_requested:  numRequired("Advance Requested"),
            advance_sanctioned: numRequired("Advance Sanctioned"),
            designation:        strRequired("Designation"),
            sanction_date:      dateRequired("Date of Sanction"),
            account_no:         strRequired("Account No."),
            ledger_ac_no:       strRequired("Ledger A/C No."),
            mode_of_payment:    strRequired("Mode of Payment"),
            payment_date:       dateRequired("Date of Payment"),
            no_of_instalments:  numRequired("No. of Instalments"),
            installment_amount: numRequired("Amount of Instalment"),
            total_os_advance:   numRequired("Total O/S Advance"),

            // ── Step 1 — Outstanding History ──
            outstanding_advances: Yup.array().of(
                Yup.object({
                    date:           dateRequired("Date"),
                    purpose:        strRequired("Purpose"),
                    total_advance:  numRequired("Total Advance"),
                    repayment:      numRequired("Repayment"),
                    os_amount:      numRequired("O/S Amount"),
                })
            ).min(1, "At least one outstanding advance entry is required"),

            // ── Step 2 — Official Use Checklist ──
            official_use_checklist: Yup.array().of(checklistRowSchema),

            // ── Step 3 — Personal Use Checklists ──
            gpf_cpf_checklist:     Yup.array().of(checklistRowSchema),
            general_fund_checklist: Yup.array().of(checklistRowSchema),

            // ── Step 4 — Final Verification ──
            bill_received_date:  dateRequired("Date of Bill Received"),
            bill_received_from:  strRequired("Bill Received From"),
            bill_forwarded_date: dateRequired("Date of Bill Forwarded"),
            bill_forwarded_to:   strRequired("Forwarded To"),
            result:              strRequired("Result"),
            reason:              strRequired("Reason"),
            major_clause:        strRequired("Major Clause in Note Sheet"),
        }),
        onSubmit: async (values) => {
            try {
                console.log("Submitting:", values);
                dispatch(showSnackbar({ message: "Checklist submitted successfully!", type: "success" }));
            } catch {
                dispatch(showSnackbar({ message: "Submission failed", type: "error" }));
            }
        },
    });

    const handleNext = () => setActiveStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    const handleBack = () => setActiveStep((prev) => Math.max(prev - 1, 0));

    // Shorthand for touched+error+helperText on root-level fields
    const fp = (name: keyof AdvanceChecklistFormValues) => ({
        name: name as string,
        value: formik.values[name] as string,
        onChange: formik.handleChange,
        onBlur: formik.handleBlur,
        error: formik.touched[name] && Boolean(formik.errors[name]),
        helperText: formik.touched[name] && (formik.errors[name] as string),
    });

    // ── Checklist table renderer ──────────────────
    const renderChecklistTable = (
        fieldName: "official_use_checklist" | "gpf_cpf_checklist" | "general_fund_checklist",
        title: string
    ) => (
        <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ mb: 2, color: "#1e293b", fontWeight: 700 }}>{title}</Typography>
            <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: "12px" }}>
                <Table size="small">
                    <TableHead sx={{ backgroundColor: "#f1f5f9" }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 700, width: "5%", fontSize: "0.75rem", color: "#475569" }}>S.No</TableCell>
                            <TableCell sx={{ fontWeight: 700, width: "55%", fontSize: "0.75rem", color: "#475569" }}>Particulars</TableCell>
                            <TableCell sx={{ fontWeight: 700, width: "20%", fontSize: "0.75rem", color: "#475569" }}>Response *</TableCell>
                            <TableCell sx={{ fontWeight: 700, width: "20%", fontSize: "0.75rem", color: "#475569" }}>Remark</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {(formik.values[fieldName] as ChecklistItem[]).map((item, index) => {
                            const tErr = (formik.touched[fieldName] as any)?.[index]?.response;
                            const vErr = (formik.errors[fieldName] as any)?.[index]?.response;
                            return (
                                <TableRow key={index} sx={{ backgroundColor: index % 2 === 0 ? "#fff" : "#f8fafc" }}>
                                    <TableCell sx={{ color: "#64748b", fontWeight: 600 }}>{index + 1}</TableCell>
                                    <TableCell>
                                        <Typography variant="body2" sx={{ color: "#334155", fontSize: "0.84rem" }}>
                                            {item.particulars}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Autocomplete
                                            options={Options.yesNoOptions}
                                            value={item.response || ""}
                                            onChange={(_, val) =>
                                                formik.setFieldValue(`${fieldName}.${index}.response`, val || "")
                                            }
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    size="small"
                                                    placeholder="Select"
                                                    error={tErr && Boolean(vErr)}
                                                    helperText={tErr && vErr}
                                                    sx={MasterTextFieldStyles}
                                                />
                                            )}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            placeholder="Enter Remark"
                                            name={`${fieldName}.${index}.remark`}
                                            value={item.remark}
                                            onChange={formik.handleChange}
                                            sx={MasterTextFieldStyles}
                                        />
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );

    const renderStepContent = (step: number) => {
        switch (step) {
            case 0: return renderEmployeeDetails();
            case 1: return renderOutstandingHistory();
            case 2: return renderOfficialUse();
            case 3: return renderPersonalUse();
            case 4: return renderFinalVerification();
            default: return null;
        }
    };

    // ── Step 0 ──────────────────────────────────
    const renderEmployeeDetails = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Header Details" />

            <Grid size={{ xs: 12, md: 6 }}>
                <FormLabel sx={labelStyles}>Name of ULB *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter ULB Name" {...fp("ulb_name")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Month — Financial Year *</FormLabel>
                <TextField fullWidth size="small" placeholder="e.g. April 2025-26" {...fp("month_fy")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Approved By *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Approver Name" {...fp("approved_by")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Note Sheet No. *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Sheet No." {...fp("note_sheet_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <FormLabel sx={labelStyles}>Zone / Department *</FormLabel>
                <Autocomplete
                    options={Options.departmentOptions}
                    value={formik.values.department || ""}
                    onChange={(_, val) => formik.setFieldValue("department", val || "")}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            size="small"
                            placeholder="Select Department"
                            error={formik.touched.department && Boolean(formik.errors.department)}
                            helperText={formik.touched.department && formik.errors.department}
                            sx={MasterTextFieldStyles}
                        />
                    )}
                />
            </Grid>

            <SectionHeader title="Employee Details" />

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Name of Employee *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Employee Name" {...fp("employee_name")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Designation *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Designation" {...fp("designation")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>PAN No. *</FormLabel>
                <TextField fullWidth size="small" placeholder="ABCDE1234F" {...fp("pan_no")} sx={MasterTextFieldStyles} inputProps={{ style: { textTransform: "uppercase" } }} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Account No. *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Account No." {...fp("account_no")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Ledger A/C No. *</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Ledger A/C No." {...fp("ledger_ac_no")} sx={MasterTextFieldStyles} />
            </Grid>

            <SectionHeader title="Advance Details" />

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Advance Requested (Rs.) *</FormLabel>
                <TextField fullWidth type="number" size="small" placeholder="Enter Amount" {...fp("advance_requested")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Advance Sanctioned (Rs.) *</FormLabel>
                <TextField fullWidth type="number" size="small" placeholder="Enter Amount" {...fp("advance_sanctioned")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Date of Sanction *</FormLabel>
                <TextField fullWidth type="date" size="small" {...fp("sanction_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Advance Subsequently Disallowed</FormLabel>
                <TextField
                    select fullWidth size="small"
                    name="advance_subsequently_disallowed"
                    value={formik.values.advance_subsequently_disallowed}
                    onChange={formik.handleChange}
                    sx={MasterTextFieldStyles}
                >
                    <MenuItem value="No">No</MenuItem>
                    <MenuItem value="Yes">Yes</MenuItem>
                </TextField>
            </Grid>

            <SectionHeader title="Payment & Recovery Details" />

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Mode of Payment *</FormLabel>
                <TextField
                    select fullWidth size="small"
                    name="mode_of_payment"
                    value={formik.values.mode_of_payment}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.mode_of_payment && Boolean(formik.errors.mode_of_payment)}
                    helperText={formik.touched.mode_of_payment && formik.errors.mode_of_payment}
                    sx={MasterTextFieldStyles}
                >
                    <MenuItem value="">Select Mode</MenuItem>
                    <MenuItem value="Cash">Cash</MenuItem>
                    <MenuItem value="Bank Transfer">Bank Transfer</MenuItem>
                    <MenuItem value="Cheque">Cheque</MenuItem>
                </TextField>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Date of Payment *</FormLabel>
                <TextField fullWidth type="date" size="small" {...fp("payment_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>No. of Instalments for Recovery *</FormLabel>
                <TextField fullWidth type="number" size="small" placeholder="Enter Number" {...fp("no_of_instalments")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Amount of Instalment (Rs.) *</FormLabel>
                <TextField fullWidth type="number" size="small" placeholder="Enter Amount" {...fp("installment_amount")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Total O/S Advance Against Employee as on Date *</FormLabel>
                <TextField fullWidth type="number" size="small" placeholder="Enter Total" {...fp("total_os_advance")} sx={MasterTextFieldStyles} />
            </Grid>
        </Grid>
    );

    // ── Step 1 ──────────────────────────────────
    const renderOutstandingHistory = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Outstanding Advance History" />
            <Grid size={{ xs: 12 }}>
                <FieldArray name="outstanding_advances">
                    {({ push, remove }) => (
                        <>
                            <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: "12px" }}>
                                <Table size="small">
                                    <TableHead sx={{ backgroundColor: "#f1f5f9" }}>
                                        <TableRow>
                                            {["Date *", "Purpose *", "Total Advance *", "Repayment *", "O/S as on Date *", ""].map((h) => (
                                                <TableCell key={h} sx={{ fontWeight: 700, fontSize: "0.75rem", color: "#475569" }}>{h}</TableCell>
                                            ))}
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {formik.values.outstanding_advances.map((_, index) => {
                                            const t = (formik.touched.outstanding_advances as any)?.[index];
                                            const e = (formik.errors.outstanding_advances as any)?.[index];
                                            const gfp = (field: keyof OutstandingAdvance) => ({
                                                name: `outstanding_advances.${index}.${field}`,
                                                value: (formik.values.outstanding_advances[index] as any)[field],
                                                onChange: formik.handleChange,
                                                onBlur: formik.handleBlur,
                                                error: t?.[field] && Boolean(e?.[field]),
                                                helperText: t?.[field] && e?.[field],
                                            });
                                            return (
                                                <TableRow key={index}>
                                                    <TableCell sx={{ minWidth: 150 }}>
                                                        <TextField fullWidth type="date" size="small" {...gfp("date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
                                                    </TableCell>
                                                    <TableCell sx={{ minWidth: 160 }}>
                                                        <TextField fullWidth size="small" placeholder="Enter Purpose" {...gfp("purpose")} sx={MasterTextFieldStyles} />
                                                    </TableCell>
                                                    <TableCell sx={{ minWidth: 130 }}>
                                                        <TextField fullWidth type="number" size="small" placeholder="0.00" {...gfp("total_advance")} sx={MasterTextFieldStyles} />
                                                    </TableCell>
                                                    <TableCell sx={{ minWidth: 130 }}>
                                                        <TextField fullWidth type="number" size="small" placeholder="0.00" {...gfp("repayment")} sx={MasterTextFieldStyles} />
                                                    </TableCell>
                                                    <TableCell sx={{ minWidth: 130 }}>
                                                        <TextField fullWidth type="number" size="small" placeholder="0.00" {...gfp("os_amount")} sx={MasterTextFieldStyles} />
                                                    </TableCell>
                                                    <TableCell>
                                                        <IconButton
                                                            color="error"
                                                            size="small"
                                                            onClick={() => remove(index)}
                                                            disabled={formik.values.outstanding_advances.length === 1}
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
                            {typeof formik.errors.outstanding_advances === "string" && (
                                <Typography variant="caption" color="error" sx={{ mt: 0.5, display: "block" }}>
                                    {formik.errors.outstanding_advances}
                                </Typography>
                            )}
                            <Button
                                startIcon={<Add />}
                                size="small"
                                onClick={() => push({ date: "", purpose: "", total_advance: "", repayment: "", os_amount: "" })}
                                sx={{ mt: 1, borderRadius: "8px", textTransform: "none" }}
                            >
                                Add Row
                            </Button>
                        </>
                    )}
                </FieldArray>
            </Grid>
        </Grid>
    );

    // ── Step 2 ──────────────────────────────────
    const renderOfficialUse = () => (
        <Box>
            {renderChecklistTable("official_use_checklist", "Advance for Official Use")}
        </Box>
    );

    // ── Step 3 ──────────────────────────────────
    const renderPersonalUse = () => (
        <Box>
            {renderChecklistTable("gpf_cpf_checklist", "Advance against GPF / CPF")}
            <Divider sx={{ my: 4 }} />
            {renderChecklistTable("general_fund_checklist", "Advance against General Fund")}
        </Box>
    );

    // ── Step 4 ──────────────────────────────────
    const renderFinalVerification = () => (
        <Grid container spacing={2}>
            <SectionHeader title="Bill Tracking & Auditor Details" />

            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Date of Bill Received *</FormLabel>
                <TextField fullWidth type="date" size="small" {...fp("bill_received_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Bill Received From *</FormLabel>
                <TextField fullWidth size="small" placeholder="Name / Department" {...fp("bill_received_from")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Date of Bill Forwarded *</FormLabel>
                <TextField fullWidth type="date" size="small" {...fp("bill_forwarded_date")} InputLabelProps={{ shrink: true }} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Forwarded To *</FormLabel>
                <TextField fullWidth size="small" placeholder="Name / Department" {...fp("bill_forwarded_to")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Result *</FormLabel>
                <Autocomplete
                    options={Options.resultOptions}
                    value={formik.values.result || ""}
                    onChange={(_, val) => formik.setFieldValue("result", val || "")}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            size="small"
                            placeholder="Pass / Return / Reject"
                            error={formik.touched.result && Boolean(formik.errors.result)}
                            helperText={formik.touched.result && formik.errors.result}
                            sx={MasterTextFieldStyles}
                        />
                    )}
                />
            </Grid>
            <Grid size={{ xs: 12, md: 8 }}>
                <FormLabel sx={labelStyles}>Reason *</FormLabel>
                <TextField fullWidth size="small" multiline rows={2} placeholder="Enter Reason" {...fp("reason")} sx={MasterTextFieldStyles} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <FormLabel sx={labelStyles}>Auditor's Sign / Name</FormLabel>
                <TextField fullWidth size="small" placeholder="Enter Auditor Name / ID"
                    name="auditor_sign"
                    value={formik.values.auditor_sign}
                    onChange={formik.handleChange}
                    sx={MasterTextFieldStyles}
                />
            </Grid>
            <Grid size={{ xs: 12, md: 8 }}>
                <FormLabel sx={labelStyles}>Major Clause in Note Sheet *</FormLabel>
                <TextField fullWidth size="small" multiline rows={2} placeholder="Enter major clause details" {...fp("major_clause")} sx={MasterTextFieldStyles} />
            </Grid>
        </Grid>
    );

    // ── RENDER ───────────────────────────────────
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
                            sx={{ px: 3, borderRadius: "10px", textTransform: "none", fontWeight: 600, backgroundColor: "#4F46E5", "&:hover": { backgroundColor: "#4338CA" } }}
                        >
                            {formik.isSubmitting ? "Saving..." : "Save Checklist"}
                        </Button>
                    }
                />

                <Card sx={{ mx: 2, mb: 2, p: 2, borderRadius: "16px", overflow: "visible" }}>
                    <Stepper
                        activeStep={activeStep}
                        alternativeLabel
                        nonLinear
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

export default AdvanceChecklistForm;