import { Navigate, Route, Routes } from 'react-router-dom'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import AppShell from './components/AppShell.jsx'
import UserListPage from './pages/UserListPage.jsx'
import UserDetailPage from './pages/UserDetailPage.jsx'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1f6f78',
      dark: '#15545b',
    },
    secondary: {
      main: '#6b5b95',
    },
    background: {
      default: '#f6f7f9',
      paper: '#ffffff',
    },
    text: {
      primary: '#1f2933',
      secondary: '#52606d',
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: ['Inter', 'Roboto', 'Arial', 'sans-serif'].join(','),
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { textTransform: 'none', fontWeight: 700 } },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #e1e7ef',
          boxShadow: '0 1px 2px rgba(31, 41, 51, 0.05)',
        },
      },
    },
  },
})

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppShell>
        <Routes>
          <Route path="/" element={<UserListPage />} />
          <Route path="/users/:userId" element={<UserDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </ThemeProvider>
  )
}
