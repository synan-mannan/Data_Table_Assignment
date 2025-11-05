# TODO: Make Dark and Light Mode Functional

- [x] Update useTheme.ts: Add useEffect to set 'data-theme' attribute on document.documentElement based on mode
- [x] Update globals.css: Replace @media (prefers-color-scheme: dark) with [data-theme="dark"] selector
- [x] Update layout.tsx: Import useTheme, create theme dynamically inside the component using the current mode
- [x] Run npm run dev and test the toggle switch in the UI
- [x] Fix theme toggle by using context provider
- [x] Fix pagination by updating DataGrid props for editing
- [x] Fix pagination to show separate pages instead of appending entries
