// import React, { useCallback, useEffect, useState } from "react";
// import {
//   Table, TableBody, TableContainer, TableRow, Card, TextField,
//   Grid, InputAdornment, IconButton, Tooltip, Button,
//   SelectChangeEvent
// } from "@mui/material";
// import {
//   Search, Add, Refresh, EditNoteOutlined,
//   DeleteForeverOutlined, LocationOn
// } from "@mui/icons-material";

// import { useDispatch, useSelector } from "react-redux";
// import { RootState } from "@redux/store";
// import { resetRefresh } from "@redux/reducer/refreshSlice";
// import { openDialog } from "@redux/reducer/dialogSlice";

// import PageContent from "@components/common/page/PageContent";
// import PageHead from "@components/common/page/PageHead";
// import TableHeadList from "@components/common/table/TableHeadList";
// import StyleTableCell from "@components/common/table/StyleTableCell";
// import { CommonIconButton } from "@components/common/CommonButtons";
// import TableSkeleton from "@components/common/loader/TableSkeleton";
// import NoDataFound from "@components/common/table/NoDataFoundModule";
// import CustomPagination from "@components/common/table/TablePagination";

// import { LocationMasterListService } from "@utils/services/master.service";

// const headCells = [
//   { id: "sr_no", label: "Sr. No." },
//   { id: "location_name", label: "Location Name" },
//   { id: "location_code", label: "Location Code" },
//   { id: "location_type", label: "Location Type" },
//   { id: "district", label: "District" },
//   { id: "pincode", label: "Pincode" },
//   { id: "status", label: "Status" },
//   { id: "action", label: "Action" },
// ];

// interface LocationPayload {
//   limit: number;
//   offset: number;
//   totalCount: number;
//   search: string;
// }

// const defaultPayload: LocationPayload = {
//   limit: 15,
//   offset: 0,
//   totalCount: 0,
//   search: "",
// };

// const LocationMasterList = () => {
//   const dispatch = useDispatch();

//   const [loading, setLoading] = useState(false);
//   const [locations, setLocations] = useState<any[]>([]);
//   const [payload, setPayload] = useState<LocationPayload>(defaultPayload);

//   const refresh = useSelector((state: RootState) => state.refresh?.LocationRefresh);

//   const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setPayload(prev => ({
//       ...prev,
//       search: e.target.value,
//       offset: 0
//     }));
//   };

//   const fetchLocations = useCallback(async () => {
//     setLoading(true);

//     const requestPayload = {
//       search: payload.search.trim(),
//       limit: payload.limit,
//       offset: payload.offset,
//     };

//     const { code, data } = await LocationMasterListService(requestPayload);

//     if (code === 200 && data) {
//       setLocations(data.data || []);
//       setPayload(prev => ({
//         ...prev,
//         totalCount: data.total_count
//       }));
//     } else {
//       setLocations([]);
//       setPayload(prev => ({ ...prev, totalCount: 0 }));
//     }

//     setLoading(false);
//   }, [payload.search, payload.limit, payload.offset, refresh]);

//   useEffect(() => {
//     fetchLocations();
//     dispatch(resetRefresh());
//   }, [fetchLocations]);

//   const handlePageChange = (_: any, newPage: number) => {
//     setPayload(prev => ({
//       ...prev,
//       offset: (newPage - 1) * prev.limit
//     }));
//   };

//   const handleRowsPerPageChange = (event: SelectChangeEvent<number>) => {
//     setPayload(prev => ({
//       ...prev,
//       limit: Number(event.target.value),
//       offset: 0
//     }));
//   };

//    const handleAdd = () => {
//           dispatch(openDialog({ title: "Add Location", dialogType: "CreateLocationMaster", size: "sm", }));
//       };
  
//       const handleEdit = (row: any) => {
//           dispatch(openDialog({ title: "Edit Location", dialogType: "CreateLocationMaster", size: "sm", payload: row, }));
//       };

//   const handleDelete = (row: any) => {
//     dispatch(openDialog({
//       dialogType: "DeleteDialog",
//       title: `Delete Location`,
//       payload: {
//         endpoint: "location/delete",
//         requestData: { id: row.id },
//         successMessage: "Location deleted successfully",
//         refreshModule: "LocationRefresh",
//         itemName: row.location_id || "Location",
//       },
//       size: "sm",
//     }));
//   };

//   return (
//     <PageContent>

//       <PageHead
//         primary="Location Master"
//         back={<LocationOn />}
//         secondary={
//           <Button variant="contained" startIcon={<Add />} onClick={handleAdd}>
//             Add Location
//           </Button>
//         }
//       />

//       <Card sx={{ pb: 2, height: "100%" }}>

//         {/* 🔍 Search */}
//         <Grid container spacing={2} sx={{ m: 1 }}>
//           <Grid size={{ xs: 12, md: 4 }}>
//             <TextField
//               fullWidth
//               size="small"
//               label="Search Location"
//               value={payload.search}
//               onChange={handleSearchChange}
//               placeholder="Search by name / code..."
//               slotProps={{
//                 input: {
//                   endAdornment: (
//                     <InputAdornment position="end">
//                       <Tooltip title="Search">
//                         <IconButton size="small">
//                           <Search fontSize="small" />
//                         </IconButton>
//                       </Tooltip>
//                     </InputAdornment>
//                   )
//                 }
//               }}
//             />
//           </Grid>

//           {/* 🔄 Clear */}
//           <Grid size={{ xs: 12, md: 2 }}>
//             <Button
//               fullWidth
//               variant="outlined"
//               startIcon={<Refresh />}
//               onClick={() => setPayload(defaultPayload)}
//             >
//               Clear
//             </Button>
//           </Grid>
//         </Grid>

//         <TableContainer sx={{ minHeight: '77vh', maxHeight: '77vh' }}>
//           <Table stickyHeader size="small">
//             <TableHeadList headCells={headCells} />

//             {!loading && locations.length > 0 && (
//               <TableBody>
//                 {locations.map((row, index) => (
//                   <TableRow key={row.id} hover>

//                     <StyleTableCell>{index + 1}</StyleTableCell>

//                     <StyleTableCell>{row.location_name}</StyleTableCell>

//                     <StyleTableCell>{row.location_code}</StyleTableCell>

//                     <StyleTableCell>{row.location_type}</StyleTableCell>

//                     <StyleTableCell>{row.district}</StyleTableCell>

//                     <StyleTableCell>{row.pincode}</StyleTableCell>

//                     <StyleTableCell>{row.status}</StyleTableCell>

//                     <StyleTableCell>

//                       <CommonIconButton
//                                 icon={<EditNoteOutlined />}
//                                 onClick={() => handleEdit(row)}
//                                 colorTheme="edit"
//                                 tooltip="Edit"
//                             />

//                             <CommonIconButton
//                                 icon={<DeleteForeverOutlined />}
//                                 onClick={() => handleDelete(row)}
//                                 colorTheme="delete"
//                                 sx={{ ml: 1 }}
//                                 tooltip="Delete"
//                             />

//                     </StyleTableCell> 

//                   </TableRow>
//                 ))}
//               </TableBody>
//             )}
//           </Table>

//           {loading && <TableSkeleton rows={10} columns={headCells.length} />}

//           {!loading && locations.length === 0 && (
//             <NoDataFound moduleName="Location Master" height="50vh" />
//           )}
//         </TableContainer>

//         <CustomPagination
//           count={payload.totalCount}
//           rowsPerPage={payload.limit}
//           page={payload.offset / payload.limit + 1}
//           onPageChange={handlePageChange}
//           onRowsPerPageChange={handleRowsPerPageChange}
//         />

//       </Card>
//     </PageContent>
//   );
// };

// export default LocationMasterList;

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
  LocationOn,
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

import { LocationMasterListService } from "@utils/services/master.service";

const headCells = [
  { id: "sr_no", label: "Sr. No.", width: 80 },
  { id: "location_name", label: "Location Name", width: 200 },
  { id: "location_code", label: "Code", width: 150 },
  { id: "location_type", label: "Type", width: 150 },
  { id: "district", label: "District", width: 150 },
  { id: "pincode", label: "Pincode", width: 120 },
  { id: "location_email", label: "Email", width: 200 },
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

const LocationMasterList = () => {

  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [locations, setLocations] = useState<any[]>([]);
  const [payload, setPayload] = useState<Payload>(defaultPayload);

  const refresh = useSelector((state: RootState) => state.refresh?.LocationRefresh);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchValue = e.target.value;
    setPayload((prev) => ({
      ...prev,
      search: searchValue,
      offset: 0,
    }));
  };

  const fetchLocationList = useCallback(async () => {
    setLoading(true);

    const filters = {
      limit: payload.limit,
      offset: payload.offset,
      search: payload.search.trim(),
    };

    const { code, data } = await LocationMasterListService(filters);

    if (code === 200 && data) {
      setLocations(data.data || []);
      setPayload((prev) => ({
        ...prev,
        totalCount: data.total_count,
      }));
    } else {
      setLocations([]);
      setPayload((prev) => ({
        ...prev,
        totalCount: 0,
      }));
    }

    setLoading(false);

  }, [payload.limit, payload.offset, payload.search, refresh]);

  useEffect(() => {
    fetchLocationList();
    dispatch(resetRefresh());
  }, [fetchLocationList]);

  const handlePageChange = (_: React.ChangeEvent<unknown>, newPage: number) => {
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

  const handleAddLocation = () => {
    dispatch(openDialog({
      title: "Add Location",
      dialogType: "CreateLocationMaster",
      size: "md",
      isFullScreen: false
    }));
  };

  const handleEditLocation = (row: any) => {
    dispatch(openDialog({
      title: "Edit Location",
      dialogType: "CreateLocationMaster",
      size: "md",
      payload: row,
    }));
  };

    const handleDeleteLocation = (row: any) => {
    dispatch(openDialog({
      dialogType: "DeleteDialog",
      title: `Delete Location`,
      payload: {
        endpoint: "location/delete",
        requestData: { id: row.id },
        successMessage: "Location deleted successfully",
        refreshModule: "LocationRefresh",
        itemName: row.location_id || "Location",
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
        primary="Location Master"
        back={<LocationOn />}
        secondary={
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleAddLocation}
          >
            Add Location
          </Button>
        }
      />

      <Card sx={{ pb: 2, height: "100%" }}>

        <Grid container spacing={2} sx={{ m: 1 }}>

         <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              size="small"
              label="Search Location"
              value={payload.search}
              onChange={handleSearchChange}
              placeholder="Search by name..."
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <Tooltip title="Search">
                      <IconButton size="small">
                        <Search fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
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

        <TableContainer sx={{ minHeight: "60vh", maxHeight: "60vh" }}>

          <Table stickyHeader size="small">

            <TableHeadList headCells={headCells} />

            {!loading && locations.length > 0 && (
              <TableBody>

                {locations.map((row, index) => (

                  <TableRow key={row.id} hover>

                    <StyleTableCell>{index + 1}</StyleTableCell>

                    <StyleTableCell>
                      <Typography fontWeight={500}>
                        {row.location_name}
                      </Typography>
                    </StyleTableCell>

                    <StyleTableCell>{row.location_code}</StyleTableCell>

                    <StyleTableCell>{row.location_type}</StyleTableCell>

                    <StyleTableCell>{row.district}</StyleTableCell>

                    <StyleTableCell>{row.pincode}</StyleTableCell>

                    <StyleTableCell>{row.location_email}</StyleTableCell>

                    <StyleTableCell>
                      {row.status === "Active" ? "Active" : "Inactive"}
                    </StyleTableCell>

                    <StyleTableCell>

                      <CommonIconButton
                        icon={<EditNoteOutlined />}
                        onClick={() => handleEditLocation(row)}
                        colorTheme="edit"
                        tooltip="Edit Location"
                      />

                      <CommonIconButton
                        icon={<DeleteForeverOutlined />}
                        onClick={() => handleDeleteLocation(row)}
                        colorTheme="delete"
                        sx={{ ml: 1 }}
                        tooltip="Delete Location"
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

          {!loading && locations.length === 0 && (
            <NoDataFound moduleName="Location Master" height="50vh" />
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

export default LocationMasterList;