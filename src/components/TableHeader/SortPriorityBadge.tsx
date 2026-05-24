import React from 'react';
import { Typography } from '@mui/material';

interface SortPriorityBadgeProps {
  index: number;
}

const SortPriorityBadge = React.memo(function SortPriorityBadge({
  index,
}: SortPriorityBadgeProps) {
  return (
    <Typography
      component="span"
      sx={{
        fontSize: '0.65rem',
        fontWeight: 700,
        background: 'rgba(255,255,255,0.25)',
        borderRadius: '50%',
        width: 16,
        height: 16,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {index}
    </Typography>
  );
});

export default SortPriorityBadge;
