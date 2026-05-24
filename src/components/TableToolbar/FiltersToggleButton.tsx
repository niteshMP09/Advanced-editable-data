import React, { useCallback } from 'react';
import { Badge, Button } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import FilterListIcon from '@mui/icons-material/FilterList';

interface FiltersToggleButtonProps {
  showFilters: boolean;
  activeFilterCount: number;
  onToggle: () => void;
}

const FiltersToggleButton = React.memo(function FiltersToggleButton({
  showFilters,
  activeFilterCount,
  onToggle,
}: FiltersToggleButtonProps) {
  const handleClick = useCallback(() => {
    onToggle();
  }, [onToggle]);

  return (
    <Badge badgeContent={activeFilterCount || null} color="primary" overlap="circular">
      <Button
        size="small"
        variant="outlined"
        startIcon={<FilterListIcon />}
        endIcon={
          <KeyboardArrowDownIcon
            sx={{
              transform: showFilters ? 'rotate(180deg)' : 'none',
              transition: 'transform 0.2s',
              ml: -0.5,
            }}
          />
        }
        onClick={handleClick}
        sx={{
          borderColor: showFilters || activeFilterCount > 0 ? 'primary.main' : 'divider',
          color: showFilters || activeFilterCount > 0 ? 'primary.main' : 'text.secondary',
          textTransform: 'none',
          fontWeight: 500,
        }}
      >
        Filters
      </Button>
    </Badge>
  );
});

export default FiltersToggleButton;
