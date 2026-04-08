import React, { useCallback, useEffect, useState } from "react";
import {
  Table, TableBody, TableContainer, TableRow, Card, TextField, Grid,
  InputAdornment, IconButton, Tooltip, Button, SelectChangeEvent, Typography,
  Autocomplete
} from "@mui/material";
import {
  Search, Add, EditNoteOutlined, DeleteForeverOutlined,
  Refresh, DepartureBoard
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

import { PowerPumpListService } from "@utils/services/master.service";
import { GetLocationService } from "@utils/services/user.service";

const headCells = [
  { id: "sr_no", label: "Sr. No." ,width:50},
  { id: "pump_name", label: "Pump Name", width: 200 },
  { id: "pump_code", label: "Pump Code", width: 150 },
  { id: "capacity", label: "Capacity", width: 120 },
  { id: "installation_date", label: "Date", width: 180 },
  { id: "location_name", label: "Location", width: 150 },
  { id: "status", label: "Status", width: 120 },
  { id: "action", label: "Action", width: 200 },
];

interface Payload {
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

const PumpMasterList = () => {

  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [pumps, setPumps] = useState<any[]>([]);
  const [payload, setPayload] = useState<Payload>(defaultPayload);
  const [userList, setUserList] = useState<{ id: number; location: string }[]>([]);

  const refresh = useSelector(
    (state: RootState) => state.refresh?.PowerPumpRefresh
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchValue = e.target.value;
    setPayload((prev) => ({
      ...prev,
      search: searchValue,
      offset: 0
    }));
  };

  const fetchPowerPumpList = useCallback(async () => {
    setLoading(true);

    const filters: Payload = {
      limit: payload.limit,
      offset: payload.offset,
      search: payload.search.trim(),
    };

    const { code, data } = await PowerPumpListService(filters);

    if (code === 200 && data) {
      setPumps(data.data || []);
      setPayload((prev) => ({ ...prev, totalCount: data.total_count || 0 }));
    } else {
      setPumps([]);
      setPayload((prev) => ({ ...prev, totalCount: 0 }));
    }

    setLoading(false);
  }, [payload.limit, payload.offset, payload.search, refresh]);

  useEffect(() => {
    fetchPowerPumpList();
    dispatch(resetRefresh());
  }, [fetchPowerPumpList]);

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

  const handleAddPump = () => {
    dispatch(openDialog({
      title: "Add Power Pump",
      dialogType: "CreatePowerPump",
      size: "sm"
    }));
  };

  const handleEditPump = (row: any) => {
    dispatch(openDialog({
      title: "Edit Power Pump",
      dialogType: "CreatePowerPump",
      size: "sm",
      payload: row
    }));
  };

  const handleDeletePump = (row: any) => {
    dispatch(
      openDialog({
        dialogType: "DeleteDialog",
        title: `Delete ${row.pump_name}`,
        payload: {
          endpoint: "master/power-pump/delete",
          requestData: { id: row.id },
          successMessage: "Power Pump deleted successfully",
          refreshModule: "PowerPumpRefresh",
          itemName: row.pump_name || "Pump",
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
        primary="Power Pump Master"
        back={<DepartureBoard />}
        secondary={
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleAddPump}
          >
            Add Pump
          </Button>
        }
      />

      <Card sx={{ pb: 2, height: "100%" }}>

        <Grid container spacing={2} sx={{ m: 1 }}>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              size="small"
              label="Search Pump"
              value={payload.search}
              onChange={handleSearchChange}
              placeholder="Search by pump..."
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

        <TableContainer sx={{ minHeight: 'calc(90vh - 150px)', maxHeight: 'calc(90vh - 150px)' }}>
          <Table stickyHeader size="small">

            <TableHeadList headCells={headCells} />

            {!loading && pumps.length > 0 && (
              <TableBody>
                {pumps.map((row,index) => (
                  <TableRow
                    key={row.id}
                    hover
                    sx={{
                      transition: "0.2s",
                      "&:hover": { backgroundColor: "#f5f9ff" }
                    }}
                  >
                    <StyleTableCell>{index + 1}</StyleTableCell>

                    <StyleTableCell>
                      <Typography fontWeight={500}>{row.pump_name}</Typography>
                    </StyleTableCell>

                    <StyleTableCell>
                      <Typography>{row.pump_code}</Typography>
                    </StyleTableCell>

                    <StyleTableCell>
                      <Typography>{row.capacity}</Typography>
                    </StyleTableCell>

                    <StyleTableCell>
                      <Typography>{row.installation_date}</Typography>
                    </StyleTableCell>

                    <StyleTableCell>
                      <Typography>{row.location_id}</Typography>
                    </StyleTableCell>           

                    <StyleTableCell>
                      <Typography>{row.status}</Typography>
                    </StyleTableCell>

                    <StyleTableCell>
                      <CommonIconButton
                        icon={<EditNoteOutlined />}
                        onClick={() => handleEditPump(row)}
                        colorTheme="edit"
                        tooltip="Edit Pump"
                      />

                      <CommonIconButton
                        icon={<DeleteForeverOutlined />}
                        onClick={() => handleDeletePump(row)}
                        colorTheme="delete"
                        sx={{ ml: 1 }}
                        tooltip="Delete Pump"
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

          {!loading && pumps.length === 0 && (
            <NoDataFound moduleName="Power Pump Master" height="50vh" />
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

export default PumpMasterList;