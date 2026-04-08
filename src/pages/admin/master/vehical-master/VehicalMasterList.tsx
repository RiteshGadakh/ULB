import React, { useCallback, useEffect, useState } from "react";
import { Table, TableBody, TableContainer, TableRow, Card, TextField, Grid, InputAdornment, IconButton, Tooltip, Button, SelectChangeEvent, Typography, Box, } from "@mui/material";
import { ArrowBack, Search, Add, EditNoteOutlined, DeleteForeverOutlined, Refresh, DepartureBoard, } from "@mui/icons-material";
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
import { VehicalMasterListService } from "@utils/services/master.service";


const headCells = [
  { id: "department_name", label: "Department" },
  { id: "owner_name", label: "Owner Name" },
  { id: "contractor_name", label: "Contractor Name" },
  { id: "vehicle_type", label: "Vehicle Type" },
  { id: "status", label: "Status" },
  { id: "fuel_for_month", label: "Fuel This Month" },
  { id: "action", label: "Action" },
];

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

const VehicalMasterList = () => {

  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [vehical, setvehical] = useState<any[]>([]);
  const [payload, setPayload] = useState<Payload>(defaultPayload);
  console.log("co,ment....", vehical)

  const refresh = useSelector((state: RootState) => state.refresh?.VehicleRefresh);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchValue = e.target.value;
    setPayload((prev) => ({
      ...prev,
      search: searchValue,
      offset: 0
    }));
  };

  const fetchvehicalMasterList = useCallback(async () => {
    setLoading(true);

    const filters: Payload = {
      limit: payload.limit,
      offset: payload.offset,
      search: payload.search.trim(),
    };

    const { code, data } = await VehicalMasterListService(filters);

    if (code === 200 && data) {
      setvehical(data.data || []);
      setPayload((prev) => ({ ...prev, totalCount: data.total_count || 0 }));
    } else {
      setvehical([]);
      setPayload((prev) => ({ ...prev, totalCount: 0 }));
    }
    setLoading(false);

  }, [payload.limit, payload.offset, payload.search, refresh]);

  useEffect(() => {
    fetchvehicalMasterList();
    dispatch(resetRefresh());
  }, [fetchvehicalMasterList]);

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
    dispatch(openDialog({ title: "Add Vehical", dialogType: "CreateVehicalMaster", size: "sm", isFullScreen: false }));
  };

  const handleEditDepartment = (row: any) => {
    dispatch(openDialog({ title: "Edit Vehical", dialogType: "CreateVehicalMaster", size: "sm", payload: row }));
  };

  const handleDeletevehical = (row: any) => {
    dispatch(
      openDialog({
        dialogType: "DeleteDialog",
        title: `Delete ${row.department_name} Vehical`,
        payload: {
          endpoint: "master/vehicle/delete",
          requestData: { id: row.id },
          successMessage: "Vehical deleted successfully",
          refreshModule: "VehicleRefresh",
          itemName: row.vehical_name || "Vehical",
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
        primary="vehical Master"
        back={
          <DepartureBoard />
        }
        secondary={
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleDepartmentAdd}
          >
            Add Vehical
          </Button>
        }
      />

      <Card sx={{ pb: 2, height: "100%" }}>

        <Grid container spacing={2} sx={{ m: 1 }}>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              size="small"
              label="Search vehical"
              value={payload.search}
              onChange={handleSearchChange}
              placeholder="Search by vehical..."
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

            {!loading && vehical.length > 0 && (

              <TableBody>
                {vehical.map((row) => (
                  <TableRow
                    key={row.id}
                    hover
                    sx={{
                      transition: "0.2s",
                      "&:hover": { backgroundColor: "#f5f9ff" }
                    }}
                  >
                    <StyleTableCell>
                      <Typography fontWeight={500}>
                        {row.department_name}
                      </Typography>
                    </StyleTableCell>

                    <StyleTableCell>
                      <Typography>{row.owner_name}</Typography>
                    </StyleTableCell>

                    <StyleTableCell>
                      <Typography>{row.contractor_name}</Typography>
                    </StyleTableCell>

                    <StyleTableCell>
                      <Typography>{row.vehicle_type}</Typography>
                    </StyleTableCell>

                    <StyleTableCell>
                      <Typography
                        sx={{
                          color: row.status === "Active" ? "green" : "red",
                          fontWeight: 500
                        }}
                      >
                        {row.status}
                      </Typography>
                    </StyleTableCell>

                    <StyleTableCell>
                      <Typography>
                        Empty
                      </Typography>
                    </StyleTableCell>

                    <StyleTableCell>
                      <CommonIconButton
                        icon={<EditNoteOutlined />}
                        onClick={() => handleEditDepartment(row)}
                        colorTheme="edit"
                        tooltip="Edit"
                      />

                      <CommonIconButton
                        icon={<DeleteForeverOutlined />}
                        onClick={() => handleDeletevehical(row)}
                        colorTheme="delete"
                        sx={{ ml: 1 }}
                        tooltip="Delete"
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

          {!loading && vehical.length === 0 && (
            <NoDataFound moduleName="vehical Master" height="50vh" />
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

export default VehicalMasterList;