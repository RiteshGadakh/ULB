import React, { useCallback, useEffect, useState } from "react";
import { Table, TableBody, TableContainer, TableRow, Card, TextField, Grid, InputAdornment, IconButton, Tooltip, Button, SelectChangeEvent, Typography, Box, Chip, } from "@mui/material";
import { ArrowBack, Search, Add, EditNoteOutlined, DeleteForeverOutlined, Refresh, DepartureBoard, Lightbulb, } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { RootState } from "@redux/store";
import { resetRefresh } from "@redux/reducer/refreshSlice";
import { openDialog } from "@redux/reducer/dialogSlice";
import PageContent from "@components/common/page/PageContent";
import PageHead from "@components/common/page/PageHead";
import TableHeadList from "@components/common/table/TableHeadList";
import StyleTableCell from "@components/common/table/StyleTableCell";
import { CommonIconButton } from "@components/common/CommonButtons";
import TableSkeleton from "@components/common/loader/TableSkeleton";
import NoDataFound from "@components/common/table/NoDataFoundModule";
import CustomPagination from "@components/common/table/TablePagination";
import { ElectricityListService, } from "@utils/services/master.service";
import { STATUS_OPTIONS } from "@components/dialog/masters/officer-master/CreateOfficer";

const headCells = [
    { id: "sr_no", label: "Sr. No.", width: 100 },
    { id: "bp_number", label: "BP Number", width: 300 },
    { id: "meter", label: "Meter Number", width: 300 },
    { id: "place", label: "Place", width: 200 },
    { id: "phase", label: "Phase", width: 300 },
    { id: "purpose", label: "Purpose", width: 300 },
    { id: "action", label: "Action", width: 200 },
];

interface Payload {
    limit: number;
    offset: number;
    totalCount: number;
    search: string;
}

const defaultPayload: Payload = {
    limit: 15,
    offset: 0,
    totalCount: 0,
    search: "",
};

const getStatusChip = (status: string) => {
    const option = STATUS_OPTIONS.find(
        (opt: any) => opt.value.toLowerCase() === status?.toLowerCase()
    );

    const label = option?.label || "N/A";

    const getColorStyles = () => {
        switch (label) {
            case "Active":
                return {
                    bg: "#dcfce7",
                    color: "#166534",
                };
            case "Transfer":
                return {
                    bg: "#e0f2fe",
                    color: "#075985",
                };
            case "Suspend":
                return {
                    bg: "#fee2e2",
                    color: "#991b1b",
                };
            default:
                return {
                    bg: "#f1f5f9",
                    color: "#475569",
                };
        }
    };

    const styles = getColorStyles();

    return (
        <Chip
            label={label}
            size="small"
            sx={{
                fontWeight: 600,
                borderRadius: "6px",
                backgroundColor: styles.bg,
                color: styles.color,
                textTransform: "capitalize",
            }}
        />
    );
};

const ElectricityMasterList = () => {

    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [electricity, setElectricity] = useState<any[]>([]);
    const [payload, setPayload] = useState<Payload>(defaultPayload);

    const refresh = useSelector((state: RootState) => state.refresh?.ElectricityRefresh);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const searchValue = e.target.value;
        setPayload((prev) => ({
            ...prev,
            search: searchValue,
            offset: 0
        }));
    };

    const fetchElectricity = useCallback(async () => {
        setLoading(true);

        const requestPayload = {
            search: payload.search.trim(),
            limit: payload.limit,
            offset: payload.offset,
        };

        const { code, data } = await ElectricityListService(requestPayload);

        if (code === 200 && data) {
            setElectricity(data.data || []);
            setPayload(prev => ({
                ...prev,
                totalCount: data.total_count
            }));
        } else {
            setElectricity([]);
            setPayload(prev => ({ ...prev, totalCount: 0 }));
        }

        setLoading(false);
    }, [payload.search, payload.limit, payload.offset, refresh]);
    useEffect(() => {
        fetchElectricity();
        dispatch(resetRefresh());
    }, [fetchElectricity]);

    const handlePageChange = (_: React.ChangeEvent<unknown>, newPage: number) => {
        setPayload(prev => ({
            ...prev,
            offset: (newPage - 1) * prev.limit
        }));
    };

    const handleRowsPerPageChange = (event: SelectChangeEvent<number>) => {
        setPayload(prev => ({
            ...prev,
            limit: Number(event.target.value),
            offset: 0
        }));
    };

    const handleDepartmentAdd = () => {
        dispatch(openDialog({ title: "Add Electricity", dialogType: "CreateElectricityMaster", size: "sm", isFullScreen: false }));
    };

    const handleEditDepartment = (row: any) => {
        dispatch(openDialog({ title: "Edit Electricity", dialogType: "CreateElectricityMaster", size: "sm", payload: row }));
    };

    const handleDeleteDepartment = (row: any) => {
        dispatch(
            openDialog({
                dialogType: "DeleteDialog",
                title: `Delete ${row.officer_name} Electricity`,
                payload: {
                    endpoint: "master/electricity/delete",
                    requestData: { id: row.id },
                    successMessage: "Electricity Meter deleted successfully",
                    refreshModule: "ElectricityRefresh",
                    itemName: row.officer_name || "Electricity",
                },
                size: "sm",
            })
        );
    };

    const handleClearSearch = () => {
        setPayload(prev => ({
            ...prev,
            search: "",
            offset: 0
        }));
    };


    return (
        <PageContent>

            <PageHead
                primary="Electricity Meter Master"
                back={
                    <Lightbulb />
                }
                secondary={
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={handleDepartmentAdd}
                    >
                        Add Electricity
                    </Button>
                }
            />

            <Card sx={{ pb: 2, height: "100%" }}>

                <Grid container spacing={2} sx={{ m: 1 }}>

                    <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                            fullWidth
                            size="small"
                            label="Search Officer"
                            value={payload.search}
                            onChange={handleSearchChange}
                            placeholder="Search by Electricity Name..."
                            slotProps={{
                                input: {
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <Tooltip title="Search">
                                                <IconButton size="small">
                                                    <Search fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                        </InputAdornment>
                                    )
                                }
                            }}
                            sx={{
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "10px"
                                }
                            }}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 1 }}>
                        <Button
                            fullWidth
                            variant="outlined"
                            startIcon={<Refresh />}
                            onClick={handleClearSearch}
                        >
                            Clear
                        </Button>
                    </Grid>

                </Grid>

                <TableContainer sx={{ minHeight: 'calc(90vh - 140px)', maxHeight: 'calc(90vh - 140px)' }}>

                    <Table stickyHeader size="small">

                        <TableHeadList headCells={headCells} />

                        {!loading && electricity.length > 0 && (

                            <TableBody>

                                {electricity.map((row, index) => (

                                    <TableRow
                                        key={row.id}
                                        hover
                                        sx={{
                                            transition: "0.2s",
                                            "&:hover": { backgroundColor: "#f5f9ff" }
                                        }}
                                    >
                                        <StyleTableCell> {index + 1} </StyleTableCell>

                                        <StyleTableCell> {row.bp_number} </StyleTableCell>

                                        <StyleTableCell> {row.meter_number} </StyleTableCell>

                                        <StyleTableCell> {row.place} </StyleTableCell>
                                        <StyleTableCell> {row.phase} </StyleTableCell>
                                        <StyleTableCell> {row.purpose} </StyleTableCell>

                                        <StyleTableCell>

                                            <CommonIconButton
                                                icon={<EditNoteOutlined />}
                                                onClick={() => handleEditDepartment(row)}
                                                colorTheme="edit"
                                                tooltip="Edit Electricity Meter"
                                            />

                                            <CommonIconButton
                                                icon={<DeleteForeverOutlined />}
                                                onClick={() => handleDeleteDepartment(row)}
                                                colorTheme="delete"
                                                sx={{ ml: 1 }}
                                                tooltip="Delete Electricity Meter"
                                            />

                                        </StyleTableCell>

                                    </TableRow>

                                ))}

                            </TableBody>

                        )}

                    </Table>

                    {loading && (
                        <TableSkeleton rows={15} columns={headCells.length} />
                    )}

                    {!loading && electricity.length === 0 && (
                        <NoDataFound moduleName="Electricity Meter Master" height="50vh" />
                    )}

                </TableContainer>

                <CustomPagination
                    count={payload.totalCount || 0}
                    rowsPerPage={payload.limit}
                    page={payload.offset / payload.limit + 1}
                    onPageChange={handlePageChange}
                    onRowsPerPageChange={handleRowsPerPageChange}
                    rowsPerPageOptions={[10, 15, 20, 25, 30]}
                />

            </Card>

        </PageContent>
    );
};

export default ElectricityMasterList;