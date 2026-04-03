import { Box, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import useResponsive from '../../../hooks/useResponsive';
import { HeadCell } from '@utils/dto';

interface TableHeadListProps {
    headCells: HeadCell[];
}

const TableHeadList = ({ headCells }: TableHeadListProps) => {
    const { isMobile } = useResponsive();

    // Professional Arctic/Slate Theme Colors
    const HEADER_BG = "#f1f5f9"; // Soft Slate-100 for a distinct header
    const TEXT_COLOR = "#475569"; // Slate-600 for high-end readability
    const BORDER_COLOR = "#cbd5e1"; // Slate-300 for clean separation

    return (
        <TableHead 
            sx={{ 
                position: "sticky", 
                top: 0, 
                zIndex: 10, 
                backgroundColor: "#ffffff", // Container background
            }} 
        >
            <TableRow>
                {headCells.map((headCell) => {
                    // Logic: If numeric is true, align right. Default to left.
                    const cellAlignment = headCell.numeric ? "right" : "left";

                    return (
                        <TableCell
                            key={headCell.id}
                            align={cellAlignment}
                            sx={{
                                p: 1.5,
                                width: headCell.width,
                                backgroundColor: HEADER_BG,
                                borderBottom: `2px solid ${BORDER_COLOR}`,
                                // Handle sticky columns (like ULB Name)
                                ...(headCell.isSticky && {
                                    position: isMobile ? 'relative' : "sticky",
                                    [headCell.isSticky.position]: headCell.isSticky.positionStart || 0,
                                    zIndex: (headCell.isSticky.zIndex ?? 5) + 2,
                                    // Visual "lifting" effect for sticky columns
                                    boxShadow: headCell.isSticky.position === 'left' 
                                        ? "2px 0 4px -2px rgba(0,0,0,0.1)" 
                                        : "-2px 0 4px -2px rgba(0,0,0,0.1)",
                                }),
                            }}
                        >
                            <Box sx={{ 
                                display: "flex", 
                                justifyContent: cellAlignment === "right" ? "flex-end" : "flex-start", 
                                alignItems: "center" 
                            }}>
                                <Typography
                                    variant="caption"
                                    sx={{
                                        fontWeight: 600,
                                        textTransform: "uppercase",
                                        letterSpacing: "0.08rem", // Slightly wider for that premium "Patana" look
                                        color: TEXT_COLOR,
                                        whiteSpace: 'nowrap',
                                    }}
                                >
                                    {headCell.label}
                                </Typography>
                            </Box>
                        </TableCell>
                    );
                })}
            </TableRow>
        </TableHead>
    );
};

export default TableHeadList;