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
} from "@mui/material";
import { CheckCircleOutline, CancelOutlined, InfoOutlined } from "@mui/icons-material";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@redux/store";
import GlobalDialogContent from "../GlobalDialogContent";
import { closeDialog } from "@redux/reducer/dialogSlice";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { UpdateEventStatusService } from "@utils/services/events.service";
import { EventDetails } from "@utils/dto/module/event.type";
import { setModuleRefresh } from "@redux/reducer/refreshSlice";

const EventPublishDialog: React.FC = () => {
    const payload: EventDetails = useSelector((state: RootState) => state.dialog.payload);
    const { event_name = "Selected Event", status = "unpublished", event_description = "" } = payload || {};
    const dispatch = useDispatch()
    const [selectedAction, setSelectedAction] = useState<"publish" | "unpublish">(status ? "publish" : "unpublish");
    const refresh = useSelector((state: RootState) => state.refresh.event);

    const isPublishing = selectedAction === "publish";
    const actionColor = isPublishing ? "success" : "error";
    const icon = isPublishing ? (
        <CheckCircleOutline color="success" sx={{ fontSize: 56 }} />
    ) : (
        <CancelOutlined color="error" sx={{ fontSize: 56 }} />
    );

    const handleConfirm = async () => {
        if (!payload?.id || !selectedAction) {
            dispatch(showSnackbar({ message: "Invalid request: Missing event ID or status", type: "error", }));
            return;
        }
        const { code, message } = await UpdateEventStatusService({ id: payload?.id, status: selectedAction })
        if (code === 200) {
            dispatch(showSnackbar({ message: message || "Status updated successfully", type: "success", }));
            dispatch(closeDialog());
            dispatch(setModuleRefresh({ moduleName: 'event', refresh: !refresh }))

        } else {
            dispatch(showSnackbar({ message: message || "Failed to update status", type: "error", }));
        }
    };

    return (
        <GlobalDialogContent
            dialogBody={
                <Box p={3} textAlign="center">
                    <Box mb={2}>{icon}</Box>
                    <Typography
                        variant="h6"
                        sx={{ fontWeight: 700, textTransform: "capitalize" }}
                    >
                        {event_name}
                    </Typography>
                    {event_description && (
                        <Typography
                            variant="body2"
                            sx={{
                                mt: 1,
                                mb: 1,
                                color: "text.secondary",
                                fontStyle: "italic",
                                lineHeight: 1.5,
                            }}
                        >
                            {event_description}
                        </Typography>
                    )}
                    <Divider sx={{ my: 2 }} />
                    <Paper elevation={0} sx={{ backgroundColor: "rgba(0,0,0,0.03)", borderRadius: 2, py: 1, px: 2, display: "inline-block", mb: 2, }} >
                        <RadioGroup
                            row
                            value={selectedAction}
                            onChange={(e) => setSelectedAction(e.target.value as "publish" | "unpublish")}
                            sx={{ justifyContent: "center" }}
                        >
                            <FormControlLabel
                                value="publish"
                                control={<Radio color="success" />}
                                label="Publish Event"
                            />
                            <FormControlLabel
                                value="unpublish"
                                control={<Radio color="error" />}
                                label="Unpublish Event"
                            />
                        </RadioGroup>
                    </Paper>
                    <Stack direction="row" alignItems="flex-start" justifyContent="center" spacing={1} sx={{ mb: 3, maxWidth: 450, mx: "auto" }} >
                        <InfoOutlined color={isPublishing ? "success" : "error"} />
                        <Typography
                            variant="body2"
                            sx={{ color: "text.secondary", textAlign: "left" }}
                        >
                            {isPublishing
                                ? "Publishing this event will make it visible to all users and attendees on the platform."
                                : "Unpublishing this event will hide it from public view until you decide to republish."}
                        </Typography>
                    </Stack>
                </Box>
            }
            dialogFooter={
                <Button variant="contained" color={actionColor} onClick={handleConfirm} sx={{ minWidth: 130, borderRadius: 3, px: 3, textTransform: "capitalize", fontWeight: 600, }} >
                    {isPublishing ? "Publish Event" : "Unpublish Event"}
                </Button>
            }
        />
    );
};

export default EventPublishDialog;
