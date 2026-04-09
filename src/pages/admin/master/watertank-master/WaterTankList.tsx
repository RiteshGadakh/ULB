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
import { CommonIconButton } from "@components/common/CommonButtons";
import TableSkeleton from "@components/common/loader/TableSkeleton";
import NoDataFound from "@components/common/table/NoDataFoundModule";
import CustomPagination from "@components/common/table/TablePagination";

import { WaterTankListService } from "@utils/services/master.service";

// ------------------ TABLE HEAD ------------------
const headCells = [
  { id: "sr_no", label: "Sr. No.", width: 50 },
  { id: "tank_name", label: "Tank Name", width: 200 },
  { id: "tank_code", label: "Tank Code / Number", width: 150 },
  { id: "ward_number", label: "Ward Number", width: 150 },
  { id: "manufacturer", label: "Manufacturer", width: 150 },
  { id: "capacity", label: "Capacity", width: 120 },
  { id: "clean_date", label: "Clean Date", width: 150 },
  { id: "constraction_date", label: "Constraction Date", width: 150 },
  { id: "status", label: "Status", width: 120 },
  { id: "action", label: "Action", width: 200 },
];

// ------------------ TYPES ------------------
export interface Payload {
  limit: number;
  offset: number;
  totalCount?: number;
  search: string;
}

const defaultPayload: Payload = {
  limit: 15,
  offset: 0,
  totalCount: 0,
  search: "",
};

const WaterTankList = () => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [waterTanks, setWaterTanks] = useState<any[]>([]);
  const [payload, setPayload] = useState<Payload>(defaultPayload);

  const refresh = useSelector(
    (state: RootState) => state.refresh?.WaterTankRefresh
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPayload((prev) => ({
      ...prev,
      search: e.target.value,
      offset: 0,
    }));
  };

  const fetchWaterTankList = useCallback(async () => {
    setLoading(true);

    const filters = {
      limit: payload.limit,
      offset: payload.offset,
      search: payload.search.trim(),
    };

    const { code, data } = await WaterTankListService(filters);

    if (code === 200 && data) {
      setWaterTanks(data.data || []);
      setPayload((prev) => ({
        ...prev,
        totalCount: data.total_count || 0,
      }));
    } else {
      setWaterTanks([]);
      setPayload((prev) => ({ ...prev, totalCount: 0 }));
    }

    setLoading(false);
  }, [payload.limit, payload.offset, payload.search, refresh]);

  useEffect(() => {
    fetchWaterTankList();
    dispatch(resetRefresh());
  }, [fetchWaterTankList]);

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

  const handleAddTank = () => {
    dispatch(openDialog({ title: "Add Water Tank", dialogType: "CreateWaterTankMaster", size: "sm", }));
  };

  const handleEditTank = (row: any) => {
    dispatch(openDialog({ title: "Edit Water Tank", dialogType: "CreateWaterTankMaster", size: "sm", payload: row, }));
  };

  const handleDeleteTank = (row: any) => {
    dispatch(
      openDialog({
        dialogType: "DeleteDialog",
        title: `Delete ${row.tank_name}`,
        payload: {
          endpoint: "master/water-tank/delete",
          requestData: { id: row.id },
          successMessage: "Water Tank deleted successfully",
          refreshModule: "WaterTankRefresh",
          itemName: row.tank_name || "Tank",
        },
        size: "sm",
      })
    );
  };

  const handleClearSearch = () => {
    setPayload((prev) => ({
      ...prev,
      search: "",
      offset: 0,
    }));
  };

  // ------------------ UI ------------------
  return (
    <PageContent>
      <PageHead
        primary="Water Tank Master"
        back={<DepartureBoard />}
        secondary={
          <Button variant="contained" startIcon={<Add />} onClick={handleAddTank}>
            Add Tank
          </Button>
        }
      />

      <Card sx={{ pb: 2, height: "100%" }}>
        {/* SEARCH */}
        <Grid container spacing={2} sx={{ m: 1 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              size="small"
              label="Search Tank"
              value={payload.search}
              onChange={handleSearchChange}
              placeholder="Search by tank name..."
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
                  ),
                },
              }}
              sx={{
                "& .MuiOutlinedInput-root": { borderRadius: "10px" },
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

        {/* TABLE */}
        <TableContainer sx={{ minHeight: 'calc(90vh - 140px)', maxHeight: 'calc(90vh - 140px)' }}>
          <Table stickyHeader size="small">
            <TableHeadList headCells={headCells} />

            {!loading && waterTanks.length > 0 && (
              <TableBody>
                {waterTanks.map((row, index) => (
                  <TableRow key={row.id} hover>
                    <StyleTableCell>{index + 1}</StyleTableCell>
                    <StyleTableCell>{row.tank_name}</StyleTableCell>
                    <StyleTableCell>{`${row.tank_code} - ${row.tank_number}`}</StyleTableCell>
                    <StyleTableCell>{row.ward_number}</StyleTableCell>
                    <StyleTableCell>{row.manufacturer}</StyleTableCell>
                    <StyleTableCell>{row.capacity} L</StyleTableCell>
                    <StyleTableCell formatDate> {row.cleaning_date || "-"} </StyleTableCell>
                    <StyleTableCell formatDate> {row.construction_date || "-"} </StyleTableCell>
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
                        onClick={() => handleEditTank(row)}
                        colorTheme="edit"
                        tooltip="Edit Tank"
                      />

                      <CommonIconButton
                        icon={<DeleteForeverOutlined />}
                        onClick={() => handleDeleteTank(row)}
                        colorTheme="delete"
                        sx={{ ml: 1 }}
                        tooltip="Delete Tank"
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

          {!loading && waterTanks.length === 0 && (
            <NoDataFound moduleName="Water Tank Master" height="50vh" />
          )}
        </TableContainer>

        {/* PAGINATION */}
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

export default WaterTankList;