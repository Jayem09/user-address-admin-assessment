import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined'
import { AppBar, Box, Container, Toolbar, Typography } from '@mui/material'

export default function AppShell({ children }) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" color="inherit" elevation={0} sx={{ borderBottom: '1px solid #e1e7ef' }}>
        <Toolbar sx={{ gap: 1.5 }}>
          <AdminPanelSettingsOutlinedIcon color="primary" />
          <Typography variant="h6" component="div">
            User Address Admin
          </Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 4 } }}>
        {children}
      </Container>
    </Box>
  )
}
