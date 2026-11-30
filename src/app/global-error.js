'use client';

import React from 'react';

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          backgroundColor: '#F5F8FD',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          padding: '24px',
        }}
      >
        <div
          style={{
            maxWidth: '460px',
            width: '100%',
            backgroundColor: '#FFFFFF',
            border: '1px solid #E3EAF5',
            borderRadius: '16px',
            padding: '32px',
            textAlign: 'center',
            boxShadow: '0 8px 32px rgba(11, 42, 91, 0.08)',
          }}
        >
          <h2 style={{ color: '#0B2A5B', margin: '0 0 8px 0', fontSize: '22px', fontWeight: 700 }}>
            Application Error
          </h2>
          <p style={{ color: '#5B6B88', margin: '0 0 24px 0', fontSize: '14px', lineHeight: 1.5 }}>
            {error?.message || 'A critical error occurred. Please refresh or try again.'}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              backgroundColor: '#1D4ED8',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '10px',
              padding: '10px 22px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Reload Application
          </button>
        </div>
      </body>
    </html>
  );
}
