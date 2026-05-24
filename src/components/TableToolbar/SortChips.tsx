import React, { useCallback } from 'react';
import { Box, Stack, Chip, Button, Typography } from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import SortIcon from '@mui/icons-material/Sort';
import type { Employee, SortConfig } from '../../types';

interface SortChipsProps {
  sorts: SortConfig[];
  onRemoveSort: (key: keyof Employee) => void;
  onSetSort: (key: keyof Employee) => void;
  onClearSorts: () => void;
}

const SortChips = React.memo(function SortChips({
  sorts,
  onRemoveSort,
  onSetSort,
  onClearSorts,
}: SortChipsProps) {
  const handleRemove = useCallback(
    (key: keyof Employee) => {
      onRemoveSort(key);
    },
    [onRemoveSort]
  );

  const handleClick = useCallback(
    (key: keyof Employee) => {
      onSetSort(key);
    },
    [onSetSort]
  );

  const handleClear = useCallback(() => {
    onClearSorts();
  }, [onClearSorts]);

  return (
    <Stack
      direction="row"
      spacing={0.75}
      useFlexGap
      sx={{
        pl: 0.5,
        borderLeft: '1px solid',
        borderColor: 'divider',
        alignItems: 'center',
        flexWrap: 'wrap',
      }}
    >
      <SortIcon sx={{ fontSize: 16, color: 'primary.main' }} />
      {sorts.map((s, i) => (
        <Chip
          key={s.key}
          size="small"
          icon={
            s.direction === 'asc' ? (
              <ArrowUpwardIcon sx={{ fontSize: '14px !important' }} />
            ) : (
              <ArrowDownwardIcon sx={{ fontSize: '14px !important' }} />
            )
          }
          label={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              {sorts.length > 1 && (
                <Typography
                  component="span"
                  sx={{
                    fontSize: '0.6rem',
                    fontWeight: 700,
                    background: 'rgba(25,118,210,0.15)',
                    borderRadius: '50%',
                    width: 14,
                    height: 14,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </Typography>
              )}
              <span style={{ textTransform: 'capitalize' }}>{String(s.key)}</span>
            </Box>
          }
          onDelete={() => handleRemove(s.key)}
          onClick={() => handleClick(s.key)}
          color="primary"
          variant="outlined"
          sx={{ fontWeight: 600, fontSize: '0.75rem', cursor: 'pointer' }}
        />
      ))}
      {sorts.length > 1 && (
        <Button
          size="small"
          variant="text"
          color="error"
          onClick={handleClear}
          sx={{ textTransform: 'none', fontSize: '0.75rem', minWidth: 0, px: 0.5 }}
        >
          Clear sorts
        </Button>
      )}
    </Stack>
  );
});

export default SortChips;
