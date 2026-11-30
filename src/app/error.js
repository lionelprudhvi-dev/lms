'use client';

import React, { useEffect } from 'react';
import { Box, Card, Typography, Button } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import RefreshIcon from '@mui/icons-material/Refresh';
import HomeIcon from '@mui/icons-material/Home';
import Link from 'next/link';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error('App error boundary caught:', error);
  }, [error]);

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
          maxWidth: 460,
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
            bgcolor: '#FEE2E2',
            color: '#DC2626',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 2,
          }}
        >
          <ErrorOutlineIcon sx={{ fontSize: 30 }} />
        </Box>

        <Typography variant="h2" sx={{ color: '#0B2A5B', fontWeight: 700, mb: 1 }}>
          Something went wrong
        </Typography>
        <Typography variant="body2" sx={{ color: '#5B6B88', mb: 3 }}>
          {error?.message || 'An unexpected error occurred while loading this page.'}
        </Typography>

        <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            startIcon={<RefreshIcon />}
            onClick={() => reset()}
            sx={{ bgcolor: '#1D4ED8', '&:hover': { bgcolor: '#0B2A5B' } }}
          >
            Try Again
          </Button>
          <Button
            component={Link}
            href="/"
            variant="outlined"
            startIcon={<HomeIcon />}
          >
            Go Home
          </Button>
        </Box>
      </Card>
    </Box>
  );
}
