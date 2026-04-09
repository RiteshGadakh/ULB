import React, { useCallback, useEffect, useState } from "react";
import {
  Table, TableBody, TableContainer, TableRow, Card, TextField,
  Grid, InputAdornment, IconButton, Tooltip, Button,
  SelectChangeEvent, Typography,
  Autocomplete
} from "@mui/material";
import { Search, Add, Refresh, EditNoteOutlined, DeleteForeverOutlined, Business } from "@mui/icons-material";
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
import { ContractorMasterListService } from "@utils/services/master.service";
import { GetUserListService } from "@utils/services/user.service";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { openDrawer } from "@redux/reducer/drawerSlice";

const headCells = [
  { id: "sr_no", label: "Sr. No." },
  { id: "contractor_name", label: "Contrator Name" },
  { id: "class", label: "Class" },
  { id: "unique_id", label: "Unique ID" },
  { id: "pan_no", label: "PAN No" },
  { id: "gst_no", label: "GST No" },
  { id: "date", label: "Date" },
  { id: "status", label: "Status" },
  { id: "action", label: "Action" },
];

interface ContractorPayload {
  limit: number;
  offset: number;
  totalCount: number;
  search: string;
  ulb_id: number;
  from_date: string;
  to_date: string;
}

const defaultPayload: ContractorPayload = {
  limit: 15,
  offset: 0,
  totalCount: 0,
  search: "",
  ulb_id: 0,
  from_date: "",
  to_date: "",
};

const ContractorMasterList = () => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [contractors, setContractors] = useState<any[]>([]);
  const [userList, setUserList] = useState<{ id: number; name: string; employee_code: string }[]>([]);
  const [payload, setPayload] = useState<ContractorPayload>(defaultPayload);

  const refresh = useSelector((state: RootState) => state.refresh?.ContractorRefresh);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPayload(prev => ({
      ...prev,
      search: e.target.value,
      offset: 0
    }));
  };

  const fetchContractors = useCallback(async () => {
    setLoading(true);

    const requestPayload = {
      search: payload.search.trim(),
      ulb_id: payload.ulb_id,
      from_date: payload.from_date,
      to_date: payload.to_date,
      limit: payload.limit,
      offset: payload.offset,
    };

    const { code, data } = await ContractorMasterListService(requestPayload);

    if (code === 200 && data) {
      setContractors(data.data || []);
      setPayload(prev => ({
        ...prev,
        totalCount: data.total_count
      }));
    } else {
      setContractors([]);
      setPayload(prev => ({ ...prev, totalCount: 0 }));
    }

    setLoading(false);
  }, [payload.search, payload.ulb_id, payload.from_date, payload.to_date, payload.limit, payload.offset, refresh]);

  const fetchUserList = async () => {

    const payload = { limit: 100000, offset: 0, }
    const { code, data, message } = await GetUserListService(payload);
    if (code === 200 && data) {
      const formattedData = data.data.map((item: any) => ({
        label: `${item.name} (${item.employee_code})`,
        value: item.id,
        ...item
      }))
      setUserList(formattedData);
    }
  }

  useEffect(() => {
    fetchContractors();
    dispatch(resetRefresh());
  }, [fetchContractors]);

  useEffect(() => {
    fetchUserList();
  }, []);

  const handlePageChange = (_: any, newPage: number) => {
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

  const handleAdd = () => {
    dispatch(openDrawer({ title: "Add Contractor", drawerType: "CreateContractorMaster", drawerWidth: "lg" }));
  };

  const handleEdit = (row: any) => {
    dispatch(openDrawer({ title: "Edit Contractor", drawerType: "CreateContractorMaster", drawerData: row, drawerWidth: "lg" }));
  };

  const handleDelete = (row: any) => {
    dispatch(openDialog({
      dialogType: "DeleteDialog",
      title: `Delete Contractor`,
      payload: {
        endpoint: "master/contractor-details/delete",
        requestData: { uuid: row.uuid },
        successMessage: "Contractor deleted successfully",
        refreshModule: "ContractorRefresh",
        itemName: row.pan_no || "Contractor",
      },
      size: "sm",
    }));
  };

  return (
    <PageContent>

      <PageHead
        primary="Contractor Master"
        back={<Business />}
        secondary={
          <Button variant="contained" startIcon={<Add />} onClick={handleAdd}>
            Add Contractor
          </Button>
        }
      />

      <Card sx={{ pb: 2, height: "100%" }}>

        <Grid container spacing={2} sx={{ m: 1 }}>

          {/* 🔍 Search */}
          <Grid size={{ xs: 12, md: 3 }}>
            <TextField
              fullWidth
              size="small"
              label="Search Contractor"
              value={payload.search}
              onChange={handleSearchChange}
              placeholder="Search by PAN / GST..."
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
            />
          </Grid>

          {/* 🏢 ULB ID */}
          <Grid size={{ xs: 12, md: 2 }}>
            <Autocomplete
              options={userList}
              value={userList.find(u => u.id === payload.ulb_id) || null}
              getOptionLabel={(option) => option.name || ""}
              onChange={(_, value) =>
                setPayload(prev => ({
                  ...prev,
                  ulb_id: value?.id || 0,
                  offset: 0
                }))
              }
              renderInput={(params) => (
                <TextField {...params} label="Select ULB" size="small" />
              )}
            />
          </Grid>

          {/* 📅 From Date */}
          <Grid size={{ xs: 12, md: 2 }}>
            <DatePicker
              label="From Date"
              value={payload.from_date ? dayjs(payload.from_date) : null}
              onChange={(newValue) =>
                setPayload((prev) => ({
                  ...prev,
                  from_date: newValue ? newValue.format("YYYY-MM-DD") : "",
                  offset: 0,
                }))
              }
              slotProps={{
                textField: {
                  fullWidth: true,
                  size: "small",
                },
              }}
            />
          </Grid>
          {/* 📅 To Date */}
          <Grid size={{ xs: 12, md: 2 }}>
            <DatePicker
              label="To Date"
              value={payload.to_date ? dayjs(payload.to_date) : null}
              onChange={(newValue) =>
                setPayload((prev) => ({
                  ...prev,
                  to_date: newValue ? newValue.format("YYYY-MM-DD") : "",
                  offset: 0,
                }))
              }
              minDate={payload.from_date ? dayjs(payload.from_date) : undefined}
              slotProps={{
                textField: {
                  fullWidth: true,
                  size: "small",
                },
              }}
            />
          </Grid>

          {/* 🔄 Clear Button */}
          <Grid size={{ xs: 12, md: 1 }}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<Refresh />}
              onClick={() =>
                setPayload({
                  ...defaultPayload
                })
              }
            >
              Clear
            </Button>
          </Grid>

        </Grid>

        <TableContainer sx={{ minHeight: 'calc(90vh - 140px)', maxHeight: 'calc(90vh - 140px)' }}>
          <Table stickyHeader size="small">
            <TableHeadList headCells={headCells} />

            {!loading && contractors.length > 0 && (
              <TableBody>
                {contractors.map((row, index) => (
                  <TableRow key={row.id} hover>

                    <StyleTableCell>{index + 1}</StyleTableCell>
                    <StyleTableCell>{row.contractor_name}</StyleTableCell>
                    <StyleTableCell>{row.class}</StyleTableCell>
                    <StyleTableCell>{row.unique_id}</StyleTableCell>

                    <StyleTableCell>{row.pan_no}</StyleTableCell>

                    <StyleTableCell>{row.gst_no}</StyleTableCell>

                    <StyleTableCell>
                      {new Date(row.date).toLocaleDateString()}
                    </StyleTableCell>

                    <StyleTableCell>
                      {row.is_electrical_certificate ? "Active" : "Inactive"}
                    </StyleTableCell>

                    <StyleTableCell>

                      <CommonIconButton
                        icon={<EditNoteOutlined />}
                        onClick={() => handleEdit(row)}
                        colorTheme="edit" tooltip={undefined} />

                      <CommonIconButton
                        icon={<DeleteForeverOutlined />}
                        onClick={() => handleDelete(row)}
                        colorTheme="delete"
                        sx={{ ml: 1 }} tooltip={undefined} />

                    </StyleTableCell>

                  </TableRow>
                ))}
              </TableBody>
            )}
          </Table>

          {loading && <TableSkeleton rows={10} columns={headCells.length} />}

          {!loading && contractors.length === 0 && (
            <NoDataFound moduleName="Contractor Master" height="50vh" />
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

export default ContractorMasterList;