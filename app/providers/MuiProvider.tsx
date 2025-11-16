'use client';

import React from 'react';
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "@/app/styles/theme"; // Import the theme object

/**
 * A Client Component wrapper to safely use MUI's ThemeProvider and CssBaseline.
 * This prevents the non-serializable theme object (containing functions)
 * from crossing the Server Component boundary.
 */
export default function MuiProvider({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </ThemeProvider>
    );
}