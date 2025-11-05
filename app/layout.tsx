'use client';

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '../redux/store';
import { createTheme } from '@mui/material/styles';
import { ThemeProvider, useTheme } from '../hooks/useTheme';
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// export const metadata: Metadata = {
//   title: "Dynamic Data Table Manager",
//   description: "A dynamic data table manager with sorting, search, and more",
// };

const AppContent: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { mode } = useTheme();

  const theme = createTheme({
    palette: {
      mode: mode,
    },
  });

  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <ThemeProvider>
              <AppContent>
                {children}
              </AppContent>
            </ThemeProvider>
          </PersistGate>
        </Provider>
      </body>
    </html>
  );
}
