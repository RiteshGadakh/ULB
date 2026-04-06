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
import { CommentMasterListService } from "@utils/services/master.service";


const headCells = [
  { id: "comment_name", label: "Comment Name", width: 300 },
  { id: "checklist_type", label: "Checklist Type", width: 200 },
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

const CommentMasterList = () => {

  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [comment, setComment] = useState<any[]>([]);
  const [payload, setPayload] = useState<Payload>(defaultPayload);

  const refresh = useSelector((state: RootState) => state.refresh?.CommentRefresh);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchValue = e.target.value;
    setPayload((prev) => ({
      ...prev,
      search: searchValue,
      offset: 0
    }));
  };

  const fetchCommentMasterList = useCallback(async () => {
    setLoading(true);

    const filters = {
      limit: payload.limit,
      offset: payload.offset,
      search: payload.search.trim(),
    };

    const { code, data } = await CommentMasterListService(filters);

    if (code === 200 && data) {
      setComment(data.data || []);
      setPayload((prev) => ({ ...prev, totalCount: data.total_count }));
    } else {
      setComment([]);
      setPayload((prev) => ({ ...prev, totalCount: 0 }));
    }
    setLoading(false);

  }, [payload.limit, payload.offset, payload.search, refresh]);

  useEffect(() => {
    fetchCommentMasterList();
    dispatch(resetRefresh());
  }, [fetchCommentMasterList]);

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
    dispatch(openDialog({ title: "Add Comment", dialogType: "CreateComment", size: "sm", isFullScreen: false }));
  };

  const handleEditDepartment = (row: any) => {
    dispatch(openDialog({ title: "Edit Comment", dialogType: "CreateComment", size: "sm", payload: row }));
  };

  const handleDeleteDepartment = (row: any) => {
    dispatch(
      openDialog({
        dialogType: "DeleteDialog",
        title: `Delete ${row.department_name} Department`,
        payload: {
          endpoint: "department/delete",
          requestData: { id: row.id },
          successMessage: "Department deleted successfully",
          refreshModule: "DepartmentRefresh",
          itemName: row.department_name || "Department",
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
        primary="Comment Master"
        back={
          // <IconButton
          //     onClick={() => navigate('/admin/master')}
          //     color="info"
          //     sx={{
          //         "&:hover": {
          //             backgroundColor: "#bae6fd",
          //         },
          //     }}
          // >
          //     <ArrowBigLeft />
          // </IconButton>
          <DepartureBoard />
        }
        secondary={
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleDepartmentAdd}
          >
            Add Comment
          </Button>
        }
      />

      <Card sx={{ pb: 2, height: "100%" }}>

        <Grid container spacing={2} sx={{ m: 1 }}>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              size="small"
              label="Search Comment"
              value={payload.search}
              onChange={handleSearchChange}
              placeholder="Search by comment..."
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

            {!loading && comment.length > 0 && (

              <TableBody>

                {comment.map((row, index) => (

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
                        {row.comment_name}
                      </Typography>
                    </StyleTableCell>

                    <StyleTableCell>
                      <Typography fontWeight={500}>
                        {row.checklist_type}
                      </Typography>
                    </StyleTableCell>

                    <StyleTableCell>

                      <CommonIconButton
                        icon={<EditNoteOutlined />}
                        onClick={() => handleEditDepartment(row)}
                        colorTheme="edit"
                        tooltip="Edit Department"
                      />

                      <CommonIconButton
                        icon={<DeleteForeverOutlined />}
                        onClick={() => handleDeleteDepartment(row)}
                        colorTheme="delete"
                        sx={{ ml: 1 }}
                        tooltip="Delete Department"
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

          {!loading && comment.length === 0 && (
            <NoDataFound moduleName="Comment Master" height="50vh" />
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

export default CommentMasterList;