import React, { useCallback, useEffect, useState } from "react";
import {
    Table,
    TableBody,
    TableContainer,
    TableRow,
    Card,
    TextField,
    Grid,
    InputAdornment,
    IconButton,
    Button,
    SelectChangeEvent,
    Typography,
    Chip,
} from "@mui/material";
import {
    Search,
    Add,
    EditNoteOutlined,
    DeleteForeverOutlined,
    Refresh,
    People,
} from "@mui/icons-material";
import dayjs from "dayjs";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@redux/store";
import { resetRefresh } from "@redux/reducer/refreshSlice";
import { openDialog } from "@redux/reducer/dialogSlice";

import PageContent from "@components/common/page/PageContent";
import PageHead from "@components/common/page/PageHead";
import TableHeadList from "@components/common/table/TableHeadList";
import StyleTableCell from "@components/common/table/StyleTableCell";
import TableSkeleton from "@components/common/loader/TableSkeleton";
import NoDataFound from "@components/common/table/NoDataFoundModule";
import CustomPagination from "@components/common/table/TablePagination";
import { GrantRegisterListService } from "@utils/services/master.service";
import { CommonIconButton } from "@components/common/CommonButtons";


// ✅ Updated headers based on API
const headCells = [
    { id: "sr_no", label: "Sr. No.", width: 80 },
    { id: "grant_type", label: "Grant Type", width: 200 },
    { id: "reference_no", label: "Reference No", width: 200 },
    { id: "amount", label: "Amount", width: 150 },
    { id: "status", label: "Status", width: 120 },
    { id: "created_at", label: "Created Date", width: 180 },
    { id: "action", label: "Action", width: 150 },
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

const GrantRegisterList = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [list, setList] = useState<any[]>([]);
    const [payload, setPayload] = useState<Payload>(defaultPayload);

    const refresh = useSelector((state: RootState) => state.refresh?.ManpowerApprovalRefresh);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPayload((prev) => ({
            ...prev,
            search: e.target.value,
            offset: 0,
        }));
    };

    const fetchGrantRegisterList = useCallback(async () => {
        setLoading(true);

        const filters = {
            limit: payload.limit,
            offset: payload.offset,
            search: payload.search.trim(),
        };

        const { code, data } = await GrantRegisterListService(filters);

        if (code === 200 && data) {
            setList(data.data || []);
            setPayload((prev) => ({
                ...prev,
                totalCount: data.total_count,
            }));
        } else {
            setList([]);
            setPayload((prev) => ({ ...prev, totalCount: 0 }));
        }

        setLoading(false);
    }, [payload.limit, payload.offset, payload.search, refresh]);

    useEffect(() => {
        fetchGrantRegisterList();
    }, [fetchGrantRegisterList]);

    const handlePageChange = (_: any, newPage: number) => {
        setPayload((prev) => ({
            ...prev,
            offset: (newPage - 1) * prev.limit,
        }));
    };

    const handleRowsPerPageChange = (event: SelectChangeEvent<number>) => {
        setPayload((prev) => ({
            ...prev,
            limit: Number(event.target.value),
            offset: 0,
        }));
    };

    const handleAdd = () => {
        dispatch(openDialog({ title: "Add Grant", dialogType: "CreateGrantMaster", size: "sm", }));
    };

    const handleEdit = (row: any) => {
        dispatch(openDialog({ title: "Edit Grant", dialogType: "CreateGrantMaster", size: "sm", payload: row, }));
    };

    const handleDelete = (row: any) => {
        dispatch(openDialog({
            dialogType: "DeleteDialog",
            title: `Delete ${row.GrantReferenceNumber}`,
            payload: {
                endpoint: "master/grant-register/delete",
                requestData: { id: row.ID },
                successMessage: "Grant deleted successfully",
                refreshModule: "ManpowerApprovalRefresh",
                itemName: row.GrantReferenceNumber,
            },
            size: "sm",
        }));
    };

    const handleClearSearch = () => {
        setPayload((prev) => ({
            ...prev,
            search: "",
            offset: 0,
        }));
    };

    return (
        <PageContent>
            <PageHead
                primary="Grant Master"
                back={<People />}
                secondary={
                    <Button variant="contained" startIcon={<Add />} onClick={handleAdd}>
                        Add Grant
                    </Button>
                }
            />

            <Card sx={{ pb: 2 }}>

                {/* 🔍 Search */}
                <Grid container spacing={2} sx={{ m: 1 }}>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                            fullWidth
                            size="small"
                            label="Search"
                            value={payload.search}
                            onChange={handleSearchChange}
                            placeholder="Search..."
                            slotProps={{
                                input: {
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton size="small">
                                                <Search fontSize="small" />
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                },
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

                {/* 📊 Table */}
                <TableContainer sx={{ minHeight: 'calc(90vh - 140px)', maxHeight: 'calc(90vh - 140px)' }}>
                    <Table stickyHeader size="small">
                        <TableHeadList headCells={headCells} />

                        {!loading && list.length > 0 && (
                            <TableBody>
                                {list.map((row, index) => (
                                    <TableRow key={row.ID} hover>

                                        <StyleTableCell>{index + 1}</StyleTableCell>

                                        <StyleTableCell>
                                            <Typography fontWeight={600}>
                                                {row.GrantType}
                                            </Typography>
                                        </StyleTableCell>

                                        <StyleTableCell>
                                            {row.GrantReferenceNumber}
                                        </StyleTableCell>

                                        <StyleTableCell>
                                            ₹{row.GrantAmount}
                                        </StyleTableCell>

                                        <StyleTableCell>
                                            <Chip
                                                label={row.Status}
                                                color={row.Status === "ACTIVE" ? "success" : "default"}
                                                size="small"
                                            />
                                        </StyleTableCell>

                                        <StyleTableCell>
                                            {dayjs(row.CreatedAt).format("DD-MM-YYYY")}
                                        </StyleTableCell>

                                        <StyleTableCell>
                                            <CommonIconButton
                                                icon={<EditNoteOutlined />}
                                                onClick={() => handleEdit(row)}
                                                colorTheme="edit"
                                                tooltip="Edit Grant"
                                            />

                                            <CommonIconButton
                                                icon={<DeleteForeverOutlined />}
                                                onClick={() => handleDelete(row)}
                                                colorTheme="delete"
                                                sx={{ ml: 1 }}
                                                tooltip="Delete Grant"
                                            />
                                        </StyleTableCell>

                                    </TableRow>
                                ))}
                            </TableBody>
                        )}
                    </Table>

                    {loading && <TableSkeleton rows={10} columns={headCells.length} />}

                    {!loading && list.length === 0 && (
                        <NoDataFound moduleName="Grant Register Master" />
                    )}
                </TableContainer>

                {/* 📄 Pagination */}
                <CustomPagination
                    count={payload.totalCount}
                    rowsPerPage={payload.limit}
                    page={payload.offset / payload.limit + 1}
                    onPageChange={handlePageChange}
                    onRowsPerPageChange={handleRowsPerPageChange}
                />
            </Card>
        </PageContent>
    );
};

export default GrantRegisterList;