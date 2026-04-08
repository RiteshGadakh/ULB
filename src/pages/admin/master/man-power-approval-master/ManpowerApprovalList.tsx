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
    Tooltip,
    Button,
    SelectChangeEvent,
    Typography,
} from "@mui/material";
import {
    Search,
    Add,
    EditNoteOutlined,
    DeleteForeverOutlined,
    Refresh,
    DepartureBoard,
    Man2,
    People,
} from "@mui/icons-material";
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
import { ManpowerApprovalListService } from "@utils/services/master.service";
import { CommonIconButton } from "@components/common/CommonButtons";


const headCells = [
    { id: "sr_no", label: "Sr. No.", width: 80 },
    { id: "approval_letter_number", label: "Approval Number", width: 250 },
    { id: "contractor_name", label: "Contractor Name", width: 250 },
    { id: "manpower_type", label: "Manpower Type", width: 200 },
    { id: "number_of_staff", label: "No. Of Staff", width: 150 },
    { id: "contract_start_date", label: "Start Date", width: 200 },
    { id: "contract_end_date", label: "End Date", width: 200 },
    { id: "contract_approve_date", label: "Approve Date", width: 200 },
    { id: "status", label: "Status", width: 100 },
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

const ManpowerApprovalList = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [manpowerList, setmanpowerList] = useState<any[]>([]);
    const [payload, setPayload] = useState<Payload>(defaultPayload);

    const refresh = useSelector((state: RootState) => state.refresh?.ManpowerApprovalRefresh);

    // 🔍 Search
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPayload((prev) => ({
            ...prev,
            search: e.target.value,
            offset: 0,
        }));
    };

    // 🔄 Fetch API
    const fetchmanpowerList = useCallback(async () => {
        setLoading(true);

        const filters = {
            limit: payload.limit,
            offset: payload.offset,
            search: payload.search.trim(),
        };

        const { code, data } = await ManpowerApprovalListService(filters);

        if (code === 200 && data) {
            setmanpowerList(data.data || []);
            setPayload((prev) => ({
                ...prev,
                totalCount: data.total_count,
            }));
        } else {
            setmanpowerList([]);
            setPayload((prev) => ({ ...prev, totalCount: 0 }));
        }

        setLoading(false);
    }, [payload.limit, payload.offset, payload.search, refresh]);

    useEffect(() => {
        fetchmanpowerList();
        dispatch(resetRefresh());
    }, [fetchmanpowerList]);

    const handlePageChange = (_: any, newPage: number) => { setPayload((prev) => ({ ...prev, offset: (newPage - 1) * prev.limit, })); };

    const handleRowsPerPageChange = (event: SelectChangeEvent<number>) => {
        setPayload((prev) => ({
            ...prev,
            limit: Number(event.target.value),
            offset: 0,
        }));
    };

    const handleAdd = () => { dispatch(openDialog({ title: "Add Manpower Approval", dialogType: "CreateManpowerMaster", size: "sm", })); };

    const handleEdit = (row: any) => { dispatch(openDialog({ title: "Edit Manpower Approval", dialogType: "CreateManpowerMaster", size: "sm", payload: row, })); };

    const handleDelete = (row: any) => {
        dispatch(openDialog({
            dialogType: "DeleteDialog",
            title: `Delete ${row.asset_name}`,
            payload: {
                endpoint: "master/manpower-approval/delete",
                requestData: { id: row.id },
                successMessage: "Manpower deleted successfully",
                refreshModule: "ManpowerApprovalRefresh",
                itemName: row.asset_name,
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
                primary="Manpower Approval Master"
                back={<People />}
                secondary={
                    <Button variant="contained" startIcon={<Add />} onClick={handleAdd}>
                        Add Manpower Approval
                    </Button>
                }
            />

            <Card sx={{ pb: 2 }}>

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
                        <Button fullWidth variant="outlined" startIcon={<Refresh />} onClick={handleClearSearch}>
                            Clear
                        </Button>
                    </Grid>
                </Grid>

                <TableContainer sx={{ minHeight: 'calc(90vh - 140px)', maxHeight: 'calc(90vh - 140px)' }}>
                    <Table stickyHeader size="small">
                        <TableHeadList headCells={headCells} />

                        {!loading && manpowerList.length > 0 && (
                            <TableBody>
                                {manpowerList.map((row, index) => (
                                    <TableRow key={row.id} hover>
                                        <StyleTableCell>{index + 1}</StyleTableCell>
                                        <StyleTableCell>{row.approval_letter_number}</StyleTableCell>


                                        <StyleTableCell>
                                            <Typography fontWeight={500}>{row.contractor_name}</Typography>
                                        </StyleTableCell>

                                        <StyleTableCell>{row.manpower_type}</StyleTableCell>
                                        <StyleTableCell>{row.number_of_staff}</StyleTableCell>

                                        <StyleTableCell formatDate>{row.contract_start_date}</StyleTableCell>
                                        <StyleTableCell formatDate>{row.contract_end_date}</StyleTableCell>
                                        <StyleTableCell formatDate>{row.approval_date}</StyleTableCell>

                                        <StyleTableCell>
                                            {row.status === "Active" ? "Active" : "Inactive"}
                                        </StyleTableCell>

                                        <StyleTableCell>
                                            <CommonIconButton
                                                icon={<EditNoteOutlined />}
                                                onClick={() => handleEdit(row)}
                                                colorTheme="edit"
                                                tooltip="Edit Manpower Approval"
                                            />

                                            <CommonIconButton
                                                icon={<DeleteForeverOutlined />}
                                                onClick={() => handleDelete(row)}
                                                colorTheme="delete"
                                                sx={{ ml: 1 }}
                                                tooltip="Delete Manpower Approval"
                                            />
                                        </StyleTableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        )}
                    </Table>

                    {loading && <TableSkeleton rows={10} columns={headCells.length} />}

                    {!loading && manpowerList.length === 0 && (
                        <NoDataFound moduleName="Manpower Approval Master" />
                    )}
                </TableContainer>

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

export default ManpowerApprovalList;