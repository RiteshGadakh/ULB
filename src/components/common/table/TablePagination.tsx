import { ChangeEvent, FC } from 'react';
import { Pagination, Grid, Select, MenuItem, SelectChangeEvent, Chip } from '@mui/material';
import { FilterListOutlined } from '@mui/icons-material';
import useResponsive from '@hooks/useResponsive';

interface CustomPaginationProps {
    count: number;
    rowsPerPage: number;
    page: number;
    onPageChange: (event: ChangeEvent<unknown>, value: number) => void;
    onRowsPerPageChange: (event: SelectChangeEvent<number>) => void;
    rowsPerPageOptions?: number[];
}

const CustomPagination: FC<CustomPaginationProps> = ({
    count,
    rowsPerPage,
    page,
    onPageChange,
    onRowsPerPageChange,
    rowsPerPageOptions = [15, 20, 30, 50, 100],
}) => {
    const totalPages = Math.ceil(count / rowsPerPage);
    const { isMobile } = useResponsive()
    return (
        <Grid container spacing={2} alignItems="center" sx={{mt:0.2, bgcolor:'white'}}>
            <Grid size={{ xs: 12, sm: 6, md:4 }} >
                <Chip
                    size="medium"
                    color="primary"
                    icon={<FilterListOutlined color="primary" fontSize="small" />}
                    label={`${count} Results Found`}
                    variant="outlined"
                    sx={{
                        borderRadius: '8px',
                        fontWeight: 500,
                        px: 1,
                        ml: 1
                    }}
                />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md:8 }} container justifyContent="flex-end" alignItems="center" wrap="nowrap" spacing={1}>
                <Grid>
                    <Select<number>
                        value={rowsPerPage}
                        onChange={onRowsPerPageChange}
                        size="small"
                        sx={{ minWidth: 50 }}
                    >
                        {rowsPerPageOptions.map(option => (
                            <MenuItem key={option} value={option}>
                                {option}
                            </MenuItem>
                        ))}
                    </Select>
                </Grid>
                <Grid>
                    <Pagination
                        count={totalPages}
                        page={page}
                        onChange={onPageChange}
                        color="primary"
                        variant="outlined"
                        siblingCount={isMobile ? 0 : 1}
                        boundaryCount={isMobile ? 1 : 2}
                        shape="rounded"
                        size="medium"
                        sx={{
                            "& .MuiPaginationItem-root": {
                                borderRadius: "8px",
                                fontSize: "14px",
                                fontWeight: "bold",
                                transition: "all 0.3s ease",
                            },
                            "& .MuiPaginationItem-root:hover": {
                                backgroundColor: "#f0f0f0",
                            },
                            "& .Mui-selected": {
                                backgroundColor: "#1976d2",
                                color: "#fff",
                                fontWeight: "bold",
                                border: "none",
                            },
                        }}
                    />
                </Grid>
            </Grid>
        </Grid >
    );
};

export default CustomPagination;
