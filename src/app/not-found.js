'use client';

import React from 'react';
import { Box, Card, Typography, Button } from '@mui/material';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import HomeIcon from '@mui/icons-material/Home';
import Link from 'next/link';

export default function NotFound() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#F5F8FD',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 3,
      }}
    >
      <Card
        sx={{
          maxWidth: 440,
          width: '100%',
          p: 4,
          borderRadius: '16px',
          border: '1px solid #E3EAF5',
          boxShadow: '0 8px 32px rgba(11, 42, 91, 0.08)',
          textAlign: 'center',
        }}
      >
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: '14px',
            bgcolor: '#EAF2FF',
            color: '#1D4ED8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 2,
          }}
        >
          <SearchOffIcon sx={{ fontSize: 30 }} />
        </Box>

        <Typography variant="h2" sx={{ color: '#0B2A5B', fontWeight: 700, mb: 1 }}>
          Page Not Found
        </Typography>
        <Typography variant="body2" sx={{ color: '#5B6B88', mb: 3 }}>
          The page you are looking for does not exist or has been moved.
        </Typography>

        <Button
          component={Link}
          href="/"
          variant="contained"
          startIcon={<HomeIcon />}
          sx={{ bgcolor: '#1D4ED8', '&:hover': { bgcolor: '#0B2A5B' } }}
        >
          Back to Home
        </Button>
      </Card>
    </Box>
  );
}
