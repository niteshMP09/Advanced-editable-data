import { useMemo } from 'react';
import { Box, Typography, Avatar } from '@mui/material';
import TableChartIcon from '@mui/icons-material/TableChart';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CorporateFareIcon from '@mui/icons-material/CorporateFare';
import { useTable } from '../../context/TableContext';
import { APP_HEADER_STAT_ITEMS } from '../../utils/appHeaderStats';
import StatCard from './StatCard';

export default function AppHeader() {
  const { state } = useTable();

  const stats = useMemo(() => {
    const data = state.data;
    const avgSalary =
      data.length > 0
        ? Math.round(data.reduce((sum, e) => sum + e.salary, 0) / data.length)
        : 0;
    const departments = new Set(data.map((e) => e.department)).size;
    return { total: data.length, avgSalary, departments };
  }, [state.data]);

  const statValues = useMemo(
    () => ({
      total: stats.total.toLocaleString(),
      avgSalary: `$${stats.avgSalary.toLocaleString()}`,
      departments: String(stats.departments),
    }),
    [stats]
  );

  const iconMap = {
    records: <PeopleAltIcon fontSize="small" />,
    salary: <AttachMoneyIcon fontSize="small" />,
    departments: <CorporateFareIcon fontSize="small" />,
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2.5 }}>
        <Avatar
          sx={{
            bgcolor: 'primary.main',
            width: 48,
            height: 48,
            borderRadius: 2,
          }}
        >
          <TableChartIcon sx={{ color: 'white' }} />
        </Avatar>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700 }} color="text.primary">
            Data Table
          </Typography>
          <Typography variant="body2" color="text.secondary">
            High-performance editable table with {state.data.length.toLocaleString()}+ rows
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        {APP_HEADER_STAT_ITEMS.map((item) => (
          <StatCard
            key={item.valueKey}
            label={item.label}
            value={statValues[item.valueKey]}
            icon={iconMap[item.iconKey]}
            iconBg={item.iconBg}
            iconColor={item.iconColor}
          />
        ))}
      </Box>
    </Box>
  );
}
