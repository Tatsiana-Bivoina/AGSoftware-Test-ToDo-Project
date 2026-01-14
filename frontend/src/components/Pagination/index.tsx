import { Pagination as MuiPagination } from '@mui/material';

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, onChange }: PaginationProps) {
  return (
    <MuiPagination
      count={totalPages}
      page={page}
      onChange={(_, value) => onChange(value)}
      color="primary"
      size="large"
    />
  );
}
