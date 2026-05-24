import React, { useCallback } from 'react';
import { Button } from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';

interface ExportCSVButtonProps {
  onExport: () => void;
}

const ExportCSVButton = React.memo(function ExportCSVButton({
  onExport,
}: ExportCSVButtonProps) {
  const handleClick = useCallback(() => {
    onExport();
  }, [onExport]);

  return (
    <Button
      size="small"
      variant="outlined"
      startIcon={<DownloadIcon />}
      onClick={handleClick}
      sx={{ textTransform: 'none', fontWeight: 500 }}
    >
      Export CSV
    </Button>
  );
});

export default ExportCSVButton;
