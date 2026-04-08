import { HeadCell } from '@utils/dto';
import useResponsive from '../../../hooks/useResponsive';
interface TableHeadListProps {
  headCells: HeadCell[];
}
const TableHeadList = ({ headCells }: TableHeadListProps) => {
  const { isMobile } = useResponsive();
  return (
    <thead className="sticky top-0 z-[5] bg-white">
      <tr className="sticky top-0 bg-[#555D9B] z-[4]">
        {headCells.map((headCell) => (
          <th
            key={headCell.id}
            className="bg-[#17637C] text-white p-3 font-semibold border-r border-b border-white/20"
            style={{
              width: headCell.width,
              ...(headCell.isSticky && {
                position: isMobile ? 'relative' : 'sticky',
                [headCell.isSticky.position]: headCell.isSticky.positionStart ?? 0,
                zIndex: headCell.isSticky.zIndex ?? 6,
              }),
            }}
          >
            <div className="flex items-center gap-1 whitespace-nowrap">
              {headCell.label}
            </div>
          </th>
        ))}
      </tr>
    </thead>
  );
};
export default TableHeadList;