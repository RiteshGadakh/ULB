import { useDispatch, useSelector } from "react-redux";
import { useFormik, FieldArray, FormikProvider } from "formik";
import * as Yup from "yup";
import React from "react";

import {
    TextField,
    Button,
    Stack,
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
} from "@mui/material";
import { Add, RemoveCircleOutline, Save } from "@mui/icons-material";

import { RootState } from "@redux/store";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { closeDialog } from "@redux/reducer/dialogSlice";
import { CreateUpdateOfficerMasterService } from "@utils/services/master.service";
import { MasterTextFieldStyles, labelStyles } from "@constant/commonFunction";
import GlobalDrawerContent from "@components/drawer/GlobalDrawerContent";

// ========== INTERFACES ==========
export interface PaymentDeduction {
    head: string;
    rate: number | string;
    amount: number | string;
    remark: string;
}

export interface PreviousComment {
    comment_of_previous_payment_id: number | string;
    response: string;
    remark: string;
}

export interface PaymentChecklistFormValues {
    name_of_ulb: string;
    month: string;
    financial_year: string;
    contractor_sheet_no: string;
    contractor_sheet_date: string;
    department: string;
    work_file_no: string;
    name_of_work: string;
    estimated_amount: number | string;
    technical_approval_no: string;
    technical_approval_date: string;
    technical_approval_rs: number | string;
    technical_approval_id: number | string;
    technical_approval_designation: string;
    technical_approval_remark: string;
    admin_approval_no: string;
    admin_approval_date: string;
    admin_approval_rs: number | string;
    admin_approval_id: number | string;
    admin_approval_designation: string;
    admin_approval_remark: string;
    tender_published_name: string;
    tender_published_date: string;
    newspaper_level: string;
    no_of_participants: number | string;
    contractor_name: string;
    contractor_class: string;
    pan_no: string;
    tin_no: string;
    reason_for_selection: string;
    committee_approval_no: string;
    committee_approval_date: string;
    committee_approval_rs: number | string;
    headed_by: number | string;
    emd_no: string;
    emd_date: string;
    emd_rs: number | string;
    agreement_no: string;
    agreement_date: string;
    agreement_rs: number | string;
    percentage_below: number | string;
    percentage_above: number | string;
    work_order_no: string;
    work_order_date: string;
    work_order_rs: number | string;
    performance_guarantee_amt: number | string;
    performance_guarantee_date: string;
    bank_name: string;
    fdr_no: string;
    date_of_commencement_amt: string;
    layout: string;
    completion_schedule: string;
    completion_actual: string;
    extended_date: string;
    penal_provision_agreement: string;
    mb_no: string;
    mb_page: number | string;
    budget_availability_no: string;
    budget_availability_date: string;
    budget_availability_rs: number | string;
    scheme_name: string;
    remaining_balance_in_scheme: number | string;
    previous_payment_details: string;
    bill_type: string;
    bill_no: string;
    bill_amount: number | string;
    gross_payment: number | string;
    deduction: number | string;
    net_payment: number | string;
    date_of_bill_received: string;
    date_of_bill_received_form: string;
    date_of_bill_forwarded: string;
    date_of_bill_forwarded_to: string;
    result: string;
    reason: string;
    auditor_sign: boolean;
    major_clause_note_sheet: string;
    created_by: number | string;
    estimated_amount_prepared_by: number | string;
    payment_deduction: PaymentDeduction[];
    previous_comment: PreviousComment[];
}

// ========== OPTIONS ==========
const Options = {
    departmentOptions: [
        "Engineering",
        "Administration",
        "Finance",
        "Health",
        "Sanitation",
    ],
    approvalAuthorityOptions: [
        "Financial Approval",
        "Technical Approval",
        "Accounts",
        "None",
    ],
    billTypeOptions: ["First Bill", "Running Bill", "Final Bill", "Advance Bill"],
    resultOptions: ["Approved", "Rejected", "Pending", "Under Review"],
};

// ========== SECTION HEADER COMPONENT ==========
const SectionHeader = ({ title }: { title: string }) => (
    <Grid size={{ xs: 12 }}>
        <Box sx={{ mb: 1, mt: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: "#1F2937", fontSize: "1rem" }}>
                {title}
            </Typography>
            <Divider sx={{ mt: 0.5, borderColor: "#E5E7EB" }} />
        </Box>
    </Grid>
);

// ========== MAIN COMPONENT ==========
const PaymentChecklistForm = () => {
    const dispatch = useDispatch();
    const dialogPayload = useSelector((state: RootState) => state.dialog.payload);
    const isUpdate = !!dialogPayload?.id;

    // ========== FORMIK SETUP ==========
    const formik = useFormik<PaymentChecklistFormValues>({
        enableReinitialize: true,
        initialValues: {
            name_of_ulb: dialogPayload?.name_of_ulb || "",
            month: dialogPayload?.month || "",
            financial_year: dialogPayload?.financial_year || "",
            contractor_sheet_no: dialogPayload?.contractor_sheet_no || "",
            contractor_sheet_date: dialogPayload?.contractor_sheet_date || "",
            department: dialogPayload?.department || "",
            work_file_no: dialogPayload?.work_file_no || "",
            name_of_work: dialogPayload?.name_of_work || "",
            estimated_amount: dialogPayload?.estimated_amount || "",
            technical_approval_no: dialogPayload?.technical_approval_no || "",
            technical_approval_date: dialogPayload?.technical_approval_date || "",
            technical_approval_rs: dialogPayload?.technical_approval_rs || "",
            technical_approval_id: dialogPayload?.technical_approval_id || "",
            technical_approval_designation: dialogPayload?.technical_approval_designation || "",
            technical_approval_remark: dialogPayload?.technical_approval_remark || "",
            admin_approval_no: dialogPayload?.admin_approval_no || "",
            admin_approval_date: dialogPayload?.admin_approval_date || "",
            admin_approval_rs: dialogPayload?.admin_approval_rs || "",
            admin_approval_id: dialogPayload?.admin_approval_id || "",
            admin_approval_designation: dialogPayload?.admin_approval_designation || "",
            admin_approval_remark: dialogPayload?.admin_approval_remark || "",
            tender_published_name: dialogPayload?.tender_published_name || "",
            tender_published_date: dialogPayload?.tender_published_date || "",
            newspaper_level: dialogPayload?.newspaper_level || "",
            no_of_participants: dialogPayload?.no_of_participants || "",
            contractor_name: dialogPayload?.contractor_name || "",
            contractor_class: dialogPayload?.contractor_class || "",
            pan_no: dialogPayload?.pan_no || "",
            tin_no: dialogPayload?.tin_no || "",
            reason_for_selection: dialogPayload?.reason_for_selection || "",
            committee_approval_no: dialogPayload?.committee_approval_no || "",
            committee_approval_date: dialogPayload?.committee_approval_date || "",
            committee_approval_rs: dialogPayload?.committee_approval_rs || "",
            headed_by: dialogPayload?.headed_by || "",
            emd_no: dialogPayload?.emd_no || "",
            emd_date: dialogPayload?.emd_date || "",
            emd_rs: dialogPayload?.emd_rs || "",
            agreement_no: dialogPayload?.agreement_no || "",
            agreement_date: dialogPayload?.agreement_date || "",
            agreement_rs: dialogPayload?.agreement_rs || "",
            percentage_below: dialogPayload?.percentage_below || "",
            percentage_above: dialogPayload?.percentage_above || "",
            work_order_no: dialogPayload?.work_order_no || "",
            work_order_date: dialogPayload?.work_order_date || "",
            work_order_rs: dialogPayload?.work_order_rs || "",
            performance_guarantee_amt: dialogPayload?.performance_guarantee_amt || "",
            performance_guarantee_date: dialogPayload?.performance_guarantee_date || "",
            bank_name: dialogPayload?.bank_name || "",
            fdr_no: dialogPayload?.fdr_no || "",
            date_of_commencement_amt: dialogPayload?.date_of_commencement_amt || "",
            layout: dialogPayload?.layout || "",
            completion_schedule: dialogPayload?.completion_schedule || "",
            completion_actual: dialogPayload?.completion_actual || "",
            extended_date: dialogPayload?.extended_date || "",
            penal_provision_agreement: dialogPayload?.penal_provision_agreement || "",
            mb_no: dialogPayload?.mb_no || "",
            mb_page: dialogPayload?.mb_page || "",
            budget_availability_no: dialogPayload?.budget_availability_no || "",
            budget_availability_date: dialogPayload?.budget_availability_date || "",
            budget_availability_rs: dialogPayload?.budget_availability_rs || "",
            scheme_name: dialogPayload?.scheme_name || "",
            remaining_balance_in_scheme: dialogPayload?.remaining_balance_in_scheme || "",
            previous_payment_details: dialogPayload?.previous_payment_details || "",
            bill_type: dialogPayload?.bill_type || "",
            bill_no: dialogPayload?.bill_no || "",
            bill_amount: dialogPayload?.bill_amount || "",
            gross_payment: dialogPayload?.gross_payment || "",
            deduction: dialogPayload?.deduction || "",
            net_payment: dialogPayload?.net_payment || "",
            date_of_bill_received: dialogPayload?.date_of_bill_received || "",
            date_of_bill_received_form: dialogPayload?.date_of_bill_received_form || "",
            date_of_bill_forwarded: dialogPayload?.date_of_bill_forwarded || "",
            date_of_bill_forwarded_to: dialogPayload?.date_of_bill_forwarded_to || "",
            result: dialogPayload?.result || "",
            reason: dialogPayload?.reason || "",
            auditor_sign: dialogPayload?.auditor_sign || false,
            major_clause_note_sheet: dialogPayload?.major_clause_note_sheet || "",
            created_by: dialogPayload?.created_by || "",
            estimated_amount_prepared_by: dialogPayload?.estimated_amount_prepared_by || "",
            payment_deduction: dialogPayload?.payment_deduction || [
                { head: "", rate: "", amount: "", remark: "" },
            ],
            previous_comment: dialogPayload?.previous_comment || [
                { comment_of_previous_payment_id: "", response: "", remark: "" },
            ],
        },
        validationSchema: Yup.object({
            name_of_ulb: Yup.string().required("Required"),
            month: Yup.string().required("Required"),
            financial_year: Yup.string().required("Required"),
            contractor_sheet_no: Yup.string().required("Required"),
            contractor_sheet_date: Yup.string().required("Required"),
            department: Yup.string().required("Required"),
            work_file_no: Yup.string().required("Required"),
            name_of_work: Yup.string().required("Required"),
            estimated_amount: Yup.number().typeError("Must be a number").required("Required"),
            technical_approval_no: Yup.string().required("Required"),
            technical_approval_date: Yup.string().required("Required"),
            technical_approval_rs: Yup.number().typeError("Must be a number").required("Required"),
            technical_approval_id: Yup.number().typeError("Must be a number").required("Required"),
            technical_approval_designation: Yup.string().required("Required"),
            technical_approval_remark: Yup.string().required("Required"),
            admin_approval_no: Yup.string().required("Required"),
            admin_approval_date: Yup.string().required("Required"),
            admin_approval_rs: Yup.number().typeError("Must be a number").required("Required"),
            admin_approval_id: Yup.number().typeError("Must be a number").required("Required"),
            admin_approval_designation: Yup.string().required("Required"),
            admin_approval_remark: Yup.string().required("Required"),
            tender_published_name: Yup.string().required("Required"),
            tender_published_date: Yup.string().required("Required"),
            newspaper_level: Yup.string().required("Required"),
            no_of_participants: Yup.number().typeError("Must be a number").required("Required"),
            contractor_name: Yup.string().required("Required"),
            contractor_class: Yup.string().required("Required"),
            pan_no: Yup.string()
                .matches(/^[A-Z]{5}[0-9]{4}[A-Z]$/, "Invalid PAN format (e.g. ABCDE1234F)")
                .required("PAN is required"),
            tin_no: Yup.string().required("Required"),
            reason_for_selection: Yup.string().required("Required"),
            committee_approval_no: Yup.string().required("Required"),
            committee_approval_date: Yup.string().required("Required"),
            committee_approval_rs: Yup.number().typeError("Must be a number").required("Required"),
            headed_by: Yup.number().typeError("Must be a number").required("Required"),
            emd_no: Yup.string().required("Required"),
            emd_date: Yup.string().required("Required"),
            emd_rs: Yup.number().typeError("Must be a number").required("Required"),
            agreement_no: Yup.string().required("Required"),
            agreement_date: Yup.string().required("Required"),
            agreement_rs: Yup.number().typeError("Must be a number").required("Required"),
            percentage_below: Yup.number().typeError("Must be a number").required("Required"),
            percentage_above: Yup.number().typeError("Must be a number").required("Required"),
            work_order_no: Yup.string().required("Required"),
            work_order_date: Yup.string().required("Required"),
            work_order_rs: Yup.number().typeError("Must be a number").required("Required"),
            performance_guarantee_amt: Yup.number().typeError("Must be a number").required("Required"),
            performance_guarantee_date: Yup.string().required("Required"),
            bank_name: Yup.string().required("Required"),
            fdr_no: Yup.string().required("Required"),
            date_of_commencement_amt: Yup.string().required("Required"),
            layout: Yup.string().required("Required"),
            completion_schedule: Yup.string().required("Required"),
            completion_actual: Yup.string().required("Required"),
            extended_date: Yup.string().required("Required"),
            penal_provision_agreement: Yup.string().required("Required"),
            mb_no: Yup.string().required("Required"),
            mb_page: Yup.number().typeError("Must be a number").required("Required"),
            budget_availability_no: Yup.string().required("Required"),
            budget_availability_date: Yup.string().required("Required"),
            budget_availability_rs: Yup.number().typeError("Must be a number").required("Required"),
            scheme_name: Yup.string().required("Required"),
            remaining_balance_in_scheme: Yup.number().typeError("Must be a number").required("Required"),
            previous_payment_details: Yup.string().required("Required"),
            bill_type: Yup.string().required("Required"),
            bill_no: Yup.string().required("Required"),
            bill_amount: Yup.number().typeError("Must be a number").required("Required"),
            gross_payment: Yup.number().typeError("Must be a number").required("Required"),
            deduction: Yup.number().typeError("Must be a number").required("Required"),
            net_payment: Yup.number().typeError("Must be a number").required("Required"),
            date_of_bill_received: Yup.string().required("Required"),
            date_of_bill_received_form: Yup.string().required("Required"),
            date_of_bill_forwarded: Yup.string().required("Required"),
            date_of_bill_forwarded_to: Yup.string().required("Required"),
            result: Yup.string().required("Required"),
            reason: Yup.string().required("Required"),
            auditor_sign: Yup.boolean().required("Required"),
            major_clause_note_sheet: Yup.string().required("Required"),
            created_by: Yup.number().typeError("Must be a number").required("Required"),
            estimated_amount_prepared_by: Yup.number().typeError("Must be a number").required("Required"),
            payment_deduction: Yup.array().of(
                Yup.object({
                    head: Yup.string().required("Required"),
                    rate: Yup.number().typeError("Must be a number").required("Required"),
                    amount: Yup.number().typeError("Must be a number").required("Required"),
                    remark: Yup.string().required("Required"),
                })
            ),
            previous_comment: Yup.array().of(
                Yup.object({
                    comment_of_previous_payment_id: Yup.string()
                        .matches(/^\d+$/, "Must be a number")
                        .required("Required"),
                    response: Yup.string().required("Required"),
                    remark: Yup.string().required("Required"),
                })
            ),
        }),
        onSubmit: async (values) => {
            const formdata = new FormData();

            // Basic Details
            formdata.append("name_of_ulb", values.name_of_ulb);
            formdata.append("month", values.month);
            formdata.append("financial_year", values.financial_year);
            formdata.append("contractor_sheet_no", values.contractor_sheet_no);
            formdata.append("contractor_sheet_date", values.contractor_sheet_date);
            formdata.append("department", String(values.department));

            // Work Details
            formdata.append("work_file_no", values.work_file_no);
            formdata.append("name_of_work", values.name_of_work);
            formdata.append("estimated_amount", String(values.estimated_amount));

            // Technical Approval
            formdata.append("technical_approval_no", values.technical_approval_no);
            formdata.append("technical_approval_date", values.technical_approval_date);
            formdata.append("technical_approval_rs", String(values.technical_approval_rs));
            formdata.append("technical_approval_id", String(values.technical_approval_id));
            formdata.append("technical_approval_designation", values.technical_approval_designation);
            formdata.append("technical_approval_remark", values.technical_approval_remark);

            // Admin Approval
            formdata.append("admin_approval_no", values.admin_approval_no);
            formdata.append("admin_approval_date", values.admin_approval_date);
            formdata.append("admin_approval_rs", String(values.admin_approval_rs));
            formdata.append("admin_approval_id", String(values.admin_approval_id));
            formdata.append("admin_approval_designation", values.admin_approval_designation);
            formdata.append("admin_approval_remark", values.admin_approval_remark);

            // Tender
            formdata.append("tender_published_name", values.tender_published_name);
            formdata.append("tender_published_date", values.tender_published_date);
            formdata.append("newspaper_level", values.newspaper_level);
            formdata.append("no_of_participants", String(values.no_of_participants));

            // Contractor
            formdata.append("contractor_name", values.contractor_name);
            formdata.append("contractor_class", values.contractor_class);
            formdata.append("pan_no", values.pan_no);
            formdata.append("tin_no", values.tin_no);
            formdata.append("reason_for_selection", values.reason_for_selection);

            // Committee
            formdata.append("committee_approval_no", values.committee_approval_no);
            formdata.append("committee_approval_date", values.committee_approval_date);
            formdata.append("committee_approval_rs", String(values.committee_approval_rs));
            formdata.append("headed_by", String(values.headed_by));

            // EMD
            formdata.append("emd_no", values.emd_no);
            formdata.append("emd_date", values.emd_date);
            formdata.append("emd_rs", String(values.emd_rs));

            // Agreement
            formdata.append("agreement_no", values.agreement_no);
            formdata.append("agreement_date", values.agreement_date);
            formdata.append("agreement_rs", String(values.agreement_rs));

            // Percentage
            formdata.append("percentage_below", String(values.percentage_below));
            formdata.append("percentage_above", String(values.percentage_above));

            // Work Order
            formdata.append("work_order_no", values.work_order_no);
            formdata.append("work_order_date", values.work_order_date);
            formdata.append("work_order_rs", String(values.work_order_rs));

            // Performance
            formdata.append("performance_guarantee_amt", String(values.performance_guarantee_amt));
            formdata.append("performance_guarantee_date", values.performance_guarantee_date);

            // Bank
            formdata.append("bank_name", values.bank_name);
            formdata.append("fdr_no", values.fdr_no);

            // Work Progress
            formdata.append("date_of_commencement_amt", values.date_of_commencement_amt);
            formdata.append("layout", values.layout);
            formdata.append("completion_schedule", values.completion_schedule);
            formdata.append("completion_actual", values.completion_actual);
            formdata.append("extended_date", values.extended_date);
            formdata.append("penal_provision_agreement", values.penal_provision_agreement);

            // MB & Budget
            formdata.append("mb_no", values.mb_no);
            formdata.append("mb_page", String(values.mb_page));
            formdata.append("budget_availability_no", values.budget_availability_no);
            formdata.append("budget_availability_date", values.budget_availability_date);
            formdata.append("budget_availability_rs", String(values.budget_availability_rs));
            formdata.append("scheme_name", values.scheme_name);
            formdata.append("remaining_balance_in_scheme", String(values.remaining_balance_in_scheme));

            // Billing
            formdata.append("previous_payment_details", values.previous_payment_details);
            formdata.append("bill_type", values.bill_type);
            formdata.append("bill_no", values.bill_no);
            formdata.append("bill_amount", String(values.bill_amount));
            formdata.append("gross_payment", String(values.gross_payment));
            formdata.append("deduction", String(values.deduction));
            formdata.append("net_payment", String(values.net_payment));

            // Bill Tracking
            formdata.append("date_of_bill_received", values.date_of_bill_received);
            formdata.append("date_of_bill_received_form", values.date_of_bill_received_form);
            formdata.append("date_of_bill_forwarded", values.date_of_bill_forwarded);
            formdata.append("date_of_bill_forwarded_to", values.date_of_bill_forwarded_to);

            // Result
            formdata.append("result", values.result);
            formdata.append("reason", values.reason);

            // Auditor & Misc
            formdata.append("auditor_sign", values.auditor_sign ? "true" : "false");
            formdata.append("major_clause_note_sheet", values.major_clause_note_sheet);
            formdata.append("created_by", String(values.created_by));
            formdata.append("estimated_amount_prepared_by", String(values.estimated_amount_prepared_by));

            // Payment Deduction Array
            values.payment_deduction.forEach((item, index) => {
                formdata.append(`payment_deduction[${index}][head]`, item.head);
                formdata.append(`payment_deduction[${index}][rate]`, String(item.rate));
                formdata.append(`payment_deduction[${index}][amount]`, String(item.amount));
                formdata.append(`payment_deduction[${index}][remark]`, item.remark);
            });

            // Previous Comment Array
            values.previous_comment.forEach((item, index) => {
                formdata.append(
                    `previous_comment[${index}][comment_of_previous_payment_id]`,
                    String(item.comment_of_previous_payment_id)
                );
                formdata.append(`previous_comment[${index}][response]`, item.response);
                formdata.append(`previous_comment[${index}][remark]`, item.remark);
            });

            const { code, message } = await CreateUpdateOfficerMasterService(formdata, isUpdate);

            if (code === 200) {
                dispatch(
                    showSnackbar({
                        type: "success",
                        message: message || (isUpdate ? "Updated successfully" : "Saved successfully"),
                    })
                );
                dispatch(setModuleRefresh({ moduleName: "OfficerRefresh", refresh: true }));
                dispatch(closeDialog());
            } else {
                dispatch(
                    showSnackbar({
                        type: "error",
                        message: message || "Failed to save. Please try again.",
                    })
                );
            }
        },
    });

    return (
        <FormikProvider value={formik}>
            <GlobalDrawerContent
                drawerBody={
                    <form onSubmit={formik.handleSubmit}>
                        <Stack spacing={2} sx={{ p: 1 }}>
                            <Grid container spacing={2}>
                                {/* ========== BASIC DETAILS ========== */}
                                <SectionHeader title="Basic Details" />

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>ULB Name *</FormLabel>
                                    <TextField
                                        placeholder="Enter ULB Name"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("name_of_ulb")}
                                        error={formik.touched.name_of_ulb && Boolean(formik.errors.name_of_ulb)}
                                        helperText={formik.touched.name_of_ulb && (formik.errors.name_of_ulb as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 2.5 }}>
                                    <FormLabel sx={labelStyles}>Department *</FormLabel>
                                    <Autocomplete
                                        options={Options.departmentOptions}
                                        value={formik.values.department || ""}
                                        onChange={(_, newValue) => formik.setFieldValue("department", newValue || "")}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                placeholder="Select Department"
                                                size="small"
                                                error={formik.touched.department && Boolean(formik.errors.department)}
                                                helperText={formik.touched.department && (formik.errors.department as string)}
                                                sx={MasterTextFieldStyles}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 2 }}>
                                    <FormLabel sx={labelStyles}>Month *</FormLabel>
                                    <TextField
                                        placeholder="e.g., January"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("month")}
                                        error={formik.touched.month && Boolean(formik.errors.month)}
                                        helperText={formik.touched.month && (formik.errors.month as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 2 }}>
                                    <FormLabel sx={labelStyles}>Financial Year *</FormLabel>
                                    <TextField
                                        placeholder="2025-26"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("financial_year")}
                                        error={formik.touched.financial_year && Boolean(formik.errors.financial_year)}
                                        helperText={formik.touched.financial_year && (formik.errors.financial_year as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 2.5 }}>
                                    <FormLabel sx={labelStyles}>Contractor Sheet No *</FormLabel>
                                    <TextField
                                        placeholder="CS-123"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("contractor_sheet_no")}
                                        error={formik.touched.contractor_sheet_no && Boolean(formik.errors.contractor_sheet_no)}
                                        helperText={formik.touched.contractor_sheet_no && (formik.errors.contractor_sheet_no as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 2.5 }}>
                                    <FormLabel sx={labelStyles}>Sheet Date *</FormLabel>
                                    <TextField
                                        type="date"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("contractor_sheet_date")}
                                        error={formik.touched.contractor_sheet_date && Boolean(formik.errors.contractor_sheet_date)}
                                        helperText={formik.touched.contractor_sheet_date && (formik.errors.contractor_sheet_date as string)}
                                        sx={MasterTextFieldStyles}
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>

                                {/* ========== WORK DETAILS ========== */}
                                <SectionHeader title="Work Details" />

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Work File No *</FormLabel>
                                    <TextField
                                        placeholder="Enter File No"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("work_file_no")}
                                        error={formik.touched.work_file_no && Boolean(formik.errors.work_file_no)}
                                        helperText={formik.touched.work_file_no && (formik.errors.work_file_no as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>Work Name *</FormLabel>
                                    <TextField
                                        placeholder="Enter Work Name"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("name_of_work")}
                                        error={formik.touched.name_of_work && Boolean(formik.errors.name_of_work)}
                                        helperText={formik.touched.name_of_work && (formik.errors.name_of_work as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Estimated Amount (₹) *</FormLabel>
                                    <TextField
                                        placeholder="Enter Amount"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("estimated_amount")}
                                        error={formik.touched.estimated_amount && Boolean(formik.errors.estimated_amount)}
                                        helperText={formik.touched.estimated_amount && (formik.errors.estimated_amount as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Prepared By (User ID) *</FormLabel>
                                    <TextField
                                        placeholder="Enter User ID"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("estimated_amount_prepared_by")}
                                        error={formik.touched.estimated_amount_prepared_by && Boolean(formik.errors.estimated_amount_prepared_by)}
                                        helperText={formik.touched.estimated_amount_prepared_by && (formik.errors.estimated_amount_prepared_by as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                {/* ========== TECHNICAL APPROVAL ========== */}
                                <SectionHeader title="Technical Approval" />

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Approval No *</FormLabel>
                                    <TextField
                                        placeholder="Enter Approval No"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("technical_approval_no")}
                                        error={formik.touched.technical_approval_no && Boolean(formik.errors.technical_approval_no)}
                                        helperText={formik.touched.technical_approval_no && (formik.errors.technical_approval_no as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 2.5 }}>
                                    <FormLabel sx={labelStyles}>Date *</FormLabel>
                                    <TextField
                                        type="date"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("technical_approval_date")}
                                        error={formik.touched.technical_approval_date && Boolean(formik.errors.technical_approval_date)}
                                        helperText={formik.touched.technical_approval_date && (formik.errors.technical_approval_date as string)}
                                        sx={MasterTextFieldStyles}
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 2.5 }}>
                                    <FormLabel sx={labelStyles}>Amount (₹) *</FormLabel>
                                    <TextField
                                        placeholder="Enter Amount"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("technical_approval_rs")}
                                        error={formik.touched.technical_approval_rs && Boolean(formik.errors.technical_approval_rs)}
                                        helperText={formik.touched.technical_approval_rs && (formik.errors.technical_approval_rs as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 2 }}>
                                    <FormLabel sx={labelStyles}>ID *</FormLabel>
                                    <TextField
                                        placeholder="Enter ID"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("technical_approval_id")}
                                        error={formik.touched.technical_approval_id && Boolean(formik.errors.technical_approval_id)}
                                        helperText={formik.touched.technical_approval_id && (formik.errors.technical_approval_id as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Designation *</FormLabel>
                                    <TextField
                                        placeholder="Enter Designation"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("technical_approval_designation")}
                                        error={formik.touched.technical_approval_designation && Boolean(formik.errors.technical_approval_designation)}
                                        helperText={formik.touched.technical_approval_designation && (formik.errors.technical_approval_designation as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 9 }}>
                                    <FormLabel sx={labelStyles}>Remark *</FormLabel>
                                    <TextField
                                        placeholder="Enter Remark"
                                        fullWidth
                                        size="small"
                                        multiline
                                        rows={2}
                                        {...formik.getFieldProps("technical_approval_remark")}
                                        error={formik.touched.technical_approval_remark && Boolean(formik.errors.technical_approval_remark)}
                                        helperText={formik.touched.technical_approval_remark && (formik.errors.technical_approval_remark as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                {/* ========== ADMIN APPROVAL ========== */}
                                <SectionHeader title="Admin Approval" />

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Approval No *</FormLabel>
                                    <TextField
                                        placeholder="Enter Approval No"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("admin_approval_no")}
                                        error={formik.touched.admin_approval_no && Boolean(formik.errors.admin_approval_no)}
                                        helperText={formik.touched.admin_approval_no && (formik.errors.admin_approval_no as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 2.5 }}>
                                    <FormLabel sx={labelStyles}>Date *</FormLabel>
                                    <TextField
                                        type="date"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("admin_approval_date")}
                                        error={formik.touched.admin_approval_date && Boolean(formik.errors.admin_approval_date)}
                                        helperText={formik.touched.admin_approval_date && (formik.errors.admin_approval_date as string)}
                                        sx={MasterTextFieldStyles}
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 2.5 }}>
                                    <FormLabel sx={labelStyles}>Amount (₹) *</FormLabel>
                                    <TextField
                                        placeholder="Enter Amount"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("admin_approval_rs")}
                                        error={formik.touched.admin_approval_rs && Boolean(formik.errors.admin_approval_rs)}
                                        helperText={formik.touched.admin_approval_rs && (formik.errors.admin_approval_rs as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 2 }}>
                                    <FormLabel sx={labelStyles}>ID *</FormLabel>
                                    <TextField
                                        placeholder="Enter ID"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("admin_approval_id")}
                                        error={formik.touched.admin_approval_id && Boolean(formik.errors.admin_approval_id)}
                                        helperText={formik.touched.admin_approval_id && (formik.errors.admin_approval_id as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 2 }}>
                                    <FormLabel sx={labelStyles}>Designation *</FormLabel>
                                    <TextField
                                        placeholder="Enter Designation"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("admin_approval_designation")}
                                        error={formik.touched.admin_approval_designation && Boolean(formik.errors.admin_approval_designation)}
                                        helperText={formik.touched.admin_approval_designation && (formik.errors.admin_approval_designation as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12 }}>
                                    <FormLabel sx={labelStyles}>Remark *</FormLabel>
                                    <TextField
                                        placeholder="Enter Remark"
                                        fullWidth
                                        size="small"
                                        multiline
                                        rows={2}
                                        {...formik.getFieldProps("admin_approval_remark")}
                                        error={formik.touched.admin_approval_remark && Boolean(formik.errors.admin_approval_remark)}
                                        helperText={formik.touched.admin_approval_remark && (formik.errors.admin_approval_remark as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                {/* ========== TENDER DETAILS ========== */}
                                <SectionHeader title="Tender Details" />

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Tender Published Name *</FormLabel>
                                    <TextField
                                        placeholder="Enter Tender Name"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("tender_published_name")}
                                        error={formik.touched.tender_published_name && Boolean(formik.errors.tender_published_name)}
                                        helperText={formik.touched.tender_published_name && (formik.errors.tender_published_name as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Published Date *</FormLabel>
                                    <TextField
                                        type="date"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("tender_published_date")}
                                        error={formik.touched.tender_published_date && Boolean(formik.errors.tender_published_date)}
                                        helperText={formik.touched.tender_published_date && (formik.errors.tender_published_date as string)}
                                        sx={MasterTextFieldStyles}
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Newspaper Level *</FormLabel>
                                    <TextField
                                        placeholder="e.g., State / National"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("newspaper_level")}
                                        error={formik.touched.newspaper_level && Boolean(formik.errors.newspaper_level)}
                                        helperText={formik.touched.newspaper_level && (formik.errors.newspaper_level as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 2 }}>
                                    <FormLabel sx={labelStyles}>No. of Participants *</FormLabel>
                                    <TextField
                                        placeholder="Enter Number"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("no_of_participants")}
                                        error={formik.touched.no_of_participants && Boolean(formik.errors.no_of_participants)}
                                        helperText={formik.touched.no_of_participants && (formik.errors.no_of_participants as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                {/* ========== CONTRACTOR DETAILS ========== */}
                                <SectionHeader title="Contractor Details" />

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Contractor Name *</FormLabel>
                                    <TextField
                                        placeholder="Enter Contractor Name"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("contractor_name")}
                                        error={formik.touched.contractor_name && Boolean(formik.errors.contractor_name)}
                                        helperText={formik.touched.contractor_name && (formik.errors.contractor_name as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 2 }}>
                                    <FormLabel sx={labelStyles}>Class *</FormLabel>
                                    <TextField
                                        placeholder="Enter Class"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("contractor_class")}
                                        error={formik.touched.contractor_class && Boolean(formik.errors.contractor_class)}
                                        helperText={formik.touched.contractor_class && (formik.errors.contractor_class as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>PAN No *</FormLabel>
                                    <TextField
                                        placeholder="ABCDE1234F"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("pan_no")}
                                        error={formik.touched.pan_no && Boolean(formik.errors.pan_no)}
                                        helperText={formik.touched.pan_no && (formik.errors.pan_no as string)}
                                        sx={MasterTextFieldStyles}
                                        inputProps={{ style: { textTransform: "uppercase" } }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>TIN No *</FormLabel>
                                    <TextField
                                        placeholder="Enter TIN No"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("tin_no")}
                                        error={formik.touched.tin_no && Boolean(formik.errors.tin_no)}
                                        helperText={formik.touched.tin_no && (formik.errors.tin_no as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12 }}>
                                    <FormLabel sx={labelStyles}>Reason for Selection *</FormLabel>
                                    <TextField
                                        placeholder="Enter Reason"
                                        fullWidth
                                        size="small"
                                        multiline
                                        rows={2}
                                        {...formik.getFieldProps("reason_for_selection")}
                                        error={formik.touched.reason_for_selection && Boolean(formik.errors.reason_for_selection)}
                                        helperText={formik.touched.reason_for_selection && (formik.errors.reason_for_selection as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                {/* ========== COMMITTEE APPROVAL ========== */}
                                <SectionHeader title="Committee Approval" />

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Approval No *</FormLabel>
                                    <TextField
                                        placeholder="Enter Approval No"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("committee_approval_no")}
                                        error={formik.touched.committee_approval_no && Boolean(formik.errors.committee_approval_no)}
                                        helperText={formik.touched.committee_approval_no && (formik.errors.committee_approval_no as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Date *</FormLabel>
                                    <TextField
                                        type="date"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("committee_approval_date")}
                                        error={formik.touched.committee_approval_date && Boolean(formik.errors.committee_approval_date)}
                                        helperText={formik.touched.committee_approval_date && (formik.errors.committee_approval_date as string)}
                                        sx={MasterTextFieldStyles}
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Amount (₹) *</FormLabel>
                                    <TextField
                                        placeholder="Enter Amount"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("committee_approval_rs")}
                                        error={formik.touched.committee_approval_rs && Boolean(formik.errors.committee_approval_rs)}
                                        helperText={formik.touched.committee_approval_rs && (formik.errors.committee_approval_rs as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Headed By (ID) *</FormLabel>
                                    <TextField
                                        placeholder="Enter User ID"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("headed_by")}
                                        error={formik.touched.headed_by && Boolean(formik.errors.headed_by)}
                                        helperText={formik.touched.headed_by && (formik.errors.headed_by as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                {/* ========== EMD ========== */}
                                <SectionHeader title="EMD (Earnest Money Deposit)" />

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>EMD No *</FormLabel>
                                    <TextField
                                        placeholder="Enter EMD No"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("emd_no")}
                                        error={formik.touched.emd_no && Boolean(formik.errors.emd_no)}
                                        helperText={formik.touched.emd_no && (formik.errors.emd_no as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Date *</FormLabel>
                                    <TextField
                                        type="date"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("emd_date")}
                                        error={formik.touched.emd_date && Boolean(formik.errors.emd_date)}
                                        helperText={formik.touched.emd_date && (formik.errors.emd_date as string)}
                                        sx={MasterTextFieldStyles}
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Amount (₹) *</FormLabel>
                                    <TextField
                                        placeholder="Enter Amount"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("emd_rs")}
                                        error={formik.touched.emd_rs && Boolean(formik.errors.emd_rs)}
                                        helperText={formik.touched.emd_rs && (formik.errors.emd_rs as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                {/* ========== AGREEMENT ========== */}
                                <SectionHeader title="Agreement" />

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Agreement No *</FormLabel>
                                    <TextField
                                        placeholder="Enter Agreement No"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("agreement_no")}
                                        error={formik.touched.agreement_no && Boolean(formik.errors.agreement_no)}
                                        helperText={formik.touched.agreement_no && (formik.errors.agreement_no as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Date *</FormLabel>
                                    <TextField
                                        type="date"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("agreement_date")}
                                        error={formik.touched.agreement_date && Boolean(formik.errors.agreement_date)}
                                        helperText={formik.touched.agreement_date && (formik.errors.agreement_date as string)}
                                        sx={MasterTextFieldStyles}
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Amount (₹) *</FormLabel>
                                    <TextField
                                        placeholder="Enter Amount"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("agreement_rs")}
                                        error={formik.touched.agreement_rs && Boolean(formik.errors.agreement_rs)}
                                        helperText={formik.touched.agreement_rs && (formik.errors.agreement_rs as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>Percentage Below *</FormLabel>
                                    <TextField
                                        placeholder="Enter Percentage"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("percentage_below")}
                                        error={formik.touched.percentage_below && Boolean(formik.errors.percentage_below)}
                                        helperText={formik.touched.percentage_below && (formik.errors.percentage_below as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>Percentage Above *</FormLabel>
                                    <TextField
                                        placeholder="Enter Percentage"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("percentage_above")}
                                        error={formik.touched.percentage_above && Boolean(formik.errors.percentage_above)}
                                        helperText={formik.touched.percentage_above && (formik.errors.percentage_above as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                {/* ========== WORK ORDER ========== */}
                                <SectionHeader title="Work Order" />

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Work Order No *</FormLabel>
                                    <TextField
                                        placeholder="Enter Work Order No"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("work_order_no")}
                                        error={formik.touched.work_order_no && Boolean(formik.errors.work_order_no)}
                                        helperText={formik.touched.work_order_no && (formik.errors.work_order_no as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Date *</FormLabel>
                                    <TextField
                                        type="date"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("work_order_date")}
                                        error={formik.touched.work_order_date && Boolean(formik.errors.work_order_date)}
                                        helperText={formik.touched.work_order_date && (formik.errors.work_order_date as string)}
                                        sx={MasterTextFieldStyles}
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Amount (₹) *</FormLabel>
                                    <TextField
                                        placeholder="Enter Amount"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("work_order_rs")}
                                        error={formik.touched.work_order_rs && Boolean(formik.errors.work_order_rs)}
                                        helperText={formik.touched.work_order_rs && (formik.errors.work_order_rs as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                {/* ========== PERFORMANCE GUARANTEE ========== */}
                                <SectionHeader title="Performance Guarantee" />

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>Amount (₹) *</FormLabel>
                                    <TextField
                                        placeholder="Enter Amount"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("performance_guarantee_amt")}
                                        error={formik.touched.performance_guarantee_amt && Boolean(formik.errors.performance_guarantee_amt)}
                                        helperText={formik.touched.performance_guarantee_amt && (formik.errors.performance_guarantee_amt as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>Date *</FormLabel>
                                    <TextField
                                        type="date"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("performance_guarantee_date")}
                                        error={formik.touched.performance_guarantee_date && Boolean(formik.errors.performance_guarantee_date)}
                                        helperText={formik.touched.performance_guarantee_date && (formik.errors.performance_guarantee_date as string)}
                                        sx={MasterTextFieldStyles}
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>

                                {/* ========== BANK DETAILS ========== */}
                                <SectionHeader title="Bank Details" />

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>Bank Name *</FormLabel>
                                    <TextField
                                        placeholder="Enter Bank Name"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("bank_name")}
                                        error={formik.touched.bank_name && Boolean(formik.errors.bank_name)}
                                        helperText={formik.touched.bank_name && (formik.errors.bank_name as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>FDR No *</FormLabel>
                                    <TextField
                                        placeholder="Enter FDR No"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("fdr_no")}
                                        error={formik.touched.fdr_no && Boolean(formik.errors.fdr_no)}
                                        helperText={formik.touched.fdr_no && (formik.errors.fdr_no as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                {/* ========== WORK PROGRESS ========== */}
                                <SectionHeader title="Work Progress & Completion" />

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>Date of Commencement *</FormLabel>
                                    <TextField
                                        type="date"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("date_of_commencement_amt")}
                                        error={formik.touched.date_of_commencement_amt && Boolean(formik.errors.date_of_commencement_amt)}
                                        helperText={formik.touched.date_of_commencement_amt && (formik.errors.date_of_commencement_amt as string)}
                                        sx={MasterTextFieldStyles}
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>Layout *</FormLabel>
                                    <TextField
                                        placeholder="Enter Layout"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("layout")}
                                        error={formik.touched.layout && Boolean(formik.errors.layout)}
                                        helperText={formik.touched.layout && (formik.errors.layout as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Completion Schedule *</FormLabel>
                                    <TextField
                                        type="date"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("completion_schedule")}
                                        error={formik.touched.completion_schedule && Boolean(formik.errors.completion_schedule)}
                                        helperText={formik.touched.completion_schedule && (formik.errors.completion_schedule as string)}
                                        sx={MasterTextFieldStyles}
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Completion Actual *</FormLabel>
                                    <TextField
                                        type="date"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("completion_actual")}
                                        error={formik.touched.completion_actual && Boolean(formik.errors.completion_actual)}
                                        helperText={formik.touched.completion_actual && (formik.errors.completion_actual as string)}
                                        sx={MasterTextFieldStyles}
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Extended Date *</FormLabel>
                                    <TextField
                                        type="date"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("extended_date")}
                                        error={formik.touched.extended_date && Boolean(formik.errors.extended_date)}
                                        helperText={formik.touched.extended_date && (formik.errors.extended_date as string)}
                                        sx={MasterTextFieldStyles}
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12 }}>
                                    <FormLabel sx={labelStyles}>Penal Provision Agreement *</FormLabel>
                                    <TextField
                                        placeholder="Enter Penal Provision"
                                        fullWidth
                                        size="small"
                                        multiline
                                        rows={2}
                                        {...formik.getFieldProps("penal_provision_agreement")}
                                        error={formik.touched.penal_provision_agreement && Boolean(formik.errors.penal_provision_agreement)}
                                        helperText={formik.touched.penal_provision_agreement && (formik.errors.penal_provision_agreement as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                {/* ========== MB & BUDGET ========== */}
                                <SectionHeader title="MB & Budget Availability" />

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>MB No *</FormLabel>
                                    <TextField
                                        placeholder="Enter MB No"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("mb_no")}
                                        error={formik.touched.mb_no && Boolean(formik.errors.mb_no)}
                                        helperText={formik.touched.mb_no && (formik.errors.mb_no as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>MB Page *</FormLabel>
                                    <TextField
                                        placeholder="Enter Page No"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("mb_page")}
                                        error={formik.touched.mb_page && Boolean(formik.errors.mb_page)}
                                        helperText={formik.touched.mb_page && (formik.errors.mb_page as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Budget No *</FormLabel>
                                    <TextField
                                        placeholder="Enter Budget No"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("budget_availability_no")}
                                        error={formik.touched.budget_availability_no && Boolean(formik.errors.budget_availability_no)}
                                        helperText={formik.touched.budget_availability_no && (formik.errors.budget_availability_no as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Budget Date *</FormLabel>
                                    <TextField
                                        type="date"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("budget_availability_date")}
                                        error={formik.touched.budget_availability_date && Boolean(formik.errors.budget_availability_date)}
                                        helperText={formik.touched.budget_availability_date && (formik.errors.budget_availability_date as string)}
                                        sx={MasterTextFieldStyles}
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Budget Amount (₹) *</FormLabel>
                                    <TextField
                                        placeholder="Enter Amount"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("budget_availability_rs")}
                                        error={formik.touched.budget_availability_rs && Boolean(formik.errors.budget_availability_rs)}
                                        helperText={formik.touched.budget_availability_rs && (formik.errors.budget_availability_rs as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Scheme Name *</FormLabel>
                                    <TextField
                                        placeholder="Enter Scheme Name"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("scheme_name")}
                                        error={formik.touched.scheme_name && Boolean(formik.errors.scheme_name)}
                                        helperText={formik.touched.scheme_name && (formik.errors.scheme_name as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Remaining Balance (₹) *</FormLabel>
                                    <TextField
                                        placeholder="Enter Balance"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("remaining_balance_in_scheme")}
                                        error={formik.touched.remaining_balance_in_scheme && Boolean(formik.errors.remaining_balance_in_scheme)}
                                        helperText={formik.touched.remaining_balance_in_scheme && (formik.errors.remaining_balance_in_scheme as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                {/* ========== BILLING DETAILS ========== */}
                                <SectionHeader title="Billing Details" />

                                <Grid size={{ xs: 12 }}>
                                    <FormLabel sx={labelStyles}>Previous Payment Details *</FormLabel>
                                    <TextField
                                        placeholder="Enter Previous Payment Details"
                                        fullWidth
                                        size="small"
                                        multiline
                                        rows={2}
                                        {...formik.getFieldProps("previous_payment_details")}
                                        error={formik.touched.previous_payment_details && Boolean(formik.errors.previous_payment_details)}
                                        helperText={formik.touched.previous_payment_details && (formik.errors.previous_payment_details as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Bill Type *</FormLabel>
                                    <Autocomplete
                                        options={Options.billTypeOptions}
                                        value={formik.values.bill_type || null}
                                        onChange={(_, newValue) => formik.setFieldValue("bill_type", newValue || "")}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                placeholder="Select Bill Type"
                                                size="small"
                                                error={formik.touched.bill_type && Boolean(formik.errors.bill_type)}
                                                helperText={formik.touched.bill_type && (formik.errors.bill_type as string)}
                                                sx={MasterTextFieldStyles}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Bill No *</FormLabel>
                                    <TextField
                                        placeholder="Enter Bill No"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("bill_no")}
                                        error={formik.touched.bill_no && Boolean(formik.errors.bill_no)}
                                        helperText={formik.touched.bill_no && (formik.errors.bill_no as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Bill Amount (₹) *</FormLabel>
                                    <TextField
                                        placeholder="Enter Amount"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("bill_amount")}
                                        error={formik.touched.bill_amount && Boolean(formik.errors.bill_amount)}
                                        helperText={formik.touched.bill_amount && (formik.errors.bill_amount as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Gross Payment (₹) *</FormLabel>
                                    <TextField
                                        placeholder="Enter Amount"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("gross_payment")}
                                        error={formik.touched.gross_payment && Boolean(formik.errors.gross_payment)}
                                        helperText={formik.touched.gross_payment && (formik.errors.gross_payment as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Deduction (₹) *</FormLabel>
                                    <TextField
                                        placeholder="Enter Amount"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("deduction")}
                                        error={formik.touched.deduction && Boolean(formik.errors.deduction)}
                                        helperText={formik.touched.deduction && (formik.errors.deduction as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Net Payment (₹) *</FormLabel>
                                    <TextField
                                        placeholder="Enter Amount"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("net_payment")}
                                        error={formik.touched.net_payment && Boolean(formik.errors.net_payment)}
                                        helperText={formik.touched.net_payment && (formik.errors.net_payment as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                {/* ========== PAYMENT DEDUCTION (FIELD ARRAY) ========== */}
                                <SectionHeader title="Payment Deduction Breakdown" />

                                <FieldArray name="payment_deduction">
                                    {({ push, remove }) => (
                                        <>
                                            {formik.values.payment_deduction.map((item, index) => (
                                                <React.Fragment key={index}>
                                                    <Grid size={{ xs: 12, md: 3 }}>
                                                        <FormLabel sx={labelStyles}>Head *</FormLabel>
                                                        <TextField
                                                            placeholder="Deduction Head"
                                                            fullWidth
                                                            size="small"
                                                            value={item.head}
                                                            onChange={(e) => formik.setFieldValue(`payment_deduction[${index}].head`, e.target.value)}
                                                            sx={MasterTextFieldStyles}
                                                        />
                                                    </Grid>

                                                    <Grid size={{ xs: 12, md: 2 }}>
                                                        <FormLabel sx={labelStyles}>Rate *</FormLabel>
                                                        <TextField
                                                            placeholder="Rate"
                                                            fullWidth
                                                            size="small"
                                                            type="number"
                                                            value={item.rate}
                                                            onChange={(e) => formik.setFieldValue(`payment_deduction[${index}].rate`, e.target.value)}
                                                            sx={MasterTextFieldStyles}
                                                        />
                                                    </Grid>

                                                    <Grid size={{ xs: 12, md: 2 }}>
                                                        <FormLabel sx={labelStyles}>Amount *</FormLabel>
                                                        <TextField
                                                            placeholder="Amount"
                                                            fullWidth
                                                            size="small"
                                                            type="number"
                                                            value={item.amount}
                                                            onChange={(e) => formik.setFieldValue(`payment_deduction[${index}].amount`, e.target.value)}
                                                            sx={MasterTextFieldStyles}
                                                        />
                                                    </Grid>

                                                    <Grid size={{ xs: 12, md: 3 }}>
                                                        <FormLabel sx={labelStyles}>Remark *</FormLabel>
                                                        <TextField
                                                            placeholder="Remark"
                                                            fullWidth
                                                            size="small"
                                                            value={item.remark}
                                                            onChange={(e) => formik.setFieldValue(`payment_deduction[${index}].remark`, e.target.value)}
                                                            sx={MasterTextFieldStyles}
                                                        />
                                                    </Grid>

                                                    <Grid size={{ xs: 12, md: 2 }} sx={{ display: "flex", gap: 1, alignItems: "flex-end", pb: 1 }}>
                                                        <IconButton
                                                            color="error"
                                                            onClick={() => remove(index)}
                                                            disabled={formik.values.payment_deduction.length === 1}
                                                        >
                                                            <RemoveCircleOutline />
                                                        </IconButton>

                                                        {index === formik.values.payment_deduction.length - 1 && (
                                                            <IconButton
                                                                color="primary"
                                                                onClick={() => push({ head: "", rate: "", amount: "", remark: "" })}
                                                            >
                                                                <Add />
                                                            </IconButton>
                                                        )}
                                                    </Grid>

                                                    {index < formik.values.payment_deduction.length - 1 && (
                                                        <Grid size={{ xs: 12 }}>
                                                            <Divider sx={{ my: 1 }} />
                                                        </Grid>
                                                    )}
                                                </React.Fragment>
                                            ))}
                                        </>
                                    )}
                                </FieldArray>

                                {/* ========== PREVIOUS COMMENTS (FIELD ARRAY) ========== */}
                                <SectionHeader title="Previous Comments" />

                                <FieldArray name="previous_comment">
                                    {({ push, remove }) => (
                                        <>
                                            {formik.values.previous_comment.map((item, index) => {
                                                const fieldError = formik.errors.previous_comment?.[index];
                                                const fieldTouched = formik.touched.previous_comment?.[index];

                                                return (
                                                    <React.Fragment key={index}>
                                                        <Grid size={{ xs: 12, md: 3 }}>
                                                            <FormLabel sx={labelStyles}>Comment ID *</FormLabel>
                                                            <TextField
                                                                placeholder="Enter Comment ID"
                                                                fullWidth
                                                                size="small"
                                                                value={item.comment_of_previous_payment_id}
                                                                onChange={(e) => {
                                                                    const onlyNumber = e.target.value.replace(/\D/g, "");
                                                                    formik.setFieldValue(`previous_comment[${index}].comment_of_previous_payment_id`, onlyNumber);
                                                                }}
                                                                error={
                                                                    Boolean(fieldTouched?.comment_of_previous_payment_id) &&
                                                                    Boolean((fieldError as any)?.comment_of_previous_payment_id)
                                                                }
                                                                helperText={
                                                                    fieldTouched?.comment_of_previous_payment_id &&
                                                                    (fieldError as any)?.comment_of_previous_payment_id
                                                                }
                                                                sx={MasterTextFieldStyles}
                                                            />
                                                        </Grid>

                                                        <Grid size={{ xs: 12, md: 4 }}>
                                                            <FormLabel sx={labelStyles}>Response *</FormLabel>
                                                            <TextField
                                                                placeholder="Enter Response"
                                                                fullWidth
                                                                size="small"
                                                                value={item.response}
                                                                onChange={(e) => formik.setFieldValue(`previous_comment[${index}].response`, e.target.value)}
                                                                error={Boolean(fieldTouched?.response) && Boolean((fieldError as any)?.response)}
                                                                helperText={fieldTouched?.response && (fieldError as any)?.response}
                                                                sx={MasterTextFieldStyles}
                                                            />
                                                        </Grid>

                                                        <Grid size={{ xs: 12, md: 3 }}>
                                                            <FormLabel sx={labelStyles}>Remark *</FormLabel>
                                                            <TextField
                                                                placeholder="Enter Remark"
                                                                fullWidth
                                                                size="small"
                                                                value={item.remark}
                                                                onChange={(e) => formik.setFieldValue(`previous_comment[${index}].remark`, e.target.value)}
                                                                error={Boolean(fieldTouched?.remark) && Boolean((fieldError as any)?.remark)}
                                                                helperText={fieldTouched?.remark && (fieldError as any)?.remark}
                                                                sx={MasterTextFieldStyles}
                                                            />
                                                        </Grid>

                                                        <Grid size={{ xs: 12, md: 2 }} sx={{ display: "flex", gap: 1, alignItems: "flex-end", pb: 1 }}>
                                                            <IconButton
                                                                color="error"
                                                                onClick={() => remove(index)}
                                                                disabled={formik.values.previous_comment.length === 1}
                                                            >
                                                                <RemoveCircleOutline />
                                                            </IconButton>

                                                            {index === formik.values.previous_comment.length - 1 && (
                                                                <IconButton
                                                                    color="primary"
                                                                    onClick={() =>
                                                                        push({
                                                                            comment_of_previous_payment_id: "",
                                                                            response: "",
                                                                            remark: "",
                                                                        })
                                                                    }
                                                                >
                                                                    <Add />
                                                                </IconButton>
                                                            )}
                                                        </Grid>

                                                        {index < formik.values.previous_comment.length - 1 && (
                                                            <Grid size={{ xs: 12 }}>
                                                                <Divider sx={{ my: 1 }} />
                                                            </Grid>
                                                        )}
                                                    </React.Fragment>
                                                );
                                            })}
                                        </>
                                    )}
                                </FieldArray>

                                {/* ========== BILL TRACKING ========== */}
                                <SectionHeader title="Bill Tracking" />

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Received Date *</FormLabel>
                                    <TextField
                                        type="date"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("date_of_bill_received")}
                                        error={formik.touched.date_of_bill_received && Boolean(formik.errors.date_of_bill_received)}
                                        helperText={formik.touched.date_of_bill_received && (formik.errors.date_of_bill_received as string)}
                                        sx={MasterTextFieldStyles}
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Received From *</FormLabel>
                                    <TextField
                                        placeholder="Enter Source"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("date_of_bill_received_form")}
                                        error={formik.touched.date_of_bill_received_form && Boolean(formik.errors.date_of_bill_received_form)}
                                        helperText={formik.touched.date_of_bill_received_form && (formik.errors.date_of_bill_received_form as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Forwarded Date *</FormLabel>
                                    <TextField
                                        type="date"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("date_of_bill_forwarded")}
                                        error={formik.touched.date_of_bill_forwarded && Boolean(formik.errors.date_of_bill_forwarded)}
                                        helperText={formik.touched.date_of_bill_forwarded && (formik.errors.date_of_bill_forwarded as string)}
                                        sx={MasterTextFieldStyles}
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormLabel sx={labelStyles}>Forwarded To *</FormLabel>
                                    <TextField
                                        placeholder="Enter Destination"
                                        fullWidth
                                        size="small"
                                        {...formik.getFieldProps("date_of_bill_forwarded_to")}
                                        error={formik.touched.date_of_bill_forwarded_to && Boolean(formik.errors.date_of_bill_forwarded_to)}
                                        helperText={formik.touched.date_of_bill_forwarded_to && (formik.errors.date_of_bill_forwarded_to as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                {/* ========== VERIFICATION RESULT ========== */}
                                <SectionHeader title="Verification Result" />

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <FormLabel sx={labelStyles}>Result *</FormLabel>
                                    <Autocomplete
                                        options={Options.resultOptions}
                                        value={formik.values.result || null}
                                        onChange={(_, newValue) => formik.setFieldValue("result", newValue || "")}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                placeholder="Select Result"
                                                size="small"
                                                error={formik.touched.result && Boolean(formik.errors.result)}
                                                helperText={formik.touched.result && (formik.errors.result as string)}
                                                sx={MasterTextFieldStyles}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 8 }}>
                                    <FormLabel sx={labelStyles}>Reason *</FormLabel>
                                    <TextField
                                        placeholder="Enter Reason"
                                        fullWidth
                                        size="small"
                                        multiline
                                        rows={2}
                                        {...formik.getFieldProps("reason")}
                                        error={formik.touched.reason && Boolean(formik.errors.reason)}
                                        helperText={formik.touched.reason && (formik.errors.reason as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                {/* ========== AUDITOR & ADDITIONAL INFO ========== */}
                                <SectionHeader title="Auditor & Additional Information" />

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <FormControlLabel
                                        control={
                                            <Checkbox
                                                checked={formik.values.auditor_sign}
                                                onChange={(e) => formik.setFieldValue("auditor_sign", e.target.checked)}
                                            />
                                        }
                                        label="Auditor Signed *"
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 9 }}>
                                    <FormLabel sx={labelStyles}>Major Clause Note Sheet *</FormLabel>
                                    <TextField
                                        placeholder="Enter Note Sheet Details"
                                        fullWidth
                                        size="small"
                                        multiline
                                        rows={2}
                                        {...formik.getFieldProps("major_clause_note_sheet")}
                                        error={formik.touched.major_clause_note_sheet && Boolean(formik.errors.major_clause_note_sheet)}
                                        helperText={formik.touched.major_clause_note_sheet && (formik.errors.major_clause_note_sheet as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <FormLabel sx={labelStyles}>Created By (User ID) *</FormLabel>
                                    <TextField
                                        placeholder="Enter User ID"
                                        fullWidth
                                        size="small"
                                        type="number"
                                        {...formik.getFieldProps("created_by")}
                                        error={formik.touched.created_by && Boolean(formik.errors.created_by)}
                                        helperText={formik.touched.created_by && (formik.errors.created_by as string)}
                                        sx={MasterTextFieldStyles}
                                    />
                                </Grid>
                            </Grid>
                        </Stack>
                    </form>
                }
                drawerFooter={
                    <Button
                        variant="contained"
                        startIcon={formik.isSubmitting ? <CircularProgress size={18} color="inherit" /> : <Save />}
                        onClick={() => formik.handleSubmit()}
                        disabled={formik.isSubmitting}
                        sx={{
                            px: 4,
                            py: 1.2,
                            borderRadius: "10px",
                            textTransform: "none",
                            fontWeight: 600,
                            backgroundColor: "#4F46E5",
                            "&:hover": { backgroundColor: "#4338CA" },
                        }}
                    >
                        {formik.isSubmitting ? (isUpdate ? "Updating..." : "Saving...") : isUpdate ? "Update" : "Save"}
                    </Button>
                }
            />
        </FormikProvider>
    );
};

export default PaymentChecklistForm;