import React, { useMemo } from 'react';
import { Box, Typography, Paper, Avatar } from '@mui/material';
import TableChartIcon from '@mui/icons-material/TableChart';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CorporateFareIcon from '@mui/icons-material/CorporateFare';

import { useTable } from '../../context/TableContext';

interface StatCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
}

function StatCard({ label, value, icon, iconBg, iconColor }: StatCardProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        flex: '1 1 0',
        minWidth: 160,
        px: 2.5,
        py: 2,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        backgroundColor: 'white',
      }}
    >
      <Avatar sx={{ bgcolor: iconBg, width: 40, height: 40 }}>
        <Box sx={{ color: iconColor, display: 'flex', alignItems: 'center' }}>
          {icon}
        </Box>
      </Avatar>
      <Box>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block' }}
        >
          {label}
        </Typography>
        <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
          {value}
        </Typography>
      </Box>
    </Paper>
  );
}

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
        <StatCard
          label="Total Records"
          value={stats.total.toLocaleString()}
          icon={<PeopleAltIcon fontSize="small" />}
          iconBg="#eef2ff"
          iconColor="#6b7280"
        />
        <StatCard
          label="Avg Salary"
          value={`$${stats.avgSalary.toLocaleString()}`}
          icon={<AttachMoneyIcon fontSize="small" />}
          iconBg="#f0fdf4"
          iconColor="#16a34a"
        />
        <StatCard
          label="Departments"
          value={String(stats.departments)}
          icon={<CorporateFareIcon fontSize="small" />}
          iconBg="#faf5ff"
          iconColor="#9333ea"
        />

      </Box>
    </Box>
  );
}
