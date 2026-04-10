import React, { useCallback, useEffect, useState } from "react";
import { Table, TableBody, TableContainer, TableRow, Card, TextField, Grid, InputAdornment, IconButton, Tooltip, Button, SelectChangeEvent, Typography, Box, Chip, } from "@mui/material";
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
import { OfficerMasterListService } from "@utils/services/master.service";
import { STATUS_OPTIONS } from "@components/dialog/masters/officer-master/CreateOfficer";

const headCells = [
  { id: "sr_no", label: "Sr. No.", width: 100 },
  { id: "officer_name", label: "Officer Name", width: 300 },
  { id: "designation", label: "Designation", width: 300 },
  { id: "mobile_number", label: "Mobile Number", width: 200 },
  { id: "approval_role", label: "Approval Role", width: 300 },
  { id: "approval_amt", label: "Approval Amount", width: 300 },
  { id: "status", label: "Status", width: 100 },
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

const OfficerMasterList = () => {

  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [officer, setOfficer] = useState<any[]>([]);
  const [payload, setPayload] = useState<Payload>(defaultPayload);

  const refresh = useSelector((state: RootState) => state.refresh?.OfficerRefresh);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchValue = e.target.value;
    setPayload((prev) => ({
      ...prev,
      search: searchValue,
      offset: 0
    }));
  };

  const fetchOfficerMasterList = useCallback(async () => {
    setLoading(true);

    const filters = {
      limit: payload.limit,
      offset: payload.offset,
      search: payload.search.trim(),
    };

    const { code, data } = await OfficerMasterListService(filters);

    if (code === 200 && data) {
      setOfficer(data.data || []);
      setPayload((prev) => ({ ...prev, totalCount: data.total_count }));
    } else {
      setOfficer([]);
      setPayload((prev) => ({ ...prev, totalCount: 0 }));
    }
    setLoading(false);

  }, [payload.limit, payload.offset, payload.search, refresh]);

  useEffect(() => {
    fetchOfficerMasterList();
    dispatch(resetRefresh());
  }, [fetchOfficerMasterList]);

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
    dispatch(openDialog({ title: "Add Authority", dialogType: "CreateOfficer", size: "sm", isFullScreen: false }));
  };

  const handleEditDepartment = (row: any) => {
    dispatch(openDialog({ title: "Edit Authority", dialogType: "CreateOfficer", size: "sm", payload: row }));
  };

  const handleDeleteDepartment = (row: any) => {
    dispatch(
      openDialog({
        dialogType: "DeleteDialog",
        title: `Delete ${row.officer_name} Authority`,
        payload: {
          endpoint: "master/officer/delete",
          requestData: { id: row.id },
          successMessage: "Authority deleted successfully",
          refreshModule: "OfficerRefresh",
          itemName: row.officer_name || "Officer",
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
        primary="Authority Master"
        back={
          <DepartureBoard />
        }
        secondary={
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleDepartmentAdd}
          >
            Add Authority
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
              placeholder="Search by Authority Name..."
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

            {!loading && officer.length > 0 && (

              <TableBody>

                {officer.map((row, index) => (

                  <TableRow
                    key={row.id}
                    hover
                    sx={{
                      transition: "0.2s",
                      "&:hover": { backgroundColor: "#f5f9ff" }
                    }}
                  >
                    <StyleTableCell> {index + 1} </StyleTableCell>

                    <StyleTableCell> {row.officer_name} </StyleTableCell>

                    <StyleTableCell> {row.designation} </StyleTableCell>

                    <StyleTableCell> {row.mobile_number} </StyleTableCell>
                    <StyleTableCell> {row.approval_role} </StyleTableCell>
                    <StyleTableCell> {row.approval_amount} </StyleTableCell>

                    <StyleTableCell> {getStatusChip(row.status)} </StyleTableCell>

                    <StyleTableCell>

                      <CommonIconButton
                        icon={<EditNoteOutlined />}
                        onClick={() => handleEditDepartment(row)}
                        colorTheme="edit"
                        tooltip="Edit Authority"
                      />

                      <CommonIconButton
                        icon={<DeleteForeverOutlined />}
                        onClick={() => handleDeleteDepartment(row)}
                        colorTheme="delete"
                        sx={{ ml: 1 }}
                        tooltip="Delete Authority"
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

          {!loading && officer.length === 0 && (
            <NoDataFound moduleName="Authority Master" height="50vh" />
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

export default OfficerMasterList;