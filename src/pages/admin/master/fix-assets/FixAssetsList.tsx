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
    Chip,
} from "@mui/material";
import {
    Search,
    Add,
    EditNoteOutlined,
    DeleteForeverOutlined,
    Refresh,
    DepartureBoard,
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
import { FixedAssetListService } from "@utils/services/master.service";
import { CommonIconButton } from "@components/common/CommonButtons";


const headCells = [
    { id: "sr_no", label: "Sr. No.", width: 80 },
    { id: "asset_name", label: "Asset Name", width: 250 },
    { id: "asset_category", label: "Category", width: 200 },
    { id: "asset_code", label: "Asset Code", width: 150 },
    { id: "asset_cost", label: "Asset Cost", width: 200 },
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

const FixedAssetList = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [assetList, setAssetList] = useState<any[]>([]);
    const [payload, setPayload] = useState<Payload>(defaultPayload);

    const refresh = useSelector((state: RootState) => state.refresh?.FixedAssetRefresh);

    // 🔍 Search
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPayload((prev) => ({
            ...prev,
            search: e.target.value,
            offset: 0,
        }));
    };

    // 🔄 Fetch API
    const fetchAssetList = useCallback(async () => {
        setLoading(true);

        const filters = {
            limit: payload.limit,
            offset: payload.offset,
            search: payload.search.trim(),
        };

        const { code, data } = await FixedAssetListService(filters);

        if (code === 200 && data) {
            setAssetList(data.data || []);
            setPayload((prev) => ({
                ...prev,
                totalCount: data.total_count,
            }));
        } else {
            setAssetList([]);
            setPayload((prev) => ({ ...prev, totalCount: 0 }));
        }

        setLoading(false);
    }, [payload.limit, payload.offset, payload.search, refresh]);

    useEffect(() => {
        fetchAssetList();
        dispatch(resetRefresh());
    }, [fetchAssetList]);

    const handlePageChange = (_: any, newPage: number) => { setPayload((prev) => ({ ...prev, offset: (newPage - 1) * prev.limit, })); };

    const handleRowsPerPageChange = (event: SelectChangeEvent<number>) => {
        setPayload((prev) => ({
            ...prev,
            limit: Number(event.target.value),
            offset: 0,
        }));
    };

    const handleAdd = () => { dispatch(openDialog({ title: "Add Assets", dialogType: "CreateFixedAsset", size: "sm", })); };

    const handleEdit = (row: any) => { dispatch(openDialog({ title: "Edit Assets", dialogType: "CreateFixedAsset", size: "sm", payload: row, })); };

    const handleDelete = (row: any) => {
        dispatch(openDialog({
            dialogType: "DeleteDialog",
            title: `Delete ${row.asset_name}`,
            payload: {
                endpoint: "master/fixed-asset/delete",
                requestData: { id: row.id },
                successMessage: "Asset deleted successfully",
                refreshModule: "FixedAssetRefresh",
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
                primary="Fixed Asset Master"
                back={<DepartureBoard />}
                secondary={
                    <Button variant="contained" startIcon={<Add />} onClick={handleAdd}>
                        Add Asset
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
                            label="Search Asset"
                            value={payload.search}
                            onChange={handleSearchChange}
                            placeholder="Search by asset name..."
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

                        {!loading && assetList.length > 0 && (
                            <TableBody>
                                {assetList.map((row, index) => (
                                    <TableRow key={row.id} hover>
                                        <StyleTableCell>{index + 1}</StyleTableCell>

                                        <StyleTableCell>
                                            {row.asset_name}
                                        </StyleTableCell>

                                        <StyleTableCell>{row.asset_category}</StyleTableCell>

                                        <StyleTableCell>{row.asset_code}</StyleTableCell>

                                        <StyleTableCell>{row.cost}</StyleTableCell>

                                        <StyleTableCell>
                                            <Chip
                                                label={row.status === "Active" ? "Active" : "Inactive"}
                                                color={row.status === "Active" ? "success" : "default"}
                                                size="small"
                                                variant={row.status === "Active" ? "filled" : "outlined"}
                                            />
                                        </StyleTableCell>

                                        <StyleTableCell>
                                            <CommonIconButton
                                                icon={<EditNoteOutlined />}
                                                onClick={() => handleEdit(row)}
                                                colorTheme="edit"
                                                tooltip="Edit Acts & Rules"
                                            />

                                            <CommonIconButton
                                                icon={<DeleteForeverOutlined />}
                                                onClick={() => handleDelete(row)}
                                                colorTheme="delete"
                                                sx={{ ml: 1 }}
                                                tooltip="Delete Acts & Rules"
                                            />
                                        </StyleTableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        )}
                    </Table>

                    {loading && <TableSkeleton rows={10} columns={headCells.length} />}

                    {!loading && assetList.length === 0 && (
                        <NoDataFound moduleName="Fixed Assets Master" />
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

export default FixedAssetList;