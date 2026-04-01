import React, { useState } from "react";
import {
    Box,
    Button,
    Typography,
    Stack,
    Divider,
    RadioGroup,
    FormControlLabel,
    Radio,
    Paper,
    TextField,
} from "@mui/material";
import { CheckCircleOutline, CancelOutlined, InfoOutlined } from "@mui/icons-material";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@redux/store";
import GlobalDialogContent from "../GlobalDialogContent";
import { closeDialog } from "@redux/reducer/dialogSlice";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";
import { UserDetails } from "@utils/dto/module/register-user.type";
import { UpdateCommunityUserStatusService } from "@utils/services/user.service";

const CommunityUserApprovalDialog: React.FC = () => {
    const payload: UserDetails = useSelector((state: RootState) => state.dialog.payload);
    const refresh = useSelector((state: RootState) => state.refresh.users);

    const { name = "Community User", status = "pending", } = payload || {};

    const dispatch = useDispatch();
    const [remark, setRemark] = useState("");

    /** APPROVAL STATES */
    const [selectedAction, setSelectedAction] = useState<"approved" | "rejected">(
        status === "pending" ? "approved" : "rejected"
    );

    const isApproving = selectedAction === "approved";
    const actionColor = isApproving ? "success" : "error";

    const icon = isApproving ? (
        <CheckCircleOutline color="success" sx={{ fontSize: 56 }} />
    ) : (
        <CancelOutlined color="error" sx={{ fontSize: 56 }} />
    );

    const handleConfirm = async () => {
        if (!payload?.id) {
            dispatch(showSnackbar({ message: "Invalid request: Missing user ID", type: "error" }));
            return;
        }
        if (!remark.trim()) {
            dispatch(showSnackbar({ message: "Please add approval remark", type: "error", }));
            return;
        }
        const { code, message } = await UpdateCommunityUserStatusService({
            id: payload?.id,
            status: selectedAction,
            comment: remark,
        });
        if (code === 200) {
            dispatch(showSnackbar({ message: message || "User status updated successfully", type: "success", }));
            dispatch(closeDialog());
            dispatch(setModuleRefresh({ moduleName: "users", refresh: !refresh }));
        } else {
            dispatch(showSnackbar({ message: message || "Failed to update status", type: "error", }));
        }
    };

    return (
        <GlobalDialogContent
            dialogBody={
                <Box p={3} textAlign="center">
                    <Box mb={2}>{icon}</Box>

                    <Typography variant="h6" sx={{ fontWeight: 700, textTransform: "capitalize" }}>
                        {name}
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Paper
                        elevation={0}
                        sx={{
                            backgroundColor: "rgba(0,0,0,0.03)",
                            borderRadius: 2,
                            py: 1,
                            px: 2,
                            display: "inline-block",
                            mb: 2,
                        }}
                    >
                        <RadioGroup
                            row
                            value={selectedAction}
                            onChange={(e) =>
                                setSelectedAction(e.target.value as "approved" | "rejected")
                            }
                            sx={{ justifyContent: "center" }}
                        >
                            <FormControlLabel
                                value="approved"
                                control={<Radio color="success" />}
                                label="Approve User"
                            />
                            <FormControlLabel
                                value="rejected"
                                control={<Radio color="error" />}
                                label="Reject User"
                            />
                        </RadioGroup>
                    </Paper>
                  
                    <Stack
                        direction="row"
                        alignItems="flex-start"
                        justifyContent="center"
                        spacing={1}
                        sx={{ mb: 3, maxWidth: 450, mx: "auto" }}
                    >
                        <InfoOutlined color={isApproving ? "success" : "error"} />
                        <Typography
                            variant="body2"
                            sx={{ color: "text.secondary", textAlign: "left" }}
                        >
                            {isApproving
                                ? "Approving this user will grant access to the community platform."
                                : "Rejecting this user will disable access and keep their account inactive."}
                        </Typography>
                    </Stack>

                    <TextField
                        label="Approval Remark *"
                        fullWidth
                        multiline
                        minRows={2}
                        value={remark}
                        onChange={(e) => setRemark(e.target.value)}
                        sx={{ mt: 2 }}
                    />
                </Box>
            }
            dialogFooter={
                <Button
                    variant="contained"
                    color={actionColor}
                    onClick={handleConfirm}
                    sx={{
                        minWidth: 130,
                        borderRadius: 3,
                        px: 3,
                        textTransform: "capitalize",
                        fontWeight: 600,
                    }}
                >
                    {isApproving ? "Approve User" : "Reject User"}
                </Button>
            }
        />
    );
};

export default CommunityUserApprovalDialog;
